import { useState, type FormEvent } from 'react';
import { Globe, Moon, Sun, ShieldCheck } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, ThemeMode, UserSession } from '../types';
import { HERO_FORGE_IMAGE } from '../data/presets';

interface AuthScreenProps {
  t: Translations;
  language: Language;
  theme: ThemeMode;
  onChangeLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onSignIn: (session: UserSession) => void;
}

export function AuthScreen({
  t,
  language,
  theme,
  onChangeLanguage,
  onToggleTheme,
  onSignIn,
}: AuthScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const detectDefaultPath = () => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('win')) return '%APPDATA%\\.minecraft\\mods';
    if (ua.includes('mac')) return '~/Library/Application Support/minecraft/mods';
    if (ua.includes('android')) return '/Android/data/com.mojang.minecraftpe/files/games/com.mojang';
    return '~/.minecraft/mods';
  };

  const createSession = (
    provider: UserSession['provider'],
    name: string,
    userEmail?: string
  ) => {
    onSignIn({
      id: `${provider}-${Date.now()}`,
      name,
      email: userEmail,
      provider,
      plan: 'free',
      dailyUsed: 0,
      dailyLimit: 5,
      savePath: detectDefaultPath(),
    });
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const displayName = email.split('@')[0] || 'Builder';
    createSession('email', displayName, email.trim());
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-14">
      {/* Utility language & theme bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-stone-500 dark:text-stone-400" />
          <div className="flex items-center gap-1 rounded-lg bg-stone-200/70 dark:bg-stone-900 p-1">
            {(['ar', 'en', 'fr'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === lang
                    ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : 'Français'}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span>{theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Visual Hero Column */}
        <section className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
          <div className="p-6 sm:p-8">
            <h1 className="font-pixel text-2xl sm:text-3xl leading-snug text-stone-900 dark:text-stone-100 text-balance">
              {t.auth.heroTitle}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300 max-w-2xl">
              {t.auth.heroSubtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>Bedrock .mcaddon</span>
              <span aria-hidden="true">·</span>
              <span>Java Data Pack</span>
              <span aria-hidden="true">·</span>
              <span>Fabric / Forge / NeoForge</span>
              <span aria-hidden="true">·</span>
              <span>GLSL Shaders</span>
            </div>
          </div>

          <div className="relative h-56 sm:h-72 w-full bg-stone-900">
            {!heroImgFailed ? (
              <img
                src={HERO_FORGE_IMAGE}
                alt="ModCraft Voxel Anvil"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-900 via-stone-800 to-emerald-950 p-6 text-center">
                <span className="font-pixel text-lg text-emerald-400">{t.brandName}</span>
              </div>
            )}
          </div>
        </section>

        {/* Sign-In Form Column */}
        <section className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8">
          <div>
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  {t.auth.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  {t.auth.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {t.auth.signInEmail}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
              <span className="text-xs text-stone-400">·</span>
              <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => createSession('google', 'Google Builder', 'builder@gmail.com')}
                className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
              >
                {t.auth.continueGoogle}
              </button>

              <button
                type="button"
                onClick={() => createSession('apple', 'Apple Builder', 'builder@icloud.com')}
                className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
              >
                {t.auth.continueApple}
              </button>

              <button
                type="button"
                onClick={() => createSession('guest', 'Guest Crafter')}
                className="w-full rounded-lg border border-emerald-600/40 dark:border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/40 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
              >
                {t.auth.continueGuest}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-t border-stone-200 dark:border-stone-800 pt-4 text-xs text-stone-500 dark:text-stone-400">
            <p>{t.auth.guestLimitNote}</p>
            <p className="flex items-start gap-1.5 leading-relaxed">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <span>{t.auth.mojangDisclaimer}</span>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
