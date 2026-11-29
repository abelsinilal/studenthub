import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { StudentFormView } from './components/StudentFormView';
import { StudentListView } from './components/StudentListView';
import { SettingsView } from './components/SettingsView';
import { ConfirmModal } from './components/ConfirmModal';
import { StudentDetailModal } from './components/StudentDetailModal';
import {
  RegistrationSuccessModal,
  ToastContainer,
} from './components/SuccessFeedback';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  AppSettings,
  Department,
  Gender,
  NavPage,
  Student,
  StudentFormData,
  ThemeMode,
  ToastNotification,
  YearOfStudy,
} from './types/student';
import {
  exportStudentsToCSV,
  getSeedStudents,
} from './utils/studentHelpers';

type ConfirmState =
  | { type: 'delete-student'; student: Student }
  | { type: 'clear-all' }
  | { type: 'restore-sample' }
  | null;

interface SuccessModalState {
  mode: 'create' | 'update';
  studentName: string;
  studentId: string;
}

const DEFAULT_SETTINGS: AppSettings = {
  idPrefix: 'STU',
  defaultDepartment: 'CSE',
  institutionName: 'Academic Registry',
};

export default function App() {
  const [students, setStudents] = useLocalStorage<Student[]>(
    'studenthub_students_v1',
    getSeedStudents
  );
  const [theme, setTheme] = useLocalStorage<ThemeMode>(
    'studenthub_theme_v1',
    'light'
  );
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    'studenthub_settings_v1',
    DEFAULT_SETTINGS
  );

  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [confirmState, setConfirmState] = useState<ConfirmState>(null);
  const [successModal, setSuccessModal] = useState<SuccessModalState | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Directory filters
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | 'ALL'>(
    'ALL'
  );
  const [yearFilter, setYearFilter] = useState<YearOfStudy | 'ALL'>('ALL');

  // Apply dark mode class cleanly on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const addToast = useCallback(
    (type: ToastNotification['type'], title: string, message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleNavigate = (page: NavPage) => {
    if (page !== 'register') {
      setEditingStudent(null);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickRegister = () => {
    setEditingStudent(null);
    setActivePage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEdit = (student: Student) => {
    setEditingStudent(student);
    setActivePage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    setActivePage('students');
  };

  const handleSubmitStudent = (data: StudentFormData, editingId?: string) => {
    const now = new Date().toISOString();

    if (editingId) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                studentId: data.studentId,
                fullName: data.fullName,
                email: data.email,
                phone: data.phone,
                gender: data.gender as Gender,
                dateOfBirth: data.dateOfBirth,
                department: data.department as Department,
                yearOfStudy: data.yearOfStudy as YearOfStudy,
                address: data.address,
                status: data.status,
                updatedAt: now,
              }
            : item
        )
      );
      setEditingStudent(null);
      setSuccessModal({
        mode: 'update',
        studentName: data.fullName,
        studentId: data.studentId,
      });
    } else {
      const newStudent: Student = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `stu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        studentId: data.studentId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        gender: data.gender as Gender,
        dateOfBirth: data.dateOfBirth,
        department: data.department as Department,
        yearOfStudy: data.yearOfStudy as YearOfStudy,
        address: data.address,
        status: data.status,
        registeredAt: now,
        updatedAt: now,
      };
      setStudents((prev) => [newStudent, ...prev]);
      setSuccessModal({
        mode: 'create',
        studentName: newStudent.fullName,
        studentId: newStudent.studentId,
      });
    }
  };

  const handleToggleStudentStatus = (student: Student) => {
    const nextStatus = student.status === 'Active' ? 'Inactive' : 'Active';
    setStudents((prev) =>
      prev.map((item) =>
        item.id === student.id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item
      )
    );
    addToast(
      'info',
      'Status Updated',
      `${student.fullName} marked as ${nextStatus}.`
    );
  };

  const handleConfirmAction = () => {
    if (!confirmState) return;

    if (confirmState.type === 'delete-student') {
      const target = confirmState.student;
      setStudents((prev) => prev.filter((item) => item.id !== target.id));
      if (editingStudent?.id === target.id) {
        setEditingStudent(null);
      }
      addToast(
        'success',
        'Student Deleted',
        `${target.fullName} (${target.studentId}) was removed from records.`
      );
    } else if (confirmState.type === 'clear-all') {
      setStudents([]);
      setEditingStudent(null);
      addToast(
        'info',
        'Records Cleared',
        'All student records have been removed from LocalStorage.'
      );
    } else if (confirmState.type === 'restore-sample') {
      setStudents(getSeedStudents());
      setEditingStudent(null);
      addToast(
        'success',
        'Sample Cohort Restored',
        'Starter student records have been loaded into the directory.'
      );
    }

    setConfirmState(null);
  };

  const handleFilterByDepartment = (dept: Department) => {
    setDepartmentFilter(dept);
    setYearFilter('ALL');
    setSearchQuery('');
    setActivePage('students');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportCsv = () => {
    if (students.length === 0) return;
    exportStudentsToCSV(students);
    addToast(
      'success',
      'CSV Export Ready',
      `Downloaded ${students.length} student ${
        students.length === 1 ? 'record' : 'records'
      }.`
    );
  };

  const handleExportJson = () => {
    if (students.length === 0) return;
    const blob = new Blob([JSON.stringify(students, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `studenthub-backup-${new Date().toISOString().slice(0, 10)}.json`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast(
      'success',
      'JSON Backup Exported',
      'Saved full student records backup to your device.'
    );
  };

  const handleUpdateSettings = (next: AppSettings) => {
    setSettings(next);
    addToast(
      'success',
      'Preferences Saved',
      'Your StudentHub settings have been updated.'
    );
  };

  const confirmModalCopy = (() => {
    if (!confirmState) return null;
    if (confirmState.type === 'delete-student') {
      return {
        title: 'Delete Student Record?',
        message: `Are you sure you want to permanently delete ${confirmState.student.fullName} (${confirmState.student.studentId})? This action cannot be undone.`,
        confirmLabel: 'Delete Student',
        variant: 'danger' as const,
      };
    }
    if (confirmState.type === 'clear-all') {
      return {
        title: 'Clear All Student Records?',
        message: `This will permanently remove all ${students.length} student records stored in your browser LocalStorage.`,
        confirmLabel: 'Clear All Records',
        variant: 'danger' as const,
      };
    }
    return {
      title: 'Restore Sample Cohort?',
      message:
        'This will replace your current directory with the 6 sample student records.',
      confirmLabel: 'Restore Sample Data',
      variant: 'primary' as const,
    };
  })();

  return (
    <div className="min-h-screen bg-[#F5F3FF] text-slate-900 dark:bg-[#0B0F1A] dark:text-slate-100 transition-colors duration-150">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        totalStudents={students.length}
        institutionName={settings.institutionName}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        isEditing={Boolean(editingStudent)}
      />

      <div className="lg:pl-[260px] flex min-h-screen flex-col">
        <TopBar
          activePage={activePage}
          isEditing={Boolean(editingStudent)}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickRegister={handleQuickRegister}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {activePage === 'dashboard' && (
              <DashboardView
                students={students}
                onNavigate={handleNavigate}
                onEditStudent={handleStartEdit}
                onViewStudent={(student) => setViewingStudent(student)}
                onFilterByDepartment={handleFilterByDepartment}
                onExportCsv={handleExportCsv}
              />
            )}

            {activePage === 'register' && (
              <StudentFormView
                existingStudents={students}
                editingStudent={editingStudent}
                settings={settings}
                onSubmitStudent={handleSubmitStudent}
                onCancelEdit={handleCancelEdit}
              />
            )}

            {activePage === 'students' && (
              <StudentListView
                students={students}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                departmentFilter={departmentFilter}
                onDepartmentFilterChange={setDepartmentFilter}
                yearFilter={yearFilter}
                onYearFilterChange={setYearFilter}
                onRegisterNew={handleQuickRegister}
                onEditStudent={handleStartEdit}
                onDeleteStudent={(student) =>
                  setConfirmState({ type: 'delete-student', student })
                }
                onViewStudent={(student) => setViewingStudent(student)}
                onToggleStatus={handleToggleStudentStatus}
              />
            )}

            {activePage === 'settings' && (
              <SettingsView
                theme={theme}
                onSetTheme={setTheme}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                students={students}
                onExportCsv={handleExportCsv}
                onExportJson={handleExportJson}
                onRequestRestoreSample={() =>
                  setConfirmState({ type: 'restore-sample' })
                }
                onRequestClearAll={() =>
                  setConfirmState({ type: 'clear-all' })
                }
              />
            )}
          </div>
        </main>
      </div>

      {/* Confirmation Popup */}
      {confirmModalCopy && (
        <ConfirmModal
          isOpen={Boolean(confirmState)}
          title={confirmModalCopy.title}
          message={confirmModalCopy.message}
          confirmLabel={confirmModalCopy.confirmLabel}
          variant={confirmModalCopy.variant}
          onConfirm={handleConfirmAction}
          onCancel={() => setConfirmState(null)}
        />
      )}

      {/* Student Full Profile Modal */}
      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleStartEdit}
        onDelete={(student) =>
          setConfirmState({ type: 'delete-student', student })
        }
      />

      {/* Animated Registration / Update Confirmation */}
      {successModal && (
        <RegistrationSuccessModal
          isOpen={Boolean(successModal)}
          mode={successModal.mode}
          studentName={successModal.studentName}
          studentId={successModal.studentId}
          onDismiss={() => setSuccessModal(null)}
          onViewDirectory={() => {
            setSuccessModal(null);
            setActivePage('students');
          }}
        />
      )}

      {/* Non-blocking Toast Feedback */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
