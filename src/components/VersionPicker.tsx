import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Sparkles, Zap } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type {
  Edition,
  JavaLoader,
  MinecraftVersionSpec,
  OutputType,
} from '../types';

interface VersionPickerProps {
  t: Translations;
  edition: Edition;
  outputType: OutputType;
  loader: JavaLoader;
  versions: MinecraftVersionSpec[];
  loading: boolean;
  selectedVersionId: string;
  onSelect: (versionId: string) => void;
  onSelectBestMatch: () => void;
}

export function VersionPicker({
  t,
  edition,
  outputType,
  loader,
  versions,
  loading,
  selectedVersionId,
  onSelect,
  onSelectBestMatch,
}: VersionPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const loaderFilterActive =
    edition === 'java' && (outputType === 'mod' || outputType === 'modpack');

  const compatibleVersions = useMemo(() => {
    return versions.filter((v) => {
      if (v.edition !== edition) return false;
      if (loaderFilterActive && v.supportTier !== 'archived') {
        return Boolean(v.loaders?.[loader]);
      }
      return true;
    });
  }, [versions, edition, loaderFilterActive, loader]);

  const filteredVersions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return compatibleVersions;
    return compatibleVersions.filter(
      (v) =>
        v.id.toLowerCase().includes(q) ||
        v.label.toLowerCase().includes(q) ||
        v.supportTier.toLowerCase().includes(q)
    );
  }, [compatibleVersions, search]);

  const selectedSpec =
    compatibleVersions.find((v) => v.id === selectedVersionId) ??
    versions.find((v) => v.edition === edition && v.id === selectedVersionId) ??
    compatibleVersions[0];

  const latestRelease = compatibleVersions.find(
    (v) => v.isLatest && v.releaseType === 'release'
  ) ?? compatibleVersions.find((v) => v.releaseType === 'release');

  const getVersionTags = (v: MinecraftVersionSpec): string[] => {
    const tags: string[] = [];
    if (v.isLatest) tags.push(t.create.latestTag);
    if (v.isNew && !v.isLatest) tags.push(t.create.newTag);
    if (v.isPopular) tags.push(t.create.popularTag);
    if (v.isExperimental || v.supportTier === 'experimental') tags.push(t.create.experimentalTag);
    if (v.isLegacy || v.supportTier === 'legacy') tags.push(t.create.legacyTag);
    if (v.supportTier === 'archived') tags.push(t.create.archivedTag);
    return tags;
  };

  return (
    <div className="space-y-2.5" ref={containerRef}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-semibold text-stone-800 dark:text-stone-200">
          {t.create.versionLabel}
        </label>
        <div className="flex items-center gap-2">
          {latestRelease && (
            <button
              type="button"
              onClick={() => onSelect(latestRelease.id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              <Zap className="h-3 w-3" />
              <span>{t.create.latestBtn}</span>
            </button>
          )}
          <span className="text-stone-400">·</span>
          <button
            type="button"
            onClick={onSelectBestMatch}
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3 w-3" />
            <span>{t.create.bestMatchBtn}</span>
          </button>
        </div>
      </div>

      {/* Trigger */}
      <div className="relative">
        <button
          type="button"
          disabled={loading}
          onClick={() => setOpen((prev) => !prev)}
          className="w-full flex items-center justify-between gap-3 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 hover:border-emerald-500 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <span className="font-mono-code font-semibold tabular-nums">
              {loading
                ? t.create.loadingVersions
                : selectedSpec?.label || selectedVersionId}
            </span>
            {selectedSpec && getVersionTags(selectedSpec).length > 0 && (
              <span className="text-xs text-emerald-600 dark:text-emerald-400 truncate">
                · {getVersionTags(selectedSpec).join(' · ')}
              </span>
            )}
          </span>
          <ChevronDown className="h-4 w-4 text-stone-400 shrink-0" />
        </button>

        {open && (
          <div className="absolute z-40 mt-1.5 w-full rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 shadow-xl overflow-hidden">
            <div className="border-b border-stone-200 dark:border-stone-800 p-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 h-3.5 w-3.5 text-stone-400" />
                <input
                  type="text"
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.create.searchVersions}
                  className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 ps-8 pe-3 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800/80">
              {filteredVersions.length === 0 ? (
                <div className="p-4 text-center text-xs text-stone-500 dark:text-stone-400">
                  {t.create.noVersionsMatch}
                </div>
              ) : (
                filteredVersions.map((v) => {
                  const tags = getVersionTags(v);
                  const active = v.id === selectedSpec?.id;
                  return (
                    <button
                      key={`${v.edition}-${v.id}`}
                      type="button"
                      onClick={() => {
                        onSelect(v.id);
                        setOpen(false);
                        setSearch('');
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-start text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/60 text-stone-800 dark:text-stone-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-mono-code font-semibold tabular-nums truncate">
                          {v.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400 flex flex-wrap items-center gap-1.5">
                          <span>{t.create.tierLabels[v.supportTier]}</span>
                          {tags.length > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                {tags.join(' · ')}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      <span className="font-mono-code text-[11px] text-stone-400 tabular-nums shrink-0">
                        {v.successRate}%
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Compatibility Matrix & Support Tier Readout */}
      {selectedSpec && (
        <div
          className={`rounded-lg border p-3 text-xs space-y-1 ${
            selectedSpec.supportTier === 'archived'
              ? 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
              : selectedSpec.supportTier === 'legacy' ||
                selectedSpec.supportTier === 'experimental'
              ? 'border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/25 text-amber-800 dark:text-amber-300'
              : 'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 text-stone-600 dark:text-stone-300'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
            <span>{t.create.tierLabels[selectedSpec.supportTier]}</span>
            <span className="font-mono-code tabular-nums">
              {selectedSpec.edition === 'java'
                ? `JDK ${selectedSpec.javaRuntime ?? 21} · pack_format ${
                    outputType === 'resourcepack'
                      ? selectedSpec.resourcePackFormat ?? selectedSpec.packFormat
                      : selectedSpec.dataPackFormat ?? selectedSpec.packFormat
                  }`
                : `Engine ${(selectedSpec.bedrockEngineVersion ?? [1, 21, 0]).join('.')} · @minecraft/server ${
                    selectedSpec.scriptApiVersion ?? '1.14.0'
                  }`}
            </span>
          </div>
          <p className="leading-relaxed">{t.create.tierNotes[selectedSpec.supportTier]}</p>
          {selectedSpec.edition === 'java' &&
            loaderFilterActive &&
            selectedSpec.loaders?.[loader] && (
              <p className="font-mono-code text-[11px] opacity-90">
                {t.create.matrixSummary}: {loader} {selectedSpec.loaders[loader]!.loaderVersion} ·{' '}
                {selectedSpec.loaders[loader]!.mappings}
              </p>
            )}
        </div>
      )}
    </div>
  );
}
