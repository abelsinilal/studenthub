import React, { useMemo } from 'react';
import {
  Search,
  Download,
  UserPlus,
  Pencil,
  Trash2,
  Eye,
  X,
  Users,
  Filter,
} from 'lucide-react';
import { Department, Student, YearOfStudy } from '../types/student';
import {
  DEPARTMENTS,
  YEARS_OF_STUDY,
  exportStudentsToCSV,
  getInitials,
} from '../utils/studentHelpers';

interface StudentListViewProps {
  students: Student[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  departmentFilter: Department | 'ALL';
  onDepartmentFilterChange: (dept: Department | 'ALL') => void;
  yearFilter: YearOfStudy | 'ALL';
  onYearFilterChange: (year: YearOfStudy | 'ALL') => void;
  onRegisterNew: () => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (student: Student) => void;
  onViewStudent: (student: Student) => void;
  onToggleStatus: (student: Student) => void;
}

export const StudentListView: React.FC<StudentListViewProps> = ({
  students,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentFilterChange,
  yearFilter,
  onYearFilterChange,
  onRegisterNew,
  onEditStudent,
  onDeleteStudent,
  onViewStudent,
  onToggleStatus,
}) => {
  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDepartment =
        departmentFilter === 'ALL' || student.department === departmentFilter;
      const matchesYear =
        yearFilter === 'ALL' || student.yearOfStudy === yearFilter;
      const matchesSearch =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query);

      return matchesDepartment && matchesYear && matchesSearch;
    });
  }, [students, searchQuery, departmentFilter, yearFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    departmentFilter !== 'ALL' ||
    yearFilter !== 'ALL';

  const clearAllFilters = () => {
    onSearchChange('');
    onDepartmentFilterChange('ALL');
    onYearFilterChange('ALL');
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Search, Filters & CSV Download */}
      <div className="rounded-2xl border border-indigo-100/90 bg-white p-4 sm:p-5 shadow-xs dark:border-slate-800 dark:bg-[#131829] space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Instant Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, student ID, email, or department..."
              aria-label="Search students"
              className="h-11 w-full rounded-xl border border-indigo-100 bg-[#F8F7FC]/70 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-100/60 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter Dropdowns & Export */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400 hidden sm:block" />
              <select
                aria-label="Filter by department"
                value={departmentFilter}
                onChange={(e) =>
                  onDepartmentFilterChange(e.target.value as Department | 'ALL')
                }
                className="h-10 rounded-xl border border-indigo-100 bg-white px-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="ALL">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label="Filter by year of study"
              value={yearFilter}
              onChange={(e) =>
                onYearFilterChange(e.target.value as YearOfStudy | 'ALL')
              }
              className="h-10 rounded-xl border border-indigo-100 bg-white px-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="ALL">All Years</option>
              {YEARS_OF_STUDY.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => exportStudentsToCSV(filteredStudents)}
              disabled={filteredStudents.length === 0}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 text-sm font-medium text-slate-700 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Download CSV</span>
            </button>
          </div>
        </div>

        {/* Result Summary Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p className="tabular-nums">
            Showing{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {filteredStudents.length}
            </span>{' '}
            of{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {students.length}
            </span>{' '}
            {students.length === 1 ? 'student' : 'students'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Clear active filters
            </button>
          )}
        </div>
      </div>

      {/* Directory Table / Empty States */}
      <div className="rounded-2xl border border-indigo-100/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#131829] overflow-hidden">
        {students.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              Your student directory is empty
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              There are currently no registered students in StudentHub. Register
              a new student to start managing academic records.
            </p>
            <button
              type="button"
              onClick={onRegisterNew}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 transition-all"
            >
              <UserPlus className="h-4 w-4" />
              <span>Register Student</span>
            </button>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              No matching students found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Try adjusting your search keywords or resetting the department and
              year filters.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 inline-flex h-10 items-center rounded-xl border border-indigo-100 bg-[#F8F7FC] px-4 text-sm font-medium text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-slate-700 transition-colors"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-indigo-100/80 bg-[#F8F7FC]/80 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
                  <th className="py-3.5 pl-6 pr-3">Student ID</th>
                  <th className="py-3.5 px-3">Student Name</th>
                  <th className="py-3.5 px-3">Email</th>
                  <th className="py-3.5 px-3">Phone</th>
                  <th className="py-3.5 px-3">Department</th>
                  <th className="py-3.5 px-3">Year</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-100/60 dark:divide-slate-800/80 text-sm">
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="group hover:bg-indigo-50/40 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 pl-6 pr-3 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300 tabular-nums whitespace-nowrap">
                      {student.studentId}
                    </td>

                    <td className="py-3.5 px-3">
                      <button
                        type="button"
                        onClick={() => onViewStudent(student)}
                        className="flex items-center gap-3 text-left group/name focus:outline-none"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-xs font-semibold text-white">
                          {getInitials(student.fullName)}
                        </div>
                        <span className="font-medium text-slate-900 group-hover/name:text-indigo-600 dark:text-white dark:group-hover/name:text-indigo-400 transition-colors whitespace-nowrap">
                          {student.fullName}
                        </span>
                      </button>
                    </td>

                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {student.email}
                    </td>

                    <td className="py-3.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                      {student.phone}
                    </td>

                    <td className="py-3.5 px-3 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {student.department}
                    </td>

                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {student.yearOfStudy}
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(student)}
                        title="Click to toggle Active / Inactive status"
                        className={`text-xs font-semibold transition-opacity hover:opacity-80 ${
                          student.status === 'Active'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {student.status}
                      </button>
                    </td>

                    <td className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onViewStudent(student)}
                          aria-label={`View details for ${student.fullName}`}
                          title="View Details"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300 transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditStudent(student)}
                          aria-label={`Edit ${student.fullName}`}
                          title="Edit"
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-950/60 transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteStudent(student)}
                          aria-label={`Delete ${student.fullName}`}
                          title="Delete"
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
