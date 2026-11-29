import React from 'react';
import { CheckCircle2, AlertCircle, Info, X, ArrowRight } from 'lucide-react';
import { ToastNotification } from '../types/student';

interface SuccessOverlayProps {
  isOpen: boolean;
  mode: 'create' | 'update';
  studentName: string;
  studentId: string;
  onDismiss: () => void;
  onViewDirectory: () => void;
}

export const RegistrationSuccessModal: React.FC<SuccessOverlayProps> = ({
  isOpen,
  mode,
  studentName,
  studentId,
  onDismiss,
  onViewDirectory,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      onClick={onDismiss}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-indigo-100 bg-white p-7 text-center shadow-xl dark:border-slate-800 dark:bg-[#131829] animate-scale-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Checkmark Graphic */}
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ring-expand"
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" className="animate-check-stroke" />
            </svg>
          </div>
        </div>

        <h2
          id="success-title"
          className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white"
        >
          {mode === 'create'
            ? 'Student Registered Successfully'
            : 'Student Record Updated'}
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-white">
            {studentName}
          </span>{' '}
          has been {mode === 'create' ? 'added to' : 'updated in'} the
          StudentHub registry.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span>Assigned ID:</span>
          <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
            {studentId}
          </span>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onDismiss}
            className="w-full sm:w-auto h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            {mode === 'create' ? 'Register Another' : 'Keep Editing'}
          </button>
          <button
            type="button"
            onClick={onViewDirectory}
            className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap"
          >
            <span>View All Students</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastNotification[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
            ? AlertCircle
            : Info;

        const iconColor =
          toast.type === 'success'
            ? 'text-emerald-600 dark:text-emerald-400'
            : toast.type === 'error'
            ? 'text-red-600 dark:text-red-400'
            : 'text-indigo-600 dark:text-indigo-400';

        return (
          <div
            key={toast.id}
            className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-[#131829] animate-scale-pop"
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
