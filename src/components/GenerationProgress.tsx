import { Check, Loader2, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { GenerationStage } from '../types';

interface GenerationProgressProps {
  t: Translations;
  stage: GenerationStage;
  detail?: string;
  onCancel: () => void;
}

const ORDERED_STAGES: GenerationStage[] = [
  'analyzing',
  'writing',
  'assembling',
  'validating',
  'ready',
];

export function GenerationProgress({
  t,
  stage,
  detail,
  onCancel,
}: GenerationProgressProps) {
  const activeIndex = ORDERED_STAGES.indexOf(stage);
  const progressPct = Math.round(((activeIndex + 1) / ORDERED_STAGES.length) * 100);

  return (
    <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-pixel text-xl text-stone-900 dark:text-stone-100">
              {t.generating.title}
            </h1>
            <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
              {t.generating.subtitle}
            </p>
          </div>
          <span className="font-mono-code text-lg font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
            {progressPct}%
          </span>
        </div>

        {/* Linear progress track */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 transition-transform duration-300 origin-left rtl:origin-right"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* Stage Checklist */}
        <ol className="space-y-3 border-t border-stone-200 dark:border-stone-800 pt-5">
          {ORDERED_STAGES.map((st, idx) => {
            const done = idx < activeIndex || stage === 'ready';
            const current = idx === activeIndex && stage !== 'ready';
            return (
              <li
                key={st}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md border text-xs font-mono-code tabular-nums ${
                      done
                        ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950'
                        : current
                        ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400'
                        : 'border-stone-300 dark:border-stone-700 text-stone-400'
                    }`}
                  >
                    {done ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : current ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span
                    className={
                      done || current
                        ? 'font-medium text-stone-900 dark:text-stone-100'
                        : 'text-stone-400 dark:text-stone-500'
                    }
                  >
                    {t.generating.stages[st]}
                  </span>
                </div>
                {current && detail && (
                  <span className="font-mono-code text-xs text-amber-600 dark:text-amber-400">
                    {detail}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 dark:border-stone-800 pt-4">
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {t.generating.healingNote}
          </p>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>{t.generating.cancel}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
