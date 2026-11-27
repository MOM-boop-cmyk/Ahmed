import { useState } from 'react';
import { FolderSearch, LogOut, Moon, Sun } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, ThemeMode, UserSession } from '../types';

interface SettingsScreenProps {
  t: Translations;
  language: Language;
  theme: ThemeMode;
  session: UserSession;
  onChangeLanguage: (lang: Language) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onUpdateSession: (session: UserSession) => void;
  onSignOut: () => void;
}

export function SettingsScreen({
  t,
  language,
  theme,
  session,
  onChangeLanguage,
  onSetTheme,
  onUpdateSession,
  onSignOut,
}: SettingsScreenProps) {
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  const detectPath = () => {
    const ua = navigator.userAgent.toLowerCase();
    let detected = '~/.minecraft/mods';
    if (ua.includes('win')) {
      detected = '%APPDATA%\\.minecraft\\mods | %LOCALAPPDATA%\\Packages\\Microsoft.MinecraftUWP_8wekyb3d8bbwe\\LocalState\\games\\com.mojang';
    } else if (ua.includes('mac')) {
      detected = '~/Library/Application Support/minecraft/mods';
    } else if (ua.includes('android')) {
      detected = '/Android/data/com.mojang.minecraftpe/files/games/com.mojang';
    }
    onUpdateSession({ ...session, savePath: detected });
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
          {t.settings.title}
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Language & Theme */}
      <section className="divide-y divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6">
          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              {t.settings.languageTitle}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.settings.languageDesc}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-stone-100 dark:bg-stone-950 p-1 border border-stone-200 dark:border-stone-800 self-start">
            {(['ar', 'en', 'fr'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  language === lang
                    ? 'bg-white dark:bg-stone-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {lang === 'ar' ? 'العربية (RTL)' : lang === 'en' ? 'English' : 'Français'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6">
          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              {t.settings.themeTitle}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.settings.themeDesc}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-stone-100 dark:bg-stone-950 p-1 border border-stone-200 dark:border-stone-800 self-start">
            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-white dark:bg-stone-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>{t.settings.darkMode}</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-white dark:bg-stone-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>{t.settings.lightMode}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Account & Plan */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              {t.settings.accountTitle}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {session.name} {session.email ? `· ${session.email}` : ''} ·{' '}
              {session.plan === 'pro' ? t.settings.planPro : t.settings.planFree}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                onUpdateSession({
                  ...session,
                  plan: session.plan === 'free' ? 'pro' : 'free',
                })
              }
              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {session.plan === 'free' ? t.settings.upgradePro : t.settings.downgradeFree}
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.settings.signOut}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Save Path */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              {t.settings.savePathTitle}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.settings.savePathDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={detectPath}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
          >
            <FolderSearch className="h-3.5 w-3.5" />
            <span>{t.settings.detectPath}</span>
          </button>
        </div>

        <input
          type="text"
          dir="ltr"
          value={session.savePath}
          onChange={(e) => onUpdateSession({ ...session, savePath: e.target.value })}
          className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3.5 py-2 text-xs font-mono-code text-stone-800 dark:text-stone-200 focus:border-emerald-500 focus:outline-none"
        />
      </section>

      {/* About ModCraft & Legal */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            {t.settings.aboutTitle}
          </h2>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            {t.brandLocalized} · {t.brandSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-stone-200 dark:border-stone-800 py-3 text-xs">
          <div>
            <span className="text-stone-500 dark:text-stone-400">{t.settings.aboutStoreNameLabel}</span>
            <div className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">ModCraft AI</div>
          </div>
          <div>
            <span className="text-stone-500 dark:text-stone-400">{t.settings.aboutPackageLabel}</span>
            <div className="mt-0.5 font-mono-code font-semibold text-stone-900 dark:text-stone-100">
              com.modcraft.app
            </div>
          </div>
          <div>
            <span className="text-stone-500 dark:text-stone-400">{t.settings.aboutDomainLabel}</span>
            <div className="mt-0.5 font-mono-code font-semibold text-emerald-600 dark:text-emerald-400">
              modcraft.app
            </div>
          </div>
        </div>

        <h3 className="text-xs font-semibold text-stone-800 dark:text-stone-200">
          {t.settings.legalTitle}
        </h3>
        <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
          {t.settings.mojangNotice}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setLegalTab(legalTab === 'privacy' ? null : 'privacy')}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
          >
            {t.settings.privacyBtn}
          </button>
          <span className="text-stone-400">·</span>
          <button
            type="button"
            onClick={() => setLegalTab(legalTab === 'terms' ? null : 'terms')}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
          >
            {t.settings.termsBtn}
          </button>
        </div>
        {legalTab && (
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 p-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
            {legalTab === 'privacy' ? t.settings.privacyText : t.settings.termsText}
          </div>
        )}
      </section>
    </main>
  );
}
