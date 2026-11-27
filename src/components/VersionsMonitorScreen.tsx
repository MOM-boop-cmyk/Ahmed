import { useEffect, useState } from 'react';
import { CheckCircle2, Code2, Play, RefreshCw } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type {
  AppScreen,
  Edition,
  MinecraftVersionSpec,
  SmokeTestRecord,
  VersionSyncStatus,
} from '../types';

interface VersionsMonitorScreenProps {
  t: Translations;
  onNavigate: (screen: AppScreen) => void;
  onVersionsUpdated: (versions: MinecraftVersionSpec[]) => void;
}

export function VersionsMonitorScreen({
  t,
  onNavigate,
  onVersionsUpdated,
}: VersionsMonitorScreenProps) {
  const [versions, setVersions] = useState<MinecraftVersionSpec[]>([]);
  const [syncStatus, setSyncStatus] = useState<VersionSyncStatus | null>(null);
  const [smokeResults, setSmokeResults] = useState<SmokeTestRecord[]>([]);
  const [editionFilter, setEditionFilter] = useState<'all' | Edition>('all');
  const [syncing, setSyncing] = useState(false);
  const [testing, setTesting] = useState(false);

  const loadHealth = async () => {
    const res = await fetch('/api/versions/health');
    const data = await res.json();
    if (Array.isArray(data.versions)) {
      setVersions(data.versions);
      onVersionsUpdated(data.versions);
    }
    if (data.syncStatus) setSyncStatus(data.syncStatus);
    if (Array.isArray(data.smokeResults)) setSmokeResults(data.smokeResults);
  };

  useEffect(() => {
    loadHealth().catch(() => {});
  }, []);

  const handleSyncNow = async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/versions/sync', { method: 'POST' });
      const data = await res.json();
      if (Array.isArray(data.versions)) {
        setVersions(data.versions);
        onVersionsUpdated(data.versions);
      }
      if (data.syncStatus) setSyncStatus(data.syncStatus);
      if (Array.isArray(data.smokeResults)) setSmokeResults(data.smokeResults);
    } finally {
      setSyncing(false);
    }
  };

  const handleRunTests = async () => {
    setTesting(true);
    try {
      const res = await fetch('/api/versions/test', { method: 'POST' });
      const data = await res.json();
      if (Array.isArray(data.versions)) {
        setVersions(data.versions);
        onVersionsUpdated(data.versions);
      }
      if (Array.isArray(data.smokeResults)) setSmokeResults(data.smokeResults);
    } finally {
      setTesting(false);
    }
  };

  const filtered = versions.filter(
    (v) => editionFilter === 'all' || v.edition === editionFilter
  );

  const demotedCount = smokeResults.filter((r) => r.demoted).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
            {t.versionsPage.title}
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400 max-w-3xl">
            {t.versionsPage.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={syncing}
            onClick={handleSyncNow}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? t.versionsPage.syncing : t.versionsPage.syncNow}</span>
          </button>

          <button
            type="button"
            disabled={testing}
            onClick={handleRunTests}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2 text-xs font-semibold text-stone-800 dark:text-stone-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{testing ? t.versionsPage.testing : t.versionsPage.runTests}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('blueprint')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>{t.versionsPage.openBlueprint}</span>
          </button>
        </div>
      </div>

      {/* Official Sync Sources Strip */}
      {syncStatus && (
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-stone-800 dark:text-stone-200">
              {t.versionsPage.sourcesTitle}
            </span>
            <span className="font-mono-code text-stone-500 tabular-nums">
              {t.versionsPage.lastSync}: {new Date(syncStatus.lastSyncAt).toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {(
              [
                ['Mojang version_manifest_v2', syncStatus.sources.javaManifest],
                ['Bedrock Patch Notes', syncStatus.sources.bedrockNotes],
                ['Fabric Meta API', syncStatus.sources.fabricMeta],
                ['@minecraft/server npm', syncStatus.sources.scriptApiNpm],
              ] as const
            ).map(([label, state]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 px-3 py-2"
              >
                <span className="font-mono-code text-stone-700 dark:text-stone-300 truncate">
                  {label}
                </span>
                <span
                  className={
                    state === 'ok'
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : 'text-stone-500 dark:text-stone-400'
                  }
                >
                  {state === 'ok' ? t.versionsPage.sourceOk : t.versionsPage.sourceFallback}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {demotedCount > 0 && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-300">
          {t.versionsPage.demotedWarning} ({demotedCount})
        </div>
      )}

      {/* Filter & Table */}
      <div className="flex items-center gap-1 rounded-lg bg-stone-200/70 dark:bg-stone-900 p-1 border border-stone-200 dark:border-stone-800 w-fit">
        {(['all', 'bedrock', 'java'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setEditionFilter(tab)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              editionFilter === tab
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            {tab === 'all' ? t.projects.filterAll : tab === 'bedrock' ? 'Bedrock' : 'Java'}
          </button>
        ))}
      </div>

      <section className="overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <table className="w-full text-start text-xs">
          <thead className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-500 dark:text-stone-400">
            <tr>
              <th className="px-4 py-3 text-start font-semibold">{t.versionsPage.colVersion}</th>
              <th className="px-4 py-3 text-start font-semibold">{t.versionsPage.colEdition}</th>
              <th className="px-4 py-3 text-start font-semibold">{t.versionsPage.colTier}</th>
              <th className="px-4 py-3 text-start font-semibold">{t.versionsPage.colFormat}</th>
              <th className="px-4 py-3 text-end font-semibold">{t.versionsPage.colSuccess}</th>
              <th className="px-4 py-3 text-start font-semibold">{t.versionsPage.colSource}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
            {filtered.map((v) => (
              <tr
                key={`${v.edition}-${v.id}`}
                className="hover:bg-stone-50/70 dark:hover:bg-stone-800/30"
              >
                <td className="px-4 py-3 font-mono-code font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                  {v.label}
                </td>
                <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                  {v.edition === 'bedrock' ? 'Bedrock' : 'Java'}
                </td>
                <td className="px-4 py-3 text-stone-700 dark:text-stone-300">
                  {t.create.tierLabels[v.supportTier]}
                </td>
                <td className="px-4 py-3 font-mono-code text-stone-600 dark:text-stone-400 tabular-nums">
                  {v.edition === 'java'
                    ? `data:${v.dataPackFormat ?? v.packFormat} / JDK ${v.javaRuntime ?? 21}`
                    : `engine:${(v.bedrockEngineVersion ?? [1, 21, 0]).join('.')}`}
                </td>
                <td className="px-4 py-3 text-end font-mono-code tabular-nums">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      v.successRate >= 85
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : v.successRate >= 70
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {v.successRate >= 85 && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {v.successRate}%
                  </span>
                </td>
                <td className="px-4 py-3 font-mono-code text-stone-500 dark:text-stone-400">
                  {v.source}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
