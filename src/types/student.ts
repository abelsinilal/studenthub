export type Department = 'CSE' | 'AIML' | 'ECE' | 'EEE' | 'Civil' | 'Mechanical';

export type YearOfStudy = '1st Year' | '2nd Year' | '3rd Year' | '4th Year';

export type Gender = 'Male' | 'Female' | 'Non-binary' | 'Prefer not to say';

export type StudentStatus = 'Active' | 'Inactive';

export type NavPage = 'dashboard' | 'register' | 'students' | 'settings';

export type ThemeMode = 'light' | 'dark';

export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  department: Department;
  yearOfStudy: YearOfStudy;
  address: string;
  status: StudentStatus;
  registeredAt: string;
  updatedAt: string;
}

export interface StudentFormData {
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender | '';
  dateOfBirth: string;
  department: Department | '';
  yearOfStudy: YearOfStudy | '';
  address: string;
  status: StudentStatus;
}

export type StudentFormErrors = Partial<Record<keyof StudentFormData, string>>;

export interface AppSettings {
  idPrefix: string;
  defaultDepartment: Department;
  institutionName: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
