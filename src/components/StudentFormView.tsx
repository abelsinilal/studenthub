import React, { useState, useEffect } from 'react';
import {
  RefreshCw,
  UserPlus,
  Save,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react';
import {
  AppSettings,
  Department,
  Gender,
  Student,
  StudentFormData,
  StudentFormErrors,
  StudentStatus,
  YearOfStudy,
} from '../types/student';
import {
  DEPARTMENTS,
  DEPARTMENT_LABELS,
  GENDERS,
  YEARS_OF_STUDY,
  generateStudentId,
  validateStudentForm,
} from '../utils/studentHelpers';

interface StudentFormViewProps {
  existingStudents: Student[];
  editingStudent: Student | null;
  settings: AppSettings;
  onSubmitStudent: (data: StudentFormData, editingId?: string) => void;
  onCancelEdit: () => void;
}

export const StudentFormView: React.FC<StudentFormViewProps> = ({
  existingStudents,
  editingStudent,
  settings,
  onSubmitStudent,
  onCancelEdit,
}) => {
  const buildInitialForm = (): StudentFormData => {
    if (editingStudent) {
      return {
        studentId: editingStudent.studentId,
        fullName: editingStudent.fullName,
        email: editingStudent.email,
        phone: editingStudent.phone,
        gender: editingStudent.gender,
        dateOfBirth: editingStudent.dateOfBirth,
        department: editingStudent.department,
        yearOfStudy: editingStudent.yearOfStudy,
        address: editingStudent.address,
        status: editingStudent.status,
      };
    }

    return {
      studentId: generateStudentId(existingStudents, settings.idPrefix),
      fullName: '',
      email: '',
      phone: '',
      gender: '',
      dateOfBirth: '',
      department: settings.defaultDepartment || '',
      yearOfStudy: '',
      address: '',
      status: 'Active',
    };
  };

  const [formData, setFormData] = useState<StudentFormData>(buildInitialForm);
  const [errors, setErrors] = useState<StudentFormErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  useEffect(() => {
    setFormData(buildInitialForm());
    setErrors({});
    setHasSubmittedOnce(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingStudent?.id, settings.defaultDepartment, settings.idPrefix]);

  const handleFieldChange = <K extends keyof StudentFormData>(
    field: K,
    value: StudentFormData[K]
  ) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (hasSubmittedOnce) {
      const nextErrors = validateStudentForm(
        updated,
        existingStudents,
        editingStudent?.id
      );
      setErrors(nextErrors);
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleRegenerateId = () => {
    const freshId = generateStudentId(existingStudents, settings.idPrefix);
    handleFieldChange('studentId', freshId);
  };

  const handleReset = () => {
    if (editingStudent) {
      setFormData(buildInitialForm());
    } else {
      setFormData({
        studentId: generateStudentId(existingStudents, settings.idPrefix),
        fullName: '',
        email: '',
        phone: '',
        gender: '',
        dateOfBirth: '',
        department: settings.defaultDepartment || '',
        yearOfStudy: '',
        address: '',
        status: 'Active',
      });
    }
    setErrors({});
    setHasSubmittedOnce(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmittedOnce(true);

    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmitStudent(
      {
        ...formData,
        studentId: formData.studentId.trim().toUpperCase(),
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      },
      editingStudent?.id
    );

    if (!editingStudent) {
      // Clear form and prepare next sequential ID for immediate subsequent registration
      setFormData({
        studentId: generateStudentId(
          [
            ...existingStudents,
            {
              id: 'pending',
              studentId: formData.studentId.trim().toUpperCase(),
              fullName: formData.fullName.trim(),
              email: formData.email.trim().toLowerCase(),
              phone: formData.phone.trim(),
              gender: formData.gender as Gender,
              dateOfBirth: formData.dateOfBirth,
              department: formData.department as Department,
              yearOfStudy: formData.yearOfStudy as YearOfStudy,
              address: formData.address.trim(),
              status: formData.status,
              registeredAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
          settings.idPrefix
        ),
        fullName: '',
        email: '',
        phone: '',
        gender: '',
        dateOfBirth: '',
        department: settings.defaultDepartment || '',
        yearOfStudy: '',
        address: '',
        status: 'Active',
      });
      setErrors({});
      setHasSubmittedOnce(false);
    }
  };

  const inputBaseClass =
    'w-full h-11 rounded-xl border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500';

  const getFieldClass = (field: keyof StudentFormData) =>
    `${inputBaseClass} ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70'
        : 'border-indigo-100 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700 dark:focus:border-indigo-400'
    }`;

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Card */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {editingStudent ? 'Edit Student Record' : 'Register New Student'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {editingStudent
              ? `Updating academic profile for ${editingStudent.fullName} (${editingStudent.studentId}).`
              : 'Complete all required student details below. Student ID is automatically generated.'}
          </p>
        </div>

        {editingStudent && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Directory</span>
          </button>
        )}
      </div>

      {/* Form Container */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-indigo-100/90 bg-white p-6 sm:p-8 shadow-xs dark:border-slate-800 dark:bg-[#131829]"
      >
        {hasSubmittedOnce && errorCount > 0 && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
          >
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
            <div>
              <p className="font-semibold">
                Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} before saving
              </p>
              <p className="text-xs mt-0.5 opacity-90">
                Required details must be valid and Student ID / Email must be unique.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              placeholder="e.g., Ananya Sharma"
              className={getFieldClass('fullName')}
            />
            {errors.fullName && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Student ID (Auto-generated) */}
          <div className="space-y-1.5">
            <label
              htmlFor="studentId"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Student ID <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                id="studentId"
                name="studentId"
                type="text"
                value={formData.studentId}
                onChange={(e) =>
                  handleFieldChange('studentId', e.target.value.toUpperCase())
                }
                placeholder="STU-2026-0001"
                className={`${getFieldClass('studentId')} font-mono tabular-nums`}
              />
              {!editingStudent && (
                <button
                  type="button"
                  onClick={handleRegenerateId}
                  title="Generate next available Student ID"
                  aria-label="Generate next available Student ID"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-[#F8F7FC] text-indigo-600 hover:bg-indigo-100/70 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-400 dark:hover:bg-slate-700 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              )}
            </div>
            {errors.studentId ? (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.studentId}
              </p>
            ) : (
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Auto-assigned unique identifier
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              placeholder="student@university.edu"
              className={getFieldClass('email')}
            />
            {errors.email && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              placeholder="+1 (415) 555-0192"
              className={`${getFieldClass('phone')} font-mono tabular-nums`}
            />
            {errors.phone && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="space-y-1.5">
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Gender <span className="text-red-500">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={(e) =>
                handleFieldChange('gender', e.target.value as Gender | '')
              }
              className={getFieldClass('gender')}
            >
              <option value="">Select gender</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.gender && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.gender}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div className="space-y-1.5">
            <label
              htmlFor="dateOfBirth"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              max={new Date().toISOString().split('T')[0]}
              value={formData.dateOfBirth}
              onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
              className={`${getFieldClass('dateOfBirth')} tabular-nums`}
            />
            {errors.dateOfBirth && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.dateOfBirth}
              </p>
            )}
          </div>

          {/* Department */}
          <div className="space-y-1.5">
            <label
              htmlFor="department"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Department <span className="text-red-500">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={(e) =>
                handleFieldChange('department', e.target.value as Department | '')
              }
              className={getFieldClass('department')}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept} — {DEPARTMENT_LABELS[dept]}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.department}
              </p>
            )}
          </div>

          {/* Year of Study */}
          <div className="space-y-1.5">
            <label
              htmlFor="yearOfStudy"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Year of Study <span className="text-red-500">*</span>
            </label>
            <select
              id="yearOfStudy"
              name="yearOfStudy"
              value={formData.yearOfStudy}
              onChange={(e) =>
                handleFieldChange(
                  'yearOfStudy',
                  e.target.value as YearOfStudy | ''
                )
              }
              className={getFieldClass('yearOfStudy')}
            >
              <option value="">Select year</option>
              {YEARS_OF_STUDY.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.yearOfStudy && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.yearOfStudy}
              </p>
            )}
          </div>

          {/* Enrollment Status (available for both new and editing) */}
          <div className="sm:col-span-2 space-y-1.5">
            <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Enrollment Status
            </span>
            <div className="inline-flex rounded-xl border border-indigo-100 bg-[#F8F7FC] p-1 dark:border-slate-800 dark:bg-slate-900">
              {(['Active', 'Inactive'] as StudentStatus[]).map((statusOption) => {
                const selected = formData.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => handleFieldChange('status', statusOption)}
                    className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      selected
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {statusOption}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Address */}
          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="address"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              value={formData.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
              placeholder="Street address, apartment/suite, city, state, postal code"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 ${
                errors.address
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70'
                  : 'border-indigo-100 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700 dark:focus:border-indigo-400'
              }`}
            />
            {errors.address && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.address}
              </p>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-indigo-100/80 pt-6 dark:border-slate-800">
          <button
            type="button"
            onClick={editingStudent ? onCancelEdit : handleReset}
            className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            {editingStudent ? 'Cancel Edit' : 'Clear Form'}
          </button>

          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 text-sm font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            {editingStudent ? (
              <>
                <Save className="h-4 w-4" />
                <span>Update Student</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                <span>Register Student</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
