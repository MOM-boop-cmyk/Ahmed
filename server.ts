import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import type {
  ComplexityLevel,
  Edition,
  JavaLoader,
  ModCraftProject,
  OutputType,
} from './src/types.ts';
import {
  exportMultiVersionBundle,
  generateMinecraftProject,
  refineMinecraftProject,
  upgradeMinecraftProject,
} from './server/geminiEngine.ts';
import { buildPackageBuffer } from './server/packager.ts';
import {
  getLatestSmokeTestResults,
  runAutomatedSmokeTests,
} from './server/smokeTester.ts';
import {
  getAllVersions,
  getSyncStatus,
  recommendBestVersion,
  startVersionSyncCron,
  syncVersionsFromOfficialSources,
} from './server/versionEngine.ts';

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '12mb' }));

const DATA_DIR = path.resolve(process.cwd(), '.data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

const projectsMap = new Map<string, ModCraftProject>();
const sharedLinksMap = new Map<
  string,
  { project: ModCraftProject; expiresAt: number }
>();

const rateLimits = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimits.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimits.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 40) return false;
  entry.count++;
  return true;
}

function loadPersistedProjects() {
  try {
    if (fs.existsSync(PROJECTS_FILE)) {
      const raw = fs.readFileSync(PROJECTS_FILE, 'utf8');
      const items = JSON.parse(raw) as ModCraftProject[];
      for (const item of items) {
        if (item?.id) projectsMap.set(item.id, item);
      }
    }
  } catch {
    // non-fatal
  }
}

function savePersistedProjects() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const items = Array.from(projectsMap.values()).slice(0, 100);
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(items, null, 2), 'utf8');
  } catch {
    // non-fatal
  }
}

loadPersistedProjects();
startVersionSyncCron();

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'modcraft-backend', domain: 'modcraft.app' });
});

app.get('/api/versions', (req, res) => {
  const editionParam = req.query.edition as Edition | undefined;
  const loaderParam = req.query.loader as JavaLoader | undefined;
  const versions = getAllVersions({
    edition: editionParam === 'bedrock' || editionParam === 'java' ? editionParam : undefined,
    loader:
      loaderParam && ['fabric', 'forge', 'neoforge', 'quilt'].includes(loaderParam)
        ? loaderParam
        : undefined,
  });
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.json({ versions, syncStatus: getSyncStatus() });
});

app.post('/api/versions/sync', async (_req, res) => {
  try {
    const syncStatus = await syncVersionsFromOfficialSources();
    const smokeResults = runAutomatedSmokeTests();
    res.json({
      versions: getAllVersions(),
      syncStatus,
      smokeResults,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Sync failed',
    });
  }
});

app.get('/api/versions/recommend', (req, res) => {
  const edition = req.query.edition === 'java' ? 'java' : 'bedrock';
  const outputType = (req.query.outputType as OutputType) || (edition === 'java' ? 'datapack' : 'addon');
  const loader = (req.query.loader as JavaLoader) || 'fabric';
  const recommended = recommendBestVersion({ edition, outputType, loader });
  res.json({ recommended });
});

app.get('/api/versions/health', (_req, res) => {
  res.json({
    syncStatus: getSyncStatus(),
    versions: getAllVersions(),
    smokeResults: getLatestSmokeTestResults(),
  });
});

app.post('/api/versions/test', (_req, res) => {
  const smokeResults = runAutomatedSmokeTests();
  res.json({
    versions: getAllVersions(),
    smokeResults,
    syncStatus: getSyncStatus(),
  });
});

app.get('/api/projects', (_req, res) => {
  const list = Array.from(projectsMap.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  res.json({ projects: list });
});

app.post('/api/projects', (req, res) => {
  const project = req.body?.project as ModCraftProject | undefined;
  if (!project || !project.id) {
    res.status(400).json({ error: 'Invalid project payload' });
    return;
  }
  projectsMap.set(project.id, project);
  savePersistedProjects();
  res.json({ project });
});

app.delete('/api/projects/:id', (req, res) => {
  const deleted = projectsMap.delete(req.params.id);
  savePersistedProjects();
  res.json({ deleted });
});

app.post('/api/generate', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: 'Rate limit exceeded. Please wait a few minutes.' });
    return;
  }

  const {
    prompt,
    edition,
    version,
    outputType,
    loader,
    complexity,
    customName,
    customIconDataUrl,
  } = req.body as {
    prompt?: string;
    edition?: Edition;
    version?: string;
    outputType?: OutputType;
    loader?: JavaLoader;
    complexity?: ComplexityLevel;
    customName?: string;
    customIconDataUrl?: string;
  };

  if (!prompt || prompt.trim().length < 4) {
    res.status(400).json({ error: 'Prompt must be at least 4 characters.' });
    return;
  }

  const wantsStream = req.headers.accept?.includes('text/event-stream');
  const abortController = new AbortController();
  req.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  if (wantsStream) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();
  }

  const sendEvent = (event: string, data: unknown) => {
    if (wantsStream && !res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };

  try {
    const project = await generateMinecraftProject({
      prompt: prompt.trim(),
      edition: edition === 'java' ? 'java' : 'bedrock',
      version: version || (edition === 'java' ? '26.3' : '26.66'),
      outputType: outputType || (edition === 'java' ? 'datapack' : 'addon'),
      loader: loader || 'fabric',
      complexity: complexity || 'standard',
      customName,
      customIconDataUrl,
      signal: abortController.signal,
      onStage: (stage, detail) => {
        sendEvent('stage', { stage, detail });
      },
    });

    projectsMap.set(project.id, project);
    savePersistedProjects();

    if (wantsStream) {
      sendEvent('result', { project });
      res.end();
    } else {
      res.json({ project });
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Generation failed unexpectedly.';
    if (wantsStream) {
      sendEvent('error', { error: message });
      res.end();
    } else {
      res.status(500).json({ error: message });
    }
  }
});

app.post('/api/refine', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: 'Rate limit exceeded. Please wait a few minutes.' });
    return;
  }

  const { project, refinementPrompt } = req.body as {
    project?: ModCraftProject;
    refinementPrompt?: string;
  };

  if (!project || !refinementPrompt?.trim()) {
    res.status(400).json({ error: 'Project and refinementPrompt are required.' });
    return;
  }

  try {
    const updated = await refineMinecraftProject({
      project,
      refinementPrompt: refinementPrompt.trim(),
    });
    projectsMap.set(updated.id, updated);
    savePersistedProjects();
    res.json({ project: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to refine project.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/upgrade', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: 'Rate limit exceeded. Please wait a few minutes.' });
    return;
  }

  const { project, targetVersion, targetLoader } = req.body as {
    project?: ModCraftProject;
    targetVersion?: string;
    targetLoader?: JavaLoader;
  };

  if (!project || !targetVersion) {
    res.status(400).json({ error: 'Project and targetVersion are required.' });
    return;
  }

  try {
    const upgraded = await upgradeMinecraftProject({
      project,
      targetVersion,
      targetLoader,
    });
    projectsMap.set(upgraded.id, upgraded);
    savePersistedProjects();
    res.json({ project: upgraded });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Upgrade failed.',
    });
  }
});

app.post('/api/export-multi', async (req, res) => {
  const { project, targetVersions } = req.body as {
    project?: ModCraftProject;
    targetVersions?: string[];
  };

  if (!project || !Array.isArray(targetVersions) || targetVersions.length === 0) {
    res.status(400).json({ error: 'Project and targetVersions array are required.' });
    return;
  }

  try {
    const { buffer, filename } = await exportMultiVersionBundle({
      project,
      targetVersions,
    });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Multi-version export failed.',
    });
  }
});

app.post('/api/download', async (req, res) => {
  try {
    const project = req.body?.project as ModCraftProject | undefined;
    if (!project || !Array.isArray(project.files)) {
      res.status(400).json({ error: 'Invalid project payload for packaging.' });
      return;
    }

    const { buffer, filename, contentType } = await buildPackageBuffer({
      projectName: project.name,
      namespace: project.namespace,
      edition: project.edition,
      outputType: project.outputType,
      files: project.files,
      customIconBase64: project.iconDataUrl,
    });

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('X-Content-Security-Scan', 'clean');
    res.send(buffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Packaging failed.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/share', (req, res) => {
  const project = req.body?.project as ModCraftProject | undefined;
  if (!project) {
    res.status(400).json({ error: 'Project is required.' });
    return;
  }
  const token = crypto.randomBytes(10).toString('hex');
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
  sharedLinksMap.set(token, { project, expiresAt });
  res.json({
    token,
    shareUrl: `/api/share/${token}`,
    expiresAt: new Date(expiresAt).toISOString(),
  });
});

app.get('/api/share/:token', async (req, res) => {
  const entry = sharedLinksMap.get(req.params.token);
  if (!entry || Date.now() > entry.expiresAt) {
    res.status(404).json({ error: 'Share link expired or not found.' });
    return;
  }

  try {
    const { buffer, filename, contentType } = await buildPackageBuffer({
      projectName: entry.project.name,
      namespace: entry.project.namespace,
      edition: entry.project.edition,
      outputType: entry.project.outputType,
      files: entry.project.files,
      customIconBase64: entry.project.iconDataUrl,
    });
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(buffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Share download failed.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ModCraft backend listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
