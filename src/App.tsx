import { useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { AuthScreen } from './components/AuthScreen';
import { BlueprintScreen } from './components/BlueprintScreen';
import { CreateStudio, type CreateFormValues } from './components/CreateStudio';
import { GenerationProgress } from './components/GenerationProgress';
import { HomeScreen } from './components/HomeScreen';
import { ProjectsScreen } from './components/ProjectsScreen';
import { ResultScreen } from './components/ResultScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { TopBar } from './components/TopBar';
import { VersionsMonitorScreen } from './components/VersionsMonitorScreen';
import { TRANSLATIONS } from './i18n/translations';
import type {
  AppScreen,
  GenerationStage,
  InspirationPreset,
  Language,
  MinecraftVersionSpec,
  ModCraftProject,
  ThemeMode,
  UserSession,
} from './types';

const STORAGE_KEYS = {
  lang: 'modcraft_lang',
  theme: 'modcraft_theme',
  session: 'modcraft_session',
  projects: 'modcraft_projects',
};

const LEGACY_KEYS = {
  lang: 'mineforge_lang',
  theme: 'mineforge_theme',
  session: 'mineforge_session',
  projects: 'mineforge_projects',
};

const readStorageWithLegacy = (key: string, legacyKey: string): string | null =>
  localStorage.getItem(key) ?? localStorage.getItem(legacyKey);

const DEFAULT_CREATE_VALUES: CreateFormValues = {
  prompt: '',
  edition: 'bedrock',
  version: '26.66',
  outputType: 'addon',
  loader: 'fabric',
  complexity: 'standard',
  customName: '',
};

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = readStorageWithLegacy(STORAGE_KEYS.lang, LEGACY_KEYS.lang);
    return saved === 'en' || saved === 'fr' || saved === 'ar' ? saved : 'ar';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = readStorageWithLegacy(STORAGE_KEYS.theme, LEGACY_KEYS.theme);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const raw = readStorageWithLegacy(STORAGE_KEYS.session, LEGACY_KEYS.session);
      return raw ? (JSON.parse(raw) as UserSession) : null;
    } catch {
      return null;
    }
  });

  const [projects, setProjects] = useState<ModCraftProject[]>(() => {
    try {
      const raw = readStorageWithLegacy(STORAGE_KEYS.projects, LEGACY_KEYS.projects);
      return raw ? (JSON.parse(raw) as ModCraftProject[]) : [];
    } catch {
      return [];
    }
  });

  const [screen, setScreen] = useState<AppScreen>(() => (session ? 'home' : 'auth'));
  const [versions, setVersions] = useState<MinecraftVersionSpec[]>([]);
  const [versionsLoading, setVersionsLoading] = useState(true);
  const [createInitialValues, setCreateInitialValues] =
    useState<CreateFormValues>(DEFAULT_CREATE_VALUES);

  const [genStage, setGenStage] = useState<GenerationStage>('analyzing');
  const [genDetail, setGenDetail] = useState<string | undefined>(undefined);
  const [genError, setGenError] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ModCraftProject | null>(null);
  const [refining, setRefining] = useState(false);
  const [upgrading, setUpgrading] = useState(false);
  const [refineError, setRefineError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = t.dir;
    localStorage.setItem(STORAGE_KEYS.lang, language);
  }, [language, t.dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  }, [session]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    let active = true;
    setVersionsLoading(true);
    fetch('/api/versions')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.versions)) {
          setVersions(data.versions);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setVersionsLoading(false);
      });

    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects((prev) => {
            const byId = new Map<string, ModCraftProject>();
            for (const p of prev) byId.set(p.id, p);
            for (const p of data.projects as ModCraftProject[]) byId.set(p.id, p);
            return Array.from(byId.values()).sort(
              (a, b) =>
                new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
          });
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const ensureSession = (): UserSession => {
    if (session) return session;
    const guest: UserSession = {
      id: `guest-${Date.now()}`,
      name: 'Guest Crafter',
      provider: 'guest',
      plan: 'free',
      dailyUsed: 0,
      dailyLimit: 5,
      savePath: '~/.minecraft/mods',
    };
    setSession(guest);
    return guest;
  };

  const handleNavigate = (next: AppScreen) => {
    setGenError(null);
    if (next !== 'auth' && !session) {
      ensureSession();
    }
    setScreen(next);
  };

  const handleUsePreset = (preset: InspirationPreset) => {
    const promptText =
      language === 'ar'
        ? preset.promptAr
        : language === 'fr'
        ? preset.promptFr
        : preset.promptEn;
    setCreateInitialValues({
      prompt: promptText,
      edition: preset.edition,
      version: preset.version,
      outputType: preset.outputType,
      loader: preset.loader ?? 'fabric',
      complexity: preset.complexity,
      customName: '',
    });
    setScreen('create');
  };

  const upsertProject = (proj: ModCraftProject) => {
    setProjects((prev) => {
      const rest = prev.filter((p) => p.id !== proj.id);
      return [proj, ...rest];
    });
  };

  const handleGenerate = async (values: CreateFormValues) => {
    if (!navigator.onLine) {
      setGenError(t.errors.offline);
      return;
    }

    const activeUser = ensureSession();
    setGenError(null);
    setGenStage('analyzing');
    setGenDetail(undefined);
    setScreen('generating');

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(
          response.status === 429
            ? t.errors.rateLimit
            : errBody.error || t.errors.generic
        );
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error(t.errors.generic);

      const decoder = new TextDecoder();
      let buffer = '';
      let finalProject: ModCraftProject | null = null;
      let streamError: string | null = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split('\n\n');
        buffer = frames.pop() ?? '';

        for (const frame of frames) {
          const lines = frame.split('\n');
          let eventName = 'message';
          let dataLine = '';
          for (const line of lines) {
            if (line.startsWith('event:')) eventName = line.slice(6).trim();
            if (line.startsWith('data:')) dataLine += line.slice(5).trim();
          }
          if (!dataLine) continue;
          const payload = JSON.parse(dataLine);
          if (eventName === 'stage') {
            setGenStage(payload.stage as GenerationStage);
            setGenDetail(payload.detail);
          } else if (eventName === 'result') {
            finalProject = payload.project as ModCraftProject;
          } else if (eventName === 'error') {
            streamError = payload.error;
          }
        }
      }

      if (streamError) throw new Error(streamError);
      if (!finalProject) throw new Error(t.errors.generic);

      setSession({
        ...activeUser,
        dailyUsed: activeUser.dailyUsed + 1,
      });
      upsertProject(finalProject);
      setActiveProject(finalProject);
      setScreen('result');
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setScreen('create');
        return;
      }
      setGenError(err instanceof Error ? err.message : t.errors.generic);
      setScreen('create');
    } finally {
      abortRef.current = null;
    }
  };

  const handleCancelGeneration = () => {
    abortRef.current?.abort();
    setScreen('create');
  };

  const handleDownloadProject = async (project: ModCraftProject) => {
    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || t.errors.generic);
      }
      const blob = await response.blob();
      const disposition = response.headers.get('Content-Disposition') || '';
      const match = disposition.match(/filename="([^"]+)"/);
      const filename =
        match?.[1] || `${project.namespace}${project.packageExtension}`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : t.errors.generic);
    }
  };

  const handleSaveProject = async (project: ModCraftProject) => {
    upsertProject(project);
    await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project }),
    }).catch(() => {});
  };

  const handleShareProject = async (
    project: ModCraftProject
  ): Promise<string | null> => {
    try {
      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project }),
      });
      const data = await res.json();
      return data.shareUrl || null;
    } catch {
      return null;
    }
  };

  const handleRefineProject = async (
    project: ModCraftProject,
    refinementPrompt: string
  ) => {
    setRefining(true);
    setRefineError(null);
    try {
      const res = await fetch('/api/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, refinementPrompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.errors.generic);
      const updated = data.project as ModCraftProject;
      upsertProject(updated);
      setActiveProject(updated);
    } catch (err) {
      setRefineError(err instanceof Error ? err.message : t.errors.generic);
    } finally {
      setRefining(false);
    }
  };

  const handleUpgradeProject = async (
    project: ModCraftProject,
    targetVersion: string
  ) => {
    setUpgrading(true);
    setRefineError(null);
    try {
      const res = await fetch('/api/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          targetVersion,
          targetLoader: project.loader,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.errors.generic);
      const upgraded = data.project as ModCraftProject;
      upsertProject(upgraded);
      setActiveProject(upgraded);
    } catch (err) {
      setRefineError(err instanceof Error ? err.message : t.errors.generic);
    } finally {
      setUpgrading(false);
    }
  };

  const handleExportMulti = async (
    project: ModCraftProject,
    targetVersions: string[]
  ) => {
    const res = await fetch('/api/export-multi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project, targetVersions }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || t.errors.generic);
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.namespace}_multi_version_bundle.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDuplicateProject = (project: ModCraftProject) => {
    const copy: ModCraftProject = {
      ...project,
      id: `${project.id}-copy-${Date.now()}`,
      name: `${project.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    upsertProject(copy);
  };

  const handleDeleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (activeProject?.id === id) setActiveProject(null);
    await fetch(`/api/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }).catch(() => {});
  };

  const handleRegenerateProject = (project: ModCraftProject) => {
    setCreateInitialValues({
      prompt: project.prompt,
      edition: project.edition,
      version: project.version,
      outputType: project.outputType,
      loader: project.loader ?? 'fabric',
      complexity: project.complexity,
      customName: project.name,
    });
    setScreen('create');
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <TopBar
        t={t}
        currentScreen={screen}
        onNavigate={handleNavigate}
        session={session}
      />

      {genError && (
        <div className="mx-auto mt-4 w-full max-w-4xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-700 dark:text-red-300">
            <span className="inline-flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{genError}</span>
            </span>
            <button
              type="button"
              onClick={() => setGenError(null)}
              className="font-semibold underline cursor-pointer"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="flex-1">
        {screen === 'auth' && (
          <AuthScreen
            t={t}
            language={language}
            theme={theme}
            onChangeLanguage={setLanguage}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onSignIn={(newSession) => {
              setSession(newSession);
              setScreen('home');
            }}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            t={t}
            language={language}
            session={ensureSession()}
            projects={projects}
            supportedVersionsCount={versions.length || 45}
            onNavigate={handleNavigate}
            onOpenProject={(proj) => {
              setActiveProject(proj);
              setScreen('result');
            }}
            onUsePreset={handleUsePreset}
          />
        )}

        {screen === 'create' && (
          <CreateStudio
            t={t}
            language={language}
            session={ensureSession()}
            versions={versions}
            versionsLoading={versionsLoading}
            initialValues={createInitialValues}
            onSubmit={handleGenerate}
          />
        )}

        {screen === 'generating' && (
          <GenerationProgress
            t={t}
            stage={genStage}
            detail={genDetail}
            onCancel={handleCancelGeneration}
          />
        )}

        {screen === 'result' && activeProject && (
          <ResultScreen
            t={t}
            project={activeProject}
            versions={versions}
            isSaved={projects.some((p) => p.id === activeProject.id)}
            refining={refining}
            upgrading={upgrading}
            refineError={refineError}
            onBack={() => setScreen('projects')}
            onDownload={handleDownloadProject}
            onSave={handleSaveProject}
            onShare={handleShareProject}
            onRefine={handleRefineProject}
            onUpgrade={handleUpgradeProject}
            onExportMulti={handleExportMulti}
          />
        )}

        {screen === 'projects' && (
          <ProjectsScreen
            t={t}
            projects={projects}
            versions={versions}
            onOpen={(proj) => {
              setActiveProject(proj);
              setScreen('result');
            }}
            onRegenerate={handleRegenerateProject}
            onDuplicate={handleDuplicateProject}
            onDownload={handleDownloadProject}
            onDelete={handleDeleteProject}
          />
        )}

        {screen === 'versions' && (
          <VersionsMonitorScreen
            t={t}
            onNavigate={handleNavigate}
            onVersionsUpdated={setVersions}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            t={t}
            language={language}
            theme={theme}
            session={ensureSession()}
            onChangeLanguage={setLanguage}
            onSetTheme={setTheme}
            onUpdateSession={setSession}
            onSignOut={() => {
              setSession(null);
              setScreen('auth');
            }}
          />
        )}

        {screen === 'blueprint' && <BlueprintScreen t={t} />}
      </div>

      <footer className="border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 py-5 px-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span>ModCraft · modcraft.app</span>
          <span>{t.settings.mojangNotice}</span>
        </div>
      </footer>
    </div>
  );
}
