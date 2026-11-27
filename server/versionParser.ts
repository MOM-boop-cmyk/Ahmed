import type { Edition, SupportTier } from '../src/types.ts';

export interface ParsedMinecraftVersion {
  raw: string;
  scheme: 'year_2026' | 'legacy_1x' | 'archived_classic';
  major: number; // e.g. 26 for 26.3, or 1 for 1.21.5
  minor: number; // e.g. 3 for 26.3, or 21 for 1.21.5
  patch: number; // e.g. 2 for 26.1.2, or 5 for 1.21.5
  isSnapshot: boolean;
  snapshotTag?: string;
  sortKey: number;
}

/**
 * Parses both legacy (1.x.y) and 2026+ year-based (26.x.y, 26.10, 26.4-snapshot-1)
 * Minecraft version strings. Note: there is no 1.22 in Java.
 */
export function parseMinecraftVersion(rawVersion: string): ParsedMinecraftVersion {
  const cleaned = rawVersion.trim();
  const lower = cleaned.toLowerCase();

  // Archived Classic / Alpha / Beta / Infdev / Indev
  if (
    lower.startsWith('c') ||
    lower.startsWith('a') ||
    lower.startsWith('b') ||
    lower.includes('alpha') ||
    lower.includes('beta') ||
    lower.includes('classic') ||
    lower.includes('infdev') ||
    lower.includes('indev')
  ) {
    return {
      raw: cleaned,
      scheme: 'archived_classic',
      major: 0,
      minor: 0,
      patch: 0,
      isSnapshot: false,
      sortKey: 0,
    };
  }

  // Handle Bedrock internal 1.26.x -> normalize display awareness while preserving sort
  const snapshotMatch = cleaned.match(/^(.+?)-(snapshot|pre|rc|preview|beta)(.*)$/i);
  const basePart = snapshotMatch ? snapshotMatch[1] : cleaned;
  const isSnapshot = Boolean(snapshotMatch) || /^\d{2}w\d{2}[a-z]$/i.test(cleaned);

  // Legacy Mojang weekly snapshot e.g. 24w14a or 25w08a
  const weeklyMatch = cleaned.match(/^(\d{2})w(\d{2})([a-z])$/i);
  if (weeklyMatch) {
    const yy = Number(weeklyMatch[1]);
    const ww = Number(weeklyMatch[2]);
    return {
      raw: cleaned,
      scheme: yy >= 26 ? 'year_2026' : 'legacy_1x',
      major: yy >= 26 ? yy : 1,
      minor: yy >= 26 ? 0 : 21,
      patch: ww,
      isSnapshot: true,
      snapshotTag: cleaned,
      sortKey: (yy >= 26 ? yy * 1_000_000 : 1_021_000) + ww * 10 - 1,
    };
  }

  const parts = basePart.split('.').map((p) => {
    const n = Number.parseInt(p, 10);
    return Number.isFinite(n) ? n : 0;
  });

  const first = parts[0] ?? 0;
  const second = parts[1] ?? 0;
  const third = parts[2] ?? 0;

  // 2026+ Year-based versioning: 26.1, 26.3, 26.10, 26.52, or Bedrock internal 1.26.x
  if (first >= 26) {
    const sortKey = first * 1_000_000 + second * 1_000 + third * 10 + (isSnapshot ? -1 : 0);
    return {
      raw: cleaned,
      scheme: 'year_2026',
      major: first,
      minor: second,
      patch: third,
      isSnapshot,
      snapshotTag: snapshotMatch ? `${snapshotMatch[2]}${snapshotMatch[3]}` : undefined,
      sortKey,
    };
  }

  if (first === 1 && second >= 26) {
    // Bedrock internal 1.26.x maps into the 26.x era
    const sortKey = second * 1_000_000 + third * 1_000 + (isSnapshot ? -1 : 0);
    return {
      raw: cleaned,
      scheme: 'year_2026',
      major: second,
      minor: third,
      patch: 0,
      isSnapshot,
      snapshotTag: snapshotMatch ? `${snapshotMatch[2]}${snapshotMatch[3]}` : undefined,
      sortKey,
    };
  }

  // Legacy 1.x.y (1.0 -> 1.21.11)
  const sortKey = 1_000_000 + second * 1_000 + third * 10 + (isSnapshot ? -1 : 0);
  return {
    raw: cleaned,
    scheme: 'legacy_1x',
    major: first,
    minor: second,
    patch: third,
    isSnapshot,
    snapshotTag: snapshotMatch ? `${snapshotMatch[2]}${snapshotMatch[3]}` : undefined,
    sortKey,
  };
}

export function compareMinecraftVersionsDesc(a: string, b: string): number {
  const pa = parseMinecraftVersion(a);
  const pb = parseMinecraftVersion(b);
  if (pa.sortKey !== pb.sortKey) return pb.sortKey - pa.sortKey;
  return b.localeCompare(a);
}

export function inferJavaPackFormat(versionId: string): {
  dataPackFormat: number;
  resourcePackFormat: number;
  javaRuntime: number;
} {
  const p = parseMinecraftVersion(versionId);
  if (p.scheme === 'year_2026') {
    // 26.1 -> 88/68, 26.2 -> 92/72, 26.3 -> 96/75, 26.4 -> 99/78
    const minorOffset = Math.max(1, p.minor);
    return {
      dataPackFormat: 84 + minorOffset * 4,
      resourcePackFormat: 65 + minorOffset * 3,
      javaRuntime: 21,
    };
  }

  if (p.minor >= 21) {
    if (p.patch >= 5) return { dataPackFormat: 71, resourcePackFormat: 55, javaRuntime: 21 };
    if (p.patch === 4) return { dataPackFormat: 61, resourcePackFormat: 46, javaRuntime: 21 };
    if (p.patch >= 2) return { dataPackFormat: 57, resourcePackFormat: 42, javaRuntime: 21 };
    return { dataPackFormat: 48, resourcePackFormat: 34, javaRuntime: 21 };
  }
  if (p.minor === 20) {
    if (p.patch >= 5) return { dataPackFormat: 41, resourcePackFormat: 32, javaRuntime: 21 };
    if (p.patch >= 3) return { dataPackFormat: 26, resourcePackFormat: 22, javaRuntime: 17 };
    if (p.patch === 2) return { dataPackFormat: 18, resourcePackFormat: 18, javaRuntime: 17 };
    return { dataPackFormat: 15, resourcePackFormat: 15, javaRuntime: 17 };
  }
  if (p.minor === 19) return { dataPackFormat: p.patch >= 4 ? 12 : 10, resourcePackFormat: p.patch >= 4 ? 13 : 12, javaRuntime: 17 };
  if (p.minor === 18) return { dataPackFormat: p.patch >= 2 ? 9 : 8, resourcePackFormat: 8, javaRuntime: 17 };
  if (p.minor === 17) return { dataPackFormat: 7, resourcePackFormat: 7, javaRuntime: 16 };
  if (p.minor === 16) return { dataPackFormat: 6, resourcePackFormat: 6, javaRuntime: 8 };
  if (p.minor === 15) return { dataPackFormat: 5, resourcePackFormat: 5, javaRuntime: 8 };
  if (p.minor === 14 || p.minor === 13) return { dataPackFormat: 4, resourcePackFormat: 4, javaRuntime: 8 };
  if (p.minor >= 11) return { dataPackFormat: 3, resourcePackFormat: 3, javaRuntime: 8 };
  if (p.minor >= 9) return { dataPackFormat: 2, resourcePackFormat: 2, javaRuntime: 8 };
  return { dataPackFormat: 1, resourcePackFormat: 1, javaRuntime: 8 };
}

export function inferSupportTier(edition: Edition, versionId: string): SupportTier {
  const p = parseMinecraftVersion(versionId);
  if (p.scheme === 'archived_classic') return 'archived';
  if (p.isSnapshot) return 'experimental';
  if (p.scheme === 'year_2026') return 'full';

  if (edition === 'java') {
    if (p.minor >= 16) return 'stable';
    return 'legacy';
  }
  // Bedrock
  if (p.minor >= 18) return 'stable';
  return 'legacy';
}

export function inferApiNotesRange(edition: Edition, versionId: string): string {
  const p = parseMinecraftVersion(versionId);
  if (p.scheme === 'archived_classic') return `${edition}_archived`;
  if (p.scheme === 'year_2026') return `${edition}_26_era`;
  if (edition === 'java') {
    if (p.minor >= 21) return 'java_1_21';
    if (p.minor === 20 && p.patch >= 5) return 'java_1_20_5_plus';
    if (p.minor >= 16) return 'java_1_16_to_1_20_4';
    if (p.minor >= 13) return 'java_1_13_to_1_15';
    return 'java_1_7_to_1_12';
  }
  if (p.minor >= 21) return 'bedrock_1_21';
  if (p.minor >= 19) return 'bedrock_1_19_to_1_20';
  return 'bedrock_legacy';
}
