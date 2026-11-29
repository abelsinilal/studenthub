import React from 'react';
import { Menu, Moon, Sun, UserPlus } from 'lucide-react';
import { NavPage, ThemeMode } from '../types/student';

interface TopBarProps {
  activePage: NavPage;
  isEditing: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onQuickRegister: () => void;
}

const PAGE_TITLES: Record<NavPage, string> = {
  dashboard: 'Dashboard Overview',
  register: 'Student Registration',
  students: 'Student Directory',
  settings: 'System Settings',
};

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  isEditing,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onQuickRegister,
}) => {
  const currentTitle =
    activePage === 'register' && isEditing
      ? 'Edit Student Record'
      : PAGE_TITLES[activePage];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-indigo-100/80 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0D111D]/90 sm:px-6 lg:px-8">
      {/* Left: Mobile Trigger & Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-white text-slate-700 hover:bg-indigo-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 whitespace-nowrap">
            StudentHub
          </span>
          <span
            className="hidden sm:inline text-slate-300 dark:text-slate-700"
            aria-hidden="true"
          >
            /
          </span>
          <h1 className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-white truncate">
            {currentTitle}
          </h1>
        </div>
      </div>

      {/* Right: Theme Switch + Primary Action */}
      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
          title={
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {theme === 'dark' ? (
            <Sun className="h-[18px] w-[18px]" />
          ) : (
            <Moon className="h-[18px] w-[18px]" />
          )}
        </button>

        {activePage !== 'register' && (
          <button
            type="button"
            onClick={onQuickRegister}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            <UserPlus className="h-4 w-4 shrink-0" />
            <span>Register Student</span>
          </button>
        )}
      </div>
    </header>
  );
};
