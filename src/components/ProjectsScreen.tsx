import { useState } from 'react';
import { Copy, Download, RefreshCw, Search, Trash2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Edition, MinecraftVersionSpec, ModCraftProject } from '../types';

interface ProjectsScreenProps {
  t: Translations;
  projects: ModCraftProject[];
  versions: MinecraftVersionSpec[];
  onOpen: (project: ModCraftProject) => void;
  onRegenerate: (project: ModCraftProject) => void;
  onDuplicate: (project: ModCraftProject) => void;
  onDownload: (project: ModCraftProject) => void;
  onDelete: (id: string) => void;
}

export function ProjectsScreen({
  t,
  projects,
  versions,
  onOpen,
  onRegenerate,
  onDuplicate,
  onDownload,
  onDelete,
}: ProjectsScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | Edition>('all');

  const latestByEdition: Record<Edition, string | undefined> = {
    bedrock: versions.find((v) => v.edition === 'bedrock' && v.isLatest)?.id,
    java: versions.find((v) => v.edition === 'java' && v.isLatest)?.id,
  };

  const filtered = projects.filter((p) => {
    const matchesEdition = filter === 'all' || p.edition === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.namespace.toLowerCase().includes(q) ||
      p.prompt.toLowerCase().includes(q);
    return matchesEdition && matchesQuery;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
          {t.projects.title}
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          {t.projects.subtitle}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 ps-9 pe-3 py-2 text-sm text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-stone-200/70 dark:bg-stone-900 p-1 border border-stone-200 dark:border-stone-800 self-start">
          {(['all', 'bedrock', 'java'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              {tab === 'all'
                ? t.projects.filterAll
                : tab === 'bedrock'
                ? t.projects.filterBedrock
                : t.projects.filterJava}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-10 text-center">
          <h2 className="text-base font-semibold text-stone-800 dark:text-stone-200">
            {t.projects.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            {t.projects.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
          {filtered.map((proj) => {
            const latestVer = latestByEdition[proj.edition];
            const updateAvailable = Boolean(latestVer && latestVer !== proj.version);
            return (
              <div
                key={proj.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 hover:bg-stone-50/70 dark:hover:bg-stone-800/30 transition-colors"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {proj.iconDataUrl && (
                    <img
                      src={proj.iconDataUrl}
                      alt={proj.name}
                      className="h-11 w-11 rounded-md border border-stone-200 dark:border-stone-700 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpen(proj)}
                      className="text-base font-semibold text-stone-900 dark:text-stone-100 hover:text-emerald-600 dark:hover:text-emerald-400 text-start cursor-pointer"
                    >
                      {proj.name}
                    </button>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{proj.edition === 'bedrock' ? 'Bedrock' : 'Java'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code tabular-nums">{proj.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.create.types[proj.outputType]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code tabular-nums">
                        {new Date(proj.updatedAt).toLocaleDateString()}
                      </span>
                      {updateAvailable && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {t.projects.upgradeTag}: {latestVer}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                      {proj.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpen(proj)}
                    className="rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    {t.projects.open}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownload(proj)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.projects.download}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRegenerate(proj)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{t.projects.regenerate}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicate(proj)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.projects.duplicate}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(proj.id)}
                    aria-label={t.projects.delete}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-300/60 dark:border-red-900/60 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
