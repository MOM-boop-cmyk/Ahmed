import type { Translations } from '../i18n/translations';
import type { AppScreen, UserSession } from '../types';

interface TopBarProps {
  t: Translations;
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  session: UserSession | null;
}

export function TopBar({ t, currentScreen, onNavigate, session }: TopBarProps) {
  const navItems: { id: AppScreen; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'create', label: t.nav.create },
    { id: 'projects', label: t.nav.projects },
    { id: 'versions', label: t.nav.versions },
    { id: 'settings', label: t.nav.settings },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 dark:border-stone-800 bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate(session ? 'home' : 'auth')}
          className="font-pixel text-base sm:text-lg tracking-tight text-stone-900 dark:text-stone-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.brandName}
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-400">
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-emerald-600 dark:border-emerald-400 text-stone-900 dark:text-stone-100 font-semibold'
                    : 'border-transparent hover:text-stone-900 dark:hover:text-stone-100 hover:border-stone-300 dark:hover:border-stone-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          {session ? (
            <button
              type="button"
              onClick={() => onNavigate('create')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.newBuild}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.signIn}
            </button>
          )}
        </div>
      </div>

      <nav className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-stone-200 dark:border-stone-800 px-4 py-2 text-xs font-medium text-stone-600 dark:text-stone-400">
        {navItems.map((item) => {
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-emerald-600 dark:border-emerald-400 text-stone-900 dark:text-stone-100 font-semibold'
                  : 'border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
