import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpCircle,
  BookmarkCheck,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Layers,
  Send,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { MinecraftVersionSpec, ModCraftProject } from '../types';

interface ResultScreenProps {
  t: Translations;
  project: ModCraftProject;
  versions: MinecraftVersionSpec[];
  isSaved: boolean;
  refining: boolean;
  upgrading: boolean;
  refineError: string | null;
  onBack: () => void;
  onDownload: (project: ModCraftProject) => void;
  onSave: (project: ModCraftProject) => void;
  onShare: (project: ModCraftProject) => Promise<string | null>;
  onRefine: (project: ModCraftProject, prompt: string) => void;
  onUpgrade: (project: ModCraftProject, targetVersion: string) => void;
  onExportMulti: (project: ModCraftProject, targetVersions: string[]) => Promise<void>;
}

export function ResultScreen({
  t,
  project,
  versions,
  isSaved,
  refining,
  upgrading,
  refineError,
  onBack,
  onDownload,
  onSave,
  onShare,
  onRefine,
  onUpgrade,
  onExportMulti,
}: ResultScreenProps) {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [refinePrompt, setRefinePrompt] = useState('');
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [multiModalOpen, setMultiModalOpen] = useState(false);
  const [selectedMultiVersions, setSelectedMultiVersions] = useState<string[]>([
    project.version,
  ]);
  const [multiExporting, setMultiExporting] = useState(false);

  const activeFile = project.files[selectedFileIndex] ?? project.files[0];
  const BackIcon = t.dir === 'rtl' ? ArrowRight : ArrowLeft;

  const editionVersions = versions.filter(
    (v) => v.edition === project.edition && v.supportTier !== 'archived'
  );
  const latestRelease = editionVersions.find(
    (v) => v.isLatest && v.releaseType === 'release'
  );
  const hasNewerVersion = Boolean(
    latestRelease && latestRelease.id !== project.version
  );

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const handleShareClick = async () => {
    const url = await onShare(project);
    if (url) {
      const fullUrl = `${window.location.origin}${url}`;
      setShareUrl(fullUrl);
      if (navigator.share) {
        try {
          await navigator.share({
            title: project.name,
            text: project.summary,
            url: fullUrl,
          });
          return;
        } catch {
          // fallback to clipboard
        }
      }
      await navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
  };

  const handleCopyFile = async () => {
    if (!activeFile) return;
    await navigator.clipboard.writeText(activeFile.content).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleRefineSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!refinePrompt.trim() || refining) return;
    onRefine(project, refinePrompt.trim());
    setRefinePrompt('');
  };

  const toggleMultiVersion = (verId: string) => {
    setSelectedMultiVersions((prev) =>
      prev.includes(verId) ? prev.filter((id) => id !== verId) : [...prev, verId]
    );
  };

  const handleMultiExportSubmit = async () => {
    if (selectedMultiVersions.length === 0 || multiExporting) return;
    setMultiExporting(true);
    try {
      await onExportMulti(project, selectedMultiVersions);
      setMultiModalOpen(false);
    } finally {
      setMultiExporting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t.result.backToProjects}</span>
        </button>
      </div>

      {/* Automatic New Release Upgrade Notification */}
      {hasNewerVersion && latestRelease && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3.5 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-200 font-medium">
            <ArrowUpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {t.result.upgradeBannerPrefix}{' '}
              <strong className="font-mono-code">{latestRelease.id}</strong>{' '}
              {t.result.upgradeBannerSuffix}
            </span>
          </div>
          <button
            type="button"
            disabled={upgrading}
            onClick={() => onUpgrade(project, latestRelease.id)}
            className="rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {upgrading ? t.result.upgrading : t.result.upgradeAction}
          </button>
        </div>
      )}

      {/* Overview & Action Header */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            {project.iconDataUrl && (
              <img
                src={project.iconDataUrl}
                alt={project.name}
                className="h-16 w-16 rounded-lg border border-stone-300 dark:border-stone-700 shrink-0"
              />
            )}
            <div>
              <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
                {project.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                <span>{project.edition === 'bedrock' ? 'Bedrock' : 'Java'}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-code tabular-nums">{project.version}</span>
                <span aria-hidden="true">·</span>
                <span>{t.create.types[project.outputType]}</span>
                {project.loader && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{project.loader}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-mono-code tabular-nums">
                  {formatBytes(project.estimatedBytes)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t.result.securityPassed}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300 max-w-3xl">
                {project.summary}
              </p>
              {project.compatibilityNote && (
                <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
                  {project.compatibilityNote}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onDownload(project)}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>{t.result.downloadPlay}</span>
            </button>

            <button
              type="button"
              onClick={() => setMultiModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Layers className="h-4 w-4" />
              <span>{t.result.multiExportAction}</span>
            </button>

            <button
              type="button"
              onClick={() => onSave(project)}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookmarkCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{isSaved ? t.result.savedDone : t.result.saveStorage}</span>
            </button>

            <button
              type="button"
              onClick={handleShareClick}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.result.share}</span>
            </button>
          </div>
        </div>

        {shareUrl && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="h-4 w-4" />
              {t.result.shareCopied}
            </span>
            <span className="font-mono-code truncate max-w-md">{shareUrl}</span>
          </div>
        )}
      </section>

      {/* Multi-Version Batch Export Modal */}
      {multiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                  {t.result.multiExportTitle}
                </h2>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {t.result.multiExportDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMultiModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto grid grid-cols-2 gap-2">
              {editionVersions.slice(0, 12).map((v) => {
                const checked = selectedMultiVersions.includes(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => toggleMultiVersion(v.id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-mono-code cursor-pointer ${
                      checked
                        ? 'border-emerald-600 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    <span>{v.id}</span>
                    <span>{checked ? '✓' : '+'}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMultiModalOpen(false)}
                className="rounded-lg border border-stone-300 dark:border-stone-700 px-4 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
              >
                {t.generating.cancel}
              </button>
              <button
                type="button"
                disabled={selectedMultiVersions.length === 0 || multiExporting}
                onClick={handleMultiExportSubmit}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {multiExporting ? t.result.multiExporting : t.result.multiExportBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Added Elements + Platform Install Guide */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6">
          <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
            <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
              {t.result.elementsTitle}
            </h2>
            <span className="font-mono-code text-xs text-stone-500 tabular-nums">
              {t.result.validationAttempts}: {project.validation.attempts}
            </span>
          </div>

          <ul className="divide-y divide-stone-200 dark:divide-stone-800 mt-2">
            {project.elements.map((el, idx) => (
              <li key={`${el.identifier}-${idx}`} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {el.title}
                  </span>
                  <span className="font-mono-code text-xs text-emerald-700 dark:text-emerald-400">
                    {el.kind} · {el.identifier}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  {el.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800 pb-3">
            {t.result.installGuideTitle}
          </h2>
          <ul className="space-y-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
            <li>{t.result.installAndroid}</li>
            <li>{t.result.installIos}</li>
            <li>{t.result.installDesktop}</li>
            <li>{t.result.installWeb}</li>
          </ul>
        </section>
      </div>

      {/* Generated Files Code Inspector */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 px-5 py-3.5">
          <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
            {t.result.filesTitle} ({project.files.length})
          </h2>
          <button
            type="button"
            onClick={handleCopyFile}
            className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copiedCode ? t.blueprint.copied : t.blueprint.copyCode}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-e border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 max-h-96 overflow-y-auto divide-y divide-stone-200/70 dark:divide-stone-800/70">
            {project.files.map((file, idx) => (
              <button
                key={file.path}
                type="button"
                onClick={() => setSelectedFileIndex(idx)}
                className={`w-full flex items-center gap-2 px-4 py-2.5 text-start text-xs font-mono-code transition-colors cursor-pointer ${
                  idx === selectedFileIndex
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{file.path}</span>
              </button>
            ))}
          </aside>

          <div className="lg:col-span-8 bg-stone-950 text-stone-100 p-4 max-h-96 overflow-auto" dir="ltr">
            <pre className="font-mono-code text-xs leading-relaxed whitespace-pre-wrap break-words">
              {activeFile?.content || ''}
            </pre>
          </div>
        </div>
      </section>

      {/* Iterative Refinement Chat */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
        <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
          {t.result.refineTitle}
        </h2>

        {project.revisions.length > 0 && (
          <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div className="text-xs font-semibold text-stone-500 dark:text-stone-400">
              {t.result.revisionsTitle}
            </div>
            {project.revisions.map((rev, i) => (
              <div
                key={rev.id}
                className="text-xs text-stone-700 dark:text-stone-300 flex items-baseline gap-2"
              >
                <span className="font-mono-code text-emerald-600 dark:text-emerald-400 tabular-nums">
                  v{i + 1}
                </span>
                <span className="font-medium">{rev.prompt}</span>
              </div>
            ))}
          </div>
        )}

        {refineError && (
          <p className="text-xs text-red-600 dark:text-red-400">{refineError}</p>
        )}

        <form onSubmit={handleRefineSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={refinePrompt}
            onChange={(e) => setRefinePrompt(e.target.value)}
            placeholder={t.result.refinePlaceholder}
            disabled={refining}
            className="flex-1 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={refining || refinePrompt.trim().length < 3}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="h-4 w-4" />
            <span>{refining ? t.result.refining : t.result.refineBtn}</span>
          </button>
        </form>
      </section>
    </main>
  );
}
