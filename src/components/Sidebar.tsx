import React from 'react';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react';
import { NavPage } from '../types/student';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  totalStudents: number;
  institutionName: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  isEditing: boolean;
}

const NAV_ITEMS: {
  id: NavPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'register', label: 'Register Student', icon: UserPlus },
  { id: 'students', label: 'All Students', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onNavigate,
  totalStudents,
  institutionName,
  mobileOpen,
  onCloseMobile,
  isEditing,
}) => {
  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-[#111626] border-r border-indigo-100/80 dark:border-slate-800/90">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-indigo-100/70 dark:border-slate-800/80">
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="block font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                StudentHub
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 truncate max-w-[148px]">
                {institutionName}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Main navigation" className="px-3.5 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            const displayLabel =
              item.id === 'register' && isEditing
                ? 'Edit Student'
                : item.label;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-indigo-50/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-indigo-400'
                    }`}
                  />
                  <span>{displayLabel}</span>
                </span>

                {item.id === 'students' && (
                  <span
                    className={`tabular-nums text-xs font-mono font-medium ${
                      isActive
                        ? 'text-indigo-100'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {totalStudents}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Quiet Footer Summary */}
      <div className="p-4 border-t border-indigo-100/70 dark:border-slate-800/80">
        <div className="rounded-xl bg-[#F5F3FF]/70 dark:bg-slate-900/80 border border-indigo-100/80 dark:border-slate-800 px-4 py-3">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Academic Registry
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {totalStudents} {totalStudents === 1 ? 'record' : 'records'} stored locally
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[260px]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 left-0 z-50 w-[272px] transform transition-transform duration-200 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};
