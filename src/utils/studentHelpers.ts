import {
  Department,
  Gender,
  Student,
  StudentFormData,
  StudentFormErrors,
  YearOfStudy,
} from '../types/student';

export const DEPARTMENTS: Department[] = [
  'CSE',
  'AIML',
  'ECE',
  'EEE',
  'Civil',
  'Mechanical',
];

export const DEPARTMENT_LABELS: Record<Department, string> = {
  CSE: 'Computer Science & Engineering',
  AIML: 'AI & Machine Learning',
  ECE: 'Electronics & Communication',
  EEE: 'Electrical & Electronics',
  Civil: 'Civil Engineering',
  Mechanical: 'Mechanical Engineering',
};

export const YEARS_OF_STUDY: YearOfStudy[] = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
];

export const GENDERS: Gender[] = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
];

export function generateStudentId(
  existingStudents: Student[],
  prefix = 'STU'
): string {
  const cleanPrefix = prefix.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') || 'STU';
  const year = new Date().getFullYear();
  const existingIds = new Set(
    existingStudents.map((s) => s.studentId.trim().toUpperCase())
  );

  let maxNum = 0;
  const pattern = new RegExp(`^${cleanPrefix}-${year}-(\\d+)$`);
  for (const student of existingStudents) {
    const match = student.studentId.trim().toUpperCase().match(pattern);
    if (match) {
      const parsed = parseInt(match[1], 10);
      if (parsed > maxNum) {
        maxNum = parsed;
      }
    }
  }

  let candidateNum = maxNum + 1;
  let candidate = `${cleanPrefix}-${year}-${String(candidateNum).padStart(4, '0')}`;
  while (existingIds.has(candidate)) {
    candidateNum += 1;
    candidate = `${cleanPrefix}-${year}-${String(candidateNum).padStart(4, '0')}`;
  }

  return candidate;
}

export function validateStudentForm(
  data: StudentFormData,
  existingStudents: Student[],
  editingRecordId?: string | null
): StudentFormErrors {
  const errors: StudentFormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const trimmedId = data.studentId.trim().toUpperCase();
  if (!trimmedId) {
    errors.studentId = 'Student ID is required.';
  } else if (!/^[A-Z0-9-]{4,24}$/.test(trimmedId)) {
    errors.studentId = 'Use 4–24 letters, numbers, or hyphens.';
  } else {
    const duplicateId = existingStudents.find(
      (s) =>
        s.studentId.trim().toUpperCase() === trimmedId &&
        s.id !== editingRecordId
    );
    if (duplicateId) {
      errors.studentId = `Student ID "${trimmedId}" is already assigned.`;
    }
  }

  const trimmedEmail = data.email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (e.g., name@university.edu).';
  } else {
    const duplicateEmail = existingStudents.find(
      (s) =>
        s.email.trim().toLowerCase() === trimmedEmail &&
        s.id !== editingRecordId
    );
    if (duplicateEmail) {
      errors.email = 'A student with this email address is already registered.';
    }
  }

  const trimmedPhone = data.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[+\d\s().-]+$/.test(trimmedPhone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).';
  }

  if (!data.gender) {
    errors.gender = 'Please select a gender option.';
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dob = new Date(data.dateOfBirth);
    const today = new Date();
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Enter a valid date of birth.';
    } else if (dob > today) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    } else {
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 14 || age > 100) {
        errors.dateOfBirth = 'Student age must be between 14 and 100 years.';
      }
    }
  }

  if (!data.department) {
    errors.department = 'Please select a department.';
  }

  if (!data.yearOfStudy) {
    errors.yearOfStudy = 'Please select the year of study.';
  }

  if (!data.address.trim()) {
    errors.address = 'Residential address is required.';
  } else if (data.address.trim().length < 6) {
    errors.address = 'Please enter a complete address (at least 6 characters).';
  }

  return errors;
}

export function formatShortDate(isoString: string): string {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function escapeCsvCell(value: string): string {
  const stringValue = String(value ?? '');
  if (
    stringValue.includes(',') ||
    stringValue.includes('"') ||
    stringValue.includes('\n')
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

export function exportStudentsToCSV(students: Student[]): void {
  const headers = [
    'Student ID',
    'Full Name',
    'Email Address',
    'Phone Number',
    'Gender',
    'Date of Birth',
    'Department',
    'Year of Study',
    'Status',
    'Address',
    'Registered Date',
  ];

  const rows = students.map((student) => [
    student.studentId,
    student.fullName,
    student.email,
    student.phone,
    student.gender,
    student.dateOfBirth,
    student.department,
    student.yearOfStudy,
    student.status,
    student.address,
    formatShortDate(student.registeredAt),
  ]);

  const csvContent = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateTag = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `studenthub-records-${dateTag}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getSeedStudents(): Student[] {
  const year = new Date().getFullYear();
  return [
    {
      id: 'seed-1',
      studentId: `STU-${year}-0001`,
      fullName: 'Ananya Sharma',
      email: 'ananya.sharma@studenthub.edu',
      phone: '+1 (415) 890-2341',
      gender: 'Female',
      dateOfBirth: '2004-05-14',
      department: 'CSE',
      yearOfStudy: '3rd Year',
      address: '420 University Ave, Apt 4B, Palo Alto, CA 94301',
      status: 'Active',
      registeredAt: '2026-11-26T09:15:00.000Z',
      updatedAt: '2026-11-26T09:15:00.000Z',
    },
    {
      id: 'seed-2',
      studentId: `STU-${year}-0002`,
      fullName: 'Marcus Chen',
      email: 'marcus.chen@studenthub.edu',
      phone: '+1 (415) 742-9910',
      gender: 'Male',
      dateOfBirth: '2005-02-22',
      department: 'AIML',
      yearOfStudy: '2nd Year',
      address: '118 Maplewood Terrace, San Jose, CA 95112',
      status: 'Active',
      registeredAt: '2026-11-27T11:30:00.000Z',
      updatedAt: '2026-11-27T11:30:00.000Z',
    },
    {
      id: 'seed-3',
      studentId: `STU-${year}-0003`,
      fullName: 'Priya Nair',
      email: 'priya.nair@studenthub.edu',
      phone: '+1 (650) 318-4452',
      gender: 'Female',
      dateOfBirth: '2003-09-08',
      department: 'ECE',
      yearOfStudy: '4th Year',
      address: '890 Oakridge Blvd, Mountain View, CA 94040',
      status: 'Active',
      registeredAt: '2026-11-27T16:45:00.000Z',
      updatedAt: '2026-11-27T16:45:00.000Z',
    },
    {
      id: 'seed-4',
      studentId: `STU-${year}-0004`,
      fullName: 'Liam O’Connor',
      email: 'liam.oconnor@studenthub.edu',
      phone: '+1 (408) 519-7804',
      gender: 'Male',
      dateOfBirth: '2006-01-19',
      department: 'Mechanical',
      yearOfStudy: '1st Year',
      address: '54 Crescent Park, Santa Clara, CA 95050',
      status: 'Active',
      registeredAt: '2026-11-28T08:20:00.000Z',
      updatedAt: '2026-11-28T08:20:00.000Z',
    },
    {
      id: 'seed-5',
      studentId: `STU-${year}-0005`,
      fullName: 'Elena Rodriguez',
      email: 'elena.rodriguez@studenthub.edu',
      phone: '+1 (510) 602-3319',
      gender: 'Female',
      dateOfBirth: '2004-11-03',
      department: 'Civil',
      yearOfStudy: '3rd Year',
      address: '215 Cedar Street, Berkeley, CA 94704',
      status: 'Inactive',
      registeredAt: '2026-11-28T14:10:00.000Z',
      updatedAt: '2026-11-28T14:10:00.000Z',
    },
    {
      id: 'seed-6',
      studentId: `STU-${year}-0006`,
      fullName: 'Devon Brooks',
      email: 'devon.brooks@studenthub.edu',
      phone: '+1 (650) 912-6674',
      gender: 'Non-binary',
      dateOfBirth: '2005-07-29',
      department: 'EEE',
      yearOfStudy: '2nd Year',
      address: '734 Laurel Way, Redwood City, CA 94061',
      status: 'Active',
      registeredAt: '2026-11-28T18:55:00.000Z',
      updatedAt: '2026-11-28T18:55:00.000Z',
    },
  ];
}
