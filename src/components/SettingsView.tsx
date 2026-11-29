import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Download,
  RotateCcw,
  Trash2,
  Save,
  FileJson,
} from 'lucide-react';
import { AppSettings, Department, Student, ThemeMode } from '../types/student';
import { DEPARTMENTS, DEPARTMENT_LABELS } from '../utils/studentHelpers';

interface SettingsViewProps {
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  students: Student[];
  onExportCsv: () => void;
  onExportJson: () => void;
  onRequestRestoreSample: () => void;
  onRequestClearAll: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  onSetTheme,
  settings,
  onUpdateSettings,
  students,
  onExportCsv,
  onExportJson,
  onRequestRestoreSample,
  onRequestClearAll,
}) => {
  const [institutionName, setInstitutionName] = useState(
    settings.institutionName
  );
  const [idPrefix, setIdPrefix] = useState(settings.idPrefix);
  const [defaultDepartment, setDefaultDepartment] = useState<Department>(
    settings.defaultDepartment
  );

  useEffect(() => {
    setInstitutionName(settings.institutionName);
    setIdPrefix(settings.idPrefix);
    setDefaultDepartment(settings.defaultDepartment);
  }, [settings]);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPrefix =
      idPrefix.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') || 'STU';
    const cleanInstitution =
      institutionName.trim() || 'Academic Registry';

    onUpdateSettings({
      institutionName: cleanInstitution,
      idPrefix: cleanPrefix,
      defaultDepartment,
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Workspace Settings
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Customize your StudentHub theme, default registration options, and
          local dataset backups.
        </p>
      </div>

      {/* Appearance */}
      <section className="rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#131829]">
        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
          Interface Theme
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Choose between the light lavender workspace and dark slate mode.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSetTheme('light')}
            className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
              theme === 'light'
                ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600 dark:border-indigo-400 dark:bg-indigo-950/40'
                : 'border-indigo-100 bg-white hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800/80'
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Light Mode
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Crisp white cards on soft lavender canvas
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSetTheme('dark')}
            className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
              theme === 'dark'
                ? 'border-indigo-500 bg-indigo-950/50 ring-1 ring-indigo-500'
                : 'border-indigo-100 bg-white hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800/80'
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-indigo-300">
              <Moon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Dark Mode
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deep navy slate surfaces for low-light environments
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Registration Defaults */}
      <form
        onSubmit={handleSavePreferences}
        className="rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#131829]"
      >
        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
          Registration Preferences
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Configure institution labeling and automatic Student ID formatting.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label
              htmlFor="institutionName"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Institution Label
            </label>
            <input
              id="institutionName"
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder="Academic Registry"
              className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="idPrefix"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Student ID Prefix
            </label>
            <input
              id="idPrefix"
              type="text"
              maxLength={8}
              value={idPrefix}
              onChange={(e) => setIdPrefix(e.target.value.toUpperCase())}
              placeholder="STU"
              className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="defaultDept"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Default Department
            </label>
            <select
              id="defaultDept"
              value={defaultDepartment}
              onChange={(e) =>
                setDefaultDepartment(e.target.value as Department)
              }
              className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept} — {DEPARTMENT_LABELS[dept]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap"
          >
            <Save className="h-4 w-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>

      {/* Data & Storage Management */}
      <section className="rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#131829]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              LocalStorage Data Management
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Currently storing{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                {students.length}
              </span>{' '}
              student {students.length === 1 ? 'record' : 'records'} in your
              browser.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExportCsv}
            disabled={students.length === 0}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 text-sm font-medium text-slate-700 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>Download CSV</span>
          </button>

          <button
            type="button"
            onClick={onExportJson}
            disabled={students.length === 0}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 text-sm font-medium text-slate-700 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <FileJson className="h-4 w-4" />
            <span>Export JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={onRequestRestoreSample}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 text-sm font-medium text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restore Sample Cohort</span>
          </button>

          <button
            type="button"
            onClick={onRequestClearAll}
            disabled={students.length === 0}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/60 transition-colors whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear All Records</span>
          </button>
        </div>
      </section>
    </div>
  );
};
