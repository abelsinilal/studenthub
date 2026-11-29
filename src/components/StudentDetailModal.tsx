import React, { useEffect } from 'react';
import {
  X,
  Mail,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  User,
  Pencil,
  Trash2,
} from 'lucide-react';
import { Student } from '../types/student';
import {
  DEPARTMENT_LABELS,
  formatShortDate,
  getInitials,
} from '../utils/studentHelpers';

interface StudentDetailModalProps {
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  onClose,
  onEdit,
  onDelete,
}) => {
  useEffect(() => {
    if (!student) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-name"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-indigo-100 bg-white shadow-xl dark:border-slate-800 dark:bg-[#131829] overflow-hidden animate-scale-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Profile Header */}
        <div className="flex items-start justify-between gap-4 border-b border-indigo-100/80 bg-[#F8F7FC] px-6 py-5 dark:border-slate-800 dark:bg-[#0F1422]">
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 font-display text-lg font-bold text-white shadow-sm">
              {getInitials(student.fullName)}
            </div>
            <div className="min-w-0">
              <h2
                id="student-detail-name"
                className="font-display text-xl font-bold text-slate-900 dark:text-white truncate"
              >
                {student.fullName}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-medium text-indigo-700 dark:text-indigo-300">
                  {student.studentId}
                </span>
                <span aria-hidden="true">·</span>
                <span>{student.department}</span>
                <span aria-hidden="true">·</span>
                <span>{student.yearOfStudy}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    student.status === 'Active'
                      ? 'font-medium text-emerald-700 dark:text-emerald-400'
                      : 'font-medium text-amber-700 dark:text-amber-400'
                  }
                >
                  {student.status}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close student details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-100/60 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Details Body */}
        <div className="px-6 py-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <Mail className="h-3.5 w-3.5" />
                <span>Email Address</span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 break-all">
                {student.email}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <Phone className="h-3.5 w-3.5" />
                <span>Phone Number</span>
              </div>
              <p className="text-sm font-mono tabular-nums text-slate-800 dark:text-slate-200">
                {student.phone}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Department</span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200">
                {student.department} — {DEPARTMENT_LABELS[student.department]}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <User className="h-3.5 w-3.5" />
                <span>Gender</span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200">
                {student.gender}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                <span>Date of Birth</span>
              </div>
              <p className="text-sm tabular-nums text-slate-800 dark:text-slate-200">
                {formatShortDate(student.dateOfBirth)}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                <span>Registered On</span>
              </div>
              <p className="text-sm tabular-nums text-slate-800 dark:text-slate-200">
                {formatShortDate(student.registeredAt)}
              </p>
            </div>
          </div>

          <div className="border-t border-indigo-100/70 pt-4 dark:border-slate-800/80 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
              <MapPin className="h-3.5 w-3.5" />
              <span>Residential Address</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {student.address}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-indigo-100/80 bg-[#F8F7FC]/60 px-6 py-4 dark:border-slate-800 dark:bg-[#0F1422]/60">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete(student);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/60 transition-colors whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(student);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap"
            >
              <Pencil className="h-4 w-4" />
              <span>Edit Record</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
