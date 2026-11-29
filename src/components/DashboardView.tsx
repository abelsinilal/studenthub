import React from 'react';
import {
  Users,
  UserCheck,
  Building2,
  CalendarPlus,
  ArrowRight,
  UserPlus,
  Download,
  Eye,
  Pencil,
} from 'lucide-react';
import { Department, NavPage, Student } from '../types/student';
import {
  DEPARTMENTS,
  DEPARTMENT_LABELS,
  formatShortDate,
  getInitials,
} from '../utils/studentHelpers';

interface DashboardViewProps {
  students: Student[];
  onNavigate: (page: NavPage) => void;
  onEditStudent: (student: Student) => void;
  onViewStudent: (student: Student) => void;
  onFilterByDepartment: (dept: Department) => void;
  onExportCsv: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  students,
  onNavigate,
  onEditStudent,
  onViewStudent,
  onFilterByDepartment,
  onExportCsv,
}) => {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'Active').length;
  const inactiveStudents = totalStudents - activeStudents;
  const activePercentage =
    totalStudents > 0 ? Math.round((activeStudents / totalStudents) * 100) : 0;

  const activeDepartments = new Set(students.map((s) => s.department)).size;

  const recentStudents = [...students]
    .sort(
      (a, b) =>
        new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime()
    )
    .slice(0, 5);

  const latestStudent = recentStudents[0] ?? null;

  const departmentCounts = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept).length;
    const percentage =
      totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return { dept, count, percentage };
  });

  const maxDeptCount = Math.max(
    1,
    ...departmentCounts.map((item) => item.count)
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#131829]">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Academic Registration Overview
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Monitor student enrollment across engineering departments, inspect
            recent admissions, and maintain accurate academic records.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportCsv}
            disabled={totalStudents === 0}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 text-sm font-medium text-slate-700 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap"
          >
            <UserPlus className="h-4 w-4" />
            <span>New Registration</span>
          </button>
        </div>
      </section>

      {/* KPI Summary Grid */}
      <section
        aria-label="Key student metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-[#131829]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Total Registered
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Users className="h-[18px] w-[18px]" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {totalStudents}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Across {activeDepartments} of {DEPARTMENTS.length} departments
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-[#131829]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Active Students
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <UserCheck className="h-[18px] w-[18px]" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {activeStudents}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {activePercentage}% active · {inactiveStudents} inactive
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-[#131829]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Departments Active
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
              <Building2 className="h-[18px] w-[18px]" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
            {activeDepartments}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            CSE, AIML, ECE, EEE, Civil, Mech
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-[#131829]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Latest Registration
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <CalendarPlus className="h-[18px] w-[18px]" />
            </div>
          </div>
          <p className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white truncate">
            {latestStudent ? latestStudent.fullName : 'No records yet'}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums truncate">
            {latestStudent
              ? `${latestStudent.studentId} · ${formatShortDate(latestStudent.registeredAt)}`
              : 'Register a student to begin'}
          </p>
        </div>
      </section>

      {/* Main Content Split: Recently Registered + Department Distribution */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recently Registered Students */}
        <section className="xl:col-span-2 rounded-2xl border border-indigo-100/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#131829] overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-indigo-100/80 px-6 py-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Recently Registered Students
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Latest {recentStudents.length} entries added to the directory
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('students')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors whitespace-nowrap"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {recentStudents.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                No students registered yet
              </h4>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Start building your student directory by registering the first
                student record.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all"
              >
                <UserPlus className="h-4 w-4" />
                <span>Register First Student</span>
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-indigo-100/70 bg-[#F8F7FC]/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
                    <th className="py-3 pl-6 pr-3">Student</th>
                    <th className="py-3 px-3">Student ID</th>
                    <th className="py-3 px-3">Department</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 pl-3 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-100/60 dark:divide-slate-800/80 text-sm">
                  {recentStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-indigo-50/40 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 pl-6 pr-3">
                        <div className="flex items-center gap-3 min-w-[180px]">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600/90 to-blue-600/90 text-xs font-semibold text-white">
                            {getInitials(student.fullName)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-slate-900 dark:text-white truncate">
                              {student.fullName}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {student.studentId}
                      </td>
                      <td className="py-3.5 px-3 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        <span>{student.department}</span>
                        <span className="mx-1.5 text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {student.yearOfStudy}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-xs font-medium whitespace-nowrap">
                        <span
                          className={
                            student.status === 'Active'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onViewStudent(student)}
                            aria-label={`View ${student.fullName}`}
                            title="View Details"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditStudent(student)}
                            aria-label={`Edit ${student.fullName}`}
                            title="Edit Record"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Department Breakdown */}
        <section className="rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#131829]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Enrollment by Department
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click a department to filter directory
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {departmentCounts.map(({ dept, count, percentage }) => {
              const barWidth =
                count === 0 ? 0 : Math.max(8, Math.round((count / maxDeptCount) * 100));

              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => onFilterByDepartment(dept)}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1 -m-1 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-800 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-400 transition-colors truncate">
                      {dept}{' '}
                      <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                        — {DEPARTMENT_LABELS[dept]}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-indigo-50 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-300"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
