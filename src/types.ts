export type Language = 'ar' | 'en' | 'fr';
export type ThemeMode = 'dark' | 'light';
export type Edition = 'bedrock' | 'java';
export type OutputType = 'addon' | 'datapack' | 'mod' | 'resourcepack' | 'shader' | 'modpack';
export type JavaLoader = 'fabric' | 'forge' | 'neoforge' | 'quilt';
export type ComplexityLevel = 'simple' | 'standard' | 'advanced';
export type SupportTier = 'full' | 'stable' | 'legacy' | 'experimental' | 'archived';

export type AppScreen =
  | 'auth'
  | 'home'
  | 'create'
  | 'generating'
  | 'result'
  | 'projects'
  | 'versions'
  | 'settings'
  | 'blueprint';

export type GenerationStage =
  | 'analyzing'
  | 'writing'
  | 'assembling'
  | 'validating'
  | 'ready';

export interface LoaderCompatibility {
  loaderVersion: string;
  apiVersion?: string;
  mappings: string;
  gradleTemplate: string;
}

export interface MinecraftVersionSpec {
  id: string;
  edition: Edition;
  label: string;
  releaseDate: string;
  releaseType: 'release' | 'snapshot' | 'preview' | 'archived';
  supportTier: SupportTier;
  isLatest?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  isLegacy?: boolean;
  isExperimental?: boolean;
  isArchived?: boolean;
  packFormat: number;
  dataPackFormat?: number;
  resourcePackFormat?: number;
  bedrockEngineVersion?: [number, number, number];
  bedrockFormatVersion?: string;
  scriptApiVersion?: string;
  experimentalToggles?: string[];
  javaRuntime?: number;
  apiNotesRangeId: string;
  successRate: number;
  lastTestedAt?: string;
  source: 'seed' | 'mojang' | 'fabric' | 'bedrock_notes';
  loaders?: Partial<Record<JavaLoader, LoaderCompatibility>>;
}

export interface VersionSyncStatus {
  lastSyncAt: string;
  nextSyncAt: string;
  totalVersions: number;
  newlyDiscovered: string[];
  sources: {
    javaManifest: 'ok' | 'fallback';
    bedrockNotes: 'ok' | 'fallback';
    fabricMeta: 'ok' | 'fallback';
    scriptApiNpm: 'ok' | 'fallback';
  };
}

export interface SmokeTestRecord {
  versionId: string;
  edition: Edition;
  passed: boolean;
  successRate: number;
  totalRuns: number;
  passedRuns: number;
  demoted: boolean;
  checkedAt: string;
  message: string;
}

export interface GeneratedFile {
  path: string;
  content: string;
  language:
    | 'json'
    | 'javascript'
    | 'java'
    | 'glsl'
    | 'gradle'
    | 'mcfunction'
    | 'toml'
    | 'properties'
    | 'markdown'
    | 'text';
}

export interface AddedElement {
  kind:
    | 'item'
    | 'block'
    | 'entity'
    | 'recipe'
    | 'script'
    | 'function'
    | 'shader'
    | 'mod'
    | 'texture';
  identifier: string;
  title: string;
  description: string;
}

export interface ValidationReport {
  passed: boolean;
  attempts: number;
  securityClean: boolean;
  warnings: string[];
  errors: string[];
  checkedFiles: number;
}

export interface ChatRevision {
  id: string;
  prompt: string;
  timestamp: string;
  summary: string;
}

export interface ModCraftProject {
  id: string;
  name: string;
  namespace: string;
  prompt: string;
  edition: Edition;
  version: string;
  outputType: OutputType;
  loader?: JavaLoader;
  complexity: ComplexityLevel;
  summary: string;
  compatibilityNote?: string;
  packageExtension: '.mcaddon' | '.mcpack' | '.mrpack' | '.zip';
  estimatedBytes: number;
  iconDataUrl?: string;
  elements: AddedElement[];
  files: GeneratedFile[];
  validation: ValidationReport;
  revisions: ChatRevision[];
  createdAt: string;
  updatedAt: string;
}

export interface UserSession {
  id: string;
  name: string;
  email?: string;
  provider: 'guest' | 'email' | 'google' | 'apple';
  plan: 'free' | 'pro';
  dailyUsed: number;
  dailyLimit: number;
  savePath: string;
}

export interface InspirationPreset {
  id: string;
  titleAr: string;
  titleEn: string;
  titleFr: string;
  descAr: string;
  descEn: string;
  descFr: string;
  promptAr: string;
  promptEn: string;
  promptFr: string;
  edition: Edition;
  version: string;
  outputType: OutputType;
  loader?: JavaLoader;
  complexity: ComplexityLevel;
  imageUrl?: string;
}
