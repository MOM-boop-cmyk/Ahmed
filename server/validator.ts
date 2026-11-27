import type {
  Edition,
  GeneratedFile,
  JavaLoader,
  MinecraftVersionSpec,
  OutputType,
} from '../src/types.ts';

export interface ValidationResult {
  passed: boolean;
  securityClean: boolean;
  errors: string[];
  warnings: string[];
  checkedFiles: number;
}

const DANGEROUS_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /Runtime\.getRuntime\(\)\s*\.exec/i, label: 'Runtime.exec command execution' },
  { regex: /new\s+ProcessBuilder/i, label: 'ProcessBuilder shell execution' },
  { regex: /java\.net\.(Socket|ServerSocket|URLClassLoader)/i, label: 'Raw socket or dynamic classloader' },
  { regex: /child_process/i, label: 'Node child_process import' },
  { regex: /\beval\s*\(/i, label: 'Dynamic eval() execution' },
  { regex: /new\s+Function\s*\(/i, label: 'Dynamic Function() constructor' },
  { regex: /fs\.(rmSync|unlinkSync|writeFileSync)\s*\(/i, label: 'Host filesystem write/delete' },
  { regex: /discord\.com\/api\/webhooks/i, label: 'Suspicious webhook exfiltration URL' },
];

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function checkBalancedBraces(code: string): boolean {
  let depth = 0;
  let inString = false;
  let stringChar = '';
  let escaped = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (inString) {
      if (ch === stringChar) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = true;
      stringChar = ch;
      continue;
    }
    if (ch === '{') depth++;
    if (ch === '}') depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

export function validateAndScanFiles(params: {
  files: GeneratedFile[];
  edition: Edition;
  outputType: OutputType;
  versionSpec: MinecraftVersionSpec;
  loader?: JavaLoader;
}): ValidationResult {
  const { files, edition, outputType, versionSpec, loader } = params;
  const errors: string[] = [];
  const warnings: string[] = [];
  let securityClean = true;

  if (!files || files.length === 0) {
    return {
      passed: false,
      securityClean: true,
      errors: ['No files were generated.'],
      warnings: [],
      checkedFiles: 0,
    };
  }

  for (const file of files) {
    const normalizedPath = file.path.replace(/^\/+/, '');
    if (normalizedPath.includes('..')) {
      securityClean = false;
      errors.push(`Path traversal detected in file path: ${file.path}`);
    }

    for (const pattern of DANGEROUS_PATTERNS) {
      if (pattern.regex.test(file.content)) {
        securityClean = false;
        errors.push(`Security scan blocked ${file.path}: ${pattern.label}`);
      }
    }

    if (normalizedPath.endsWith('.json') || normalizedPath.endsWith('.mcmeta')) {
      try {
        JSON.parse(file.content);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Invalid JSON syntax';
        errors.push(`JSON parse error in ${file.path}: ${message}`);
      }
    }

    if (normalizedPath.endsWith('.java')) {
      if (!/class\s+[A-Za-z_][A-Za-z0-9_]*/.test(file.content)) {
        errors.push(`Java file ${file.path} is missing a class declaration.`);
      }
      if (!checkBalancedBraces(file.content)) {
        errors.push(`Java file ${file.path} has unbalanced curly braces.`);
      }
    }

    if (normalizedPath.endsWith('.js')) {
      if (!checkBalancedBraces(file.content)) {
        errors.push(`Script file ${file.path} has unbalanced curly braces.`);
      }
    }
  }

  // Type-specific structural checks
  if (edition === 'bedrock' && (outputType === 'addon' || outputType === 'modpack')) {
    const bpManifest = files.find((f) =>
      f.path.replace(/^\/+/, '').toLowerCase() === 'behavior_pack/manifest.json'
    );
    const rpManifest = files.find((f) =>
      f.path.replace(/^\/+/, '').toLowerCase() === 'resource_pack/manifest.json'
    );

    if (!bpManifest) {
      errors.push('Missing behavior_pack/manifest.json for Bedrock Add-on.');
    } else {
      try {
        const parsed = JSON.parse(bpManifest.content);
        if (parsed.format_version !== 2) {
          errors.push('behavior_pack/manifest.json format_version must be 2.');
        }
        if (!parsed.header?.uuid || !UUID_REGEX.test(parsed.header.uuid)) {
          errors.push('behavior_pack/manifest.json header.uuid must be a valid UUID v4.');
        }
        if (!Array.isArray(parsed.modules) || parsed.modules.length === 0) {
          errors.push('behavior_pack/manifest.json must define at least one module.');
        }
      } catch {
        // already caught above
      }
    }

    if (!rpManifest) {
      warnings.push('resource_pack/manifest.json not included; using behavior-only package.');
    } else {
      try {
        const parsed = JSON.parse(rpManifest.content);
        if (parsed.format_version !== 2) {
          errors.push('resource_pack/manifest.json format_version must be 2.');
        }
        if (!parsed.header?.uuid || !UUID_REGEX.test(parsed.header.uuid)) {
          errors.push('resource_pack/manifest.json header.uuid must be a valid UUID v4.');
        }
      } catch {
        // already caught above
      }
    }
  }

  if (edition === 'java' && (outputType === 'datapack' || outputType === 'resourcepack')) {
    const mcmeta = files.find((f) => f.path.replace(/^\/+/, '') === 'pack.mcmeta');
    if (!mcmeta) {
      errors.push('Missing pack.mcmeta at root of Java pack.');
    } else {
      try {
        const parsed = JSON.parse(mcmeta.content);
        const expected =
          outputType === 'resourcepack'
            ? versionSpec.resourcePackFormat ?? versionSpec.packFormat
            : versionSpec.dataPackFormat ?? versionSpec.packFormat;
        if (typeof parsed?.pack?.pack_format !== 'number') {
          errors.push('pack.mcmeta must include numeric pack.pack_format.');
        } else if (parsed.pack.pack_format !== expected) {
          warnings.push(
            `pack_format was ${parsed.pack.pack_format}; expected ${expected} for Minecraft ${versionSpec.id}.`
          );
        }
      } catch {
        // caught above
      }
    }
  }

  if (edition === 'java' && outputType === 'mod') {
    const hasGradle = files.some((f) => f.path.endsWith('build.gradle') || f.path.endsWith('build.gradle.kts'));
    const hasJava = files.some((f) => f.path.endsWith('.java'));
    if (!hasGradle) errors.push('Java mod project is missing build.gradle.');
    if (!hasJava) errors.push('Java mod project is missing Java source files.');

    const selectedLoader = loader ?? 'fabric';
    if (selectedLoader === 'fabric') {
      const hasFabricJson = files.some((f) => f.path.endsWith('fabric.mod.json'));
      if (!hasFabricJson) errors.push('Fabric mod is missing src/main/resources/fabric.mod.json.');
    }
  }

  if (edition === 'java' && outputType === 'shader') {
    const hasShaderFiles = files.some((f) => f.path.endsWith('.fsh') || f.path.endsWith('.vsh'));
    if (!hasShaderFiles) {
      errors.push('Java shader pack must include GLSL .vsh/.fsh files under shaders/.');
    }
  }

  if (edition === 'java' && outputType === 'modpack') {
    const hasIndex = files.some((f) => f.path.replace(/^\/+/, '') === 'modrinth.index.json');
    if (!hasIndex) {
      errors.push('Java Modpack must include modrinth.index.json.');
    }
  }

  return {
    passed: errors.length === 0 && securityClean,
    securityClean,
    errors,
    warnings,
    checkedFiles: files.length,
  };
}
