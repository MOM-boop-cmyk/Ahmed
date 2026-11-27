import { useState } from 'react';
import { ArrowLeft, ArrowRight, Code2, Layers, Plus } from 'lucide-react';
import { HERO_FORGE_IMAGE, INSPIRATION_PRESETS } from '../data/presets';
import type { Translations } from '../i18n/translations';
import type {
  AppScreen,
  InspirationPreset,
  Language,
  ModCraftProject,
  UserSession,
} from '../types';

interface HomeScreenProps {
  t: Translations;
  language: Language;
  session: UserSession;
  projects: ModCraftProject[];
  supportedVersionsCount: number;
  onNavigate: (screen: AppScreen) => void;
  onOpenProject: (project: ModCraftProject) => void;
  onUsePreset: (preset: InspirationPreset) => void;
}

export function HomeScreen({
  t,
  language,
  session,
  projects,
  supportedVersionsCount,
  onNavigate,
  onOpenProject,
  onUsePreset,
}: HomeScreenProps) {
  const [heroError, setHeroError] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const recentProjects = projects.slice(0, 4);
  const ArrowIcon = t.dir === 'rtl' ? ArrowLeft : ArrowRight;

  const quotaRemaining =
    session.plan === 'pro'
      ? '∞'
      : String(Math.max(0, session.dailyLimit - session.dailyUsed));

  const getLocalizedPreset = (preset: InspirationPreset) => ({
    title:
      language === 'ar' ? preset.titleAr : language === 'fr' ? preset.titleFr : preset.titleEn,
    desc:
      language === 'ar' ? preset.descAr : language === 'fr' ? preset.descFr : preset.descEn,
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
        <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-10">
          <h1 className="font-pixel text-2xl sm:text-3xl leading-snug text-stone-900 dark:text-stone-100 text-balance">
            {t.home.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300 max-w-2xl">
            {t.home.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('create')}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>{t.home.createCta}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blueprint')}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Code2 className="h-4 w-4" />
              <span>{t.home.exploreBlueprint}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-56 bg-stone-900">
          {!heroError ? (
            <img
              src={HERO_FORGE_IMAGE}
              alt="ModCraft Digital Anvil"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-56 items-center justify-center bg-gradient-to-br from-stone-900 to-emerald-950">
              <Layers className="h-10 w-10 text-emerald-400" />
            </div>
          )}
        </div>
      </section>

      {/* Metrics Strip (Full-width row below hero split) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <div className="p-5 flex items-center justify-between">
          <span className="text-sm text-stone-500 dark:text-stone-400">{t.home.statsProjects}</span>
          <span className="font-mono-code text-xl font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
            {projects.length}
          </span>
        </div>
        <div className="p-5 flex items-center justify-between">
          <span className="text-sm text-stone-500 dark:text-stone-400">{t.home.statsQuota}</span>
          <span className="font-mono-code text-xl font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {quotaRemaining}
          </span>
        </div>
        <div className="p-5 flex items-center justify-between">
          <span className="text-sm text-stone-500 dark:text-stone-400">{t.home.statsEngines}</span>
          <span className="font-mono-code text-xl font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
            {supportedVersionsCount}
          </span>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            {t.home.recentTitle}
          </h2>
          {projects.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAll}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center">
            <p className="text-sm text-stone-500 dark:text-stone-400">{t.home.recentEmpty}</p>
            <button
              type="button"
              onClick={() => onNavigate('create')}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {t.home.recentEmptyCta}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
            {recentProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onOpenProject(proj)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {proj.iconDataUrl && (
                    <img
                      src={proj.iconDataUrl}
                      alt={proj.name}
                      className="h-10 w-10 rounded-md border border-stone-200 dark:border-stone-700 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {proj.name}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{proj.edition === 'bedrock' ? 'Bedrock' : 'Java'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code tabular-nums">{proj.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.create.types[proj.outputType]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code">{proj.packageExtension}</span>
                    </div>
                  </div>
                </div>
                <ArrowIcon className="h-4 w-4 text-stone-400 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Inspiration Gallery */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            {t.home.inspirationTitle}
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            {t.home.inspirationSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {INSPIRATION_PRESETS.map((preset) => {
            const loc = getLocalizedPreset(preset);
            const hasImage = Boolean(preset.imageUrl) && !brokenImages[preset.id];
            return (
              <article
                key={preset.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden"
              >
                {hasImage && (
                  <div className="h-44 w-full bg-stone-900">
                    <img
                      src={preset.imageUrl}
                      alt={loc.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [preset.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{preset.edition === 'bedrock' ? 'Bedrock' : 'Java'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code tabular-nums">{preset.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.create.types[preset.outputType]}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-stone-900 dark:text-stone-100">
                      {loc.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {loc.desc}
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onUsePreset(preset)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 dark:hover:bg-emerald-500 dark:hover:text-stone-950 dark:hover:border-emerald-500 px-4 py-2 text-xs font-semibold text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
                    >
                      <span>{t.home.useTemplate}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
