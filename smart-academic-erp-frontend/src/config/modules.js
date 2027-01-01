
import {
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  BookMarked,
  ClipboardCheck,
  FileText,
  CalendarDays,
  CalendarClock,
  BarChart3,
  Wallet,
  Library,
  Megaphone,
  BriefcaseBusiness,
  Settings,
  UserRound
} from 'lucide-react';

/*
|--------------------------------------------------------------------------
| MODULE CONFIGURATION
|--------------------------------------------------------------------------
| Defines the fields, columns, labels and icons used by ModulePage.jsx.
| All records are loaded from the Spring Boot backend.
*/

const common = {

  students: {
    title: 'Student Management',
    singular: 'Student',
    description: 'Manage university student records and information.',
    icon: GraduationCap,
    columns: ['id', 'name', 'email', 'department', 'course', 'semester', 'status'],
    fields: [
      { name: 'id', label: 'Student ID', required: false },
      { name: 'name', label: 'Full Name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', required: true },
      { name: 'department', label: 'Department', required: true },
      { name: 'course', label: 'Course', required: true },
      { name: 'semester', label: 'Semester', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  },

  faculty: {
    title: 'Faculty Management',
    singular: 'Faculty Member',
    description: 'Manage faculty profiles and academic responsibilities.',
    icon: Users,
    columns: ['id', 'name', 'email', 'department', 'designation', 'phone', 'status'],
    fields: [
      { name: 'id', label: 'Faculty ID', required: false },
      { name: 'name', label: 'Full Name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', required: true },
      { name: 'department', label: 'Department', required: true },
      { name: 'designation', label: 'Designation', required: true },
      { name: 'phone', label: 'Phone Number', type: 'tel' },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  },

  departments: {
    title: 'Department Management',
    singular: 'Department',
    description: 'Manage university departments.',
    icon: Building2,
    columns: ['id', 'name', 'hod', 'facultyCount', 'status'],
    fields: [
      { name: 'id', label: 'Department ID', required: false },
      { name: 'name', label: 'Department Name', required: true },
      { name: 'hod', label: 'Head of Department', required: true },
      { name: 'facultyCount', label: 'Faculty Count', type: 'number' },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  },

  courses: {
    title: 'Course Management',
    singular: 'Course',
    description: 'Manage academic courses and programs.',
    icon: BookOpen,
    columns: ['id', 'name', 'department', 'duration', 'seats', 'status'],
    fields: [
      { name: 'id', label: 'Course ID', required: false },
      { name: 'name', label: 'Course Name', required: true },
      { name: 'department', label: 'Department', required: true },
      { name: 'duration', label: 'Duration', required: true },
      { name: 'seats', label: 'Available Seats', type: 'number' },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  },

  subjects: {
    title: 'Subject Management',
    singular: 'Subject',
    description: 'Manage subjects and course assignments.',
    icon: BookMarked,
    columns: ['id', 'name', 'code', 'course', 'credits', 'semester'],
    fields: [
      { name: 'id', label: 'Subject ID', required: false },
      { name: 'name', label: 'Subject Name', required: true },
      { name: 'code', label: 'Subject Code', required: true },
      { name: 'course', label: 'Course', required: true },
      { name: 'credits', label: 'Credits', type: 'number' },
      { name: 'semester', label: 'Semester', required: true }
    ]
  },

  attendance: {
    title: 'Attendance Management',
    singular: 'Attendance Record',
    description: 'View and manage student attendance.',
    icon: ClipboardCheck,
    columns: ['id', 'studentName', 'subject', 'date', 'status'],
    fields: [
      { name: 'id', label: 'Record ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'status', label: 'Attendance Status', type: 'select', options: ['Present', 'Absent', 'Late'], required: true }
    ]
  },

  'class-attendance': {
    title: 'Class Attendance',
    singular: 'Class Attendance Record',
    description: 'Record and manage classroom attendance.',
    icon: ClipboardCheck,
    columns: ['id', 'studentName', 'subject', 'date', 'status'],
    fields: [
      { name: 'id', label: 'Record ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Late'], required: true }
    ]
  },

  assignments: {
    title: 'Assignments',
    singular: 'Assignment',
    description: 'Manage assignments, deadlines and submissions.',
    icon: FileText,
    columns: ['id', 'title', 'subject', 'dueDate', 'status', 'marks'],
    fields: [
      { name: 'id', label: 'Assignment ID', required: false },
      { name: 'title', label: 'Assignment Title', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Submitted', 'Evaluated'], required: true },
      { name: 'marks', label: 'Marks' }
    ]
  },

  timetable: {
    title: 'Timetable',
    singular: 'Timetable Entry',
    description: 'Manage class schedules and academic sessions.',
    icon: CalendarDays,
    columns: ['id', 'subject', 'faculty', 'day', 'startTime', 'endTime', 'room'],
    fields: [
      { name: 'id', label: 'Schedule ID', required: false },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'faculty', label: 'Faculty Name', required: true },
      { name: 'day', label: 'Day', type: 'select', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
      { name: 'startTime', label: 'Start Time', type: 'time', required: true },
      { name: 'endTime', label: 'End Time', type: 'time', required: true },
      { name: 'room', label: 'Classroom', required: true }
    ]
  },

  examinations: {
    title: 'Examinations',
    singular: 'Examination',
    description: 'Manage examination schedules.',
    icon: CalendarClock,
    columns: ['id', 'subject', 'date', 'startTime', 'room', 'status'],
    fields: [
      { name: 'id', label: 'Examination ID', required: false },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'date', label: 'Examination Date', type: 'date', required: true },
      { name: 'startTime', label: 'Start Time', type: 'time', required: true },
      { name: 'room', label: 'Examination Hall', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'Completed', 'Cancelled'], required: true }
    ]
  },

  results: {
    title: 'Academic Results',
    singular: 'Result',
    description: 'Manage examination results and academic performance.',
    icon: BarChart3,
    columns: ['id', 'studentName', 'subject', 'marks', 'grade', 'semester'],
    fields: [
      { name: 'id', label: 'Result ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'marks', label: 'Marks', type: 'number', required: true },
      { name: 'grade', label: 'Grade', required: true },
      { name: 'semester', label: 'Semester', required: true }
    ]
  },

  fees: {
    title: 'Fee Management',
    singular: 'Fee Record',
    description: 'View and manage student fee information.',
    icon: Wallet,
    columns: ['id', 'studentName', 'feeType', 'amount', 'dueDate', 'status'],
    fields: [
      { name: 'id', label: 'Fee ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'feeType', label: 'Fee Type', required: true },
      { name: 'amount', label: 'Amount', type: 'number', required: true },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Paid', 'Overdue'], required: true }
    ]
  },

  library: {
    title: 'Library Management',
    singular: 'Library Item',
    description: 'Manage library books and borrowing records.',
    icon: Library,
    columns: ['id', 'title', 'author', 'category', 'availability'],
    fields: [
      { name: 'id', label: 'Book ID', required: false },
      { name: 'title', label: 'Book Title', required: true },
      { name: 'author', label: 'Author', required: true },
      { name: 'category', label: 'Category', required: true },
      { name: 'availability', label: 'Availability', type: 'select', options: ['Available', 'Issued'], required: true }
    ]
  },

  'study-materials': {
    title: 'Study Materials',
    singular: 'Study Material',
    description: 'Access academic notes and learning resources.',
    icon: BookMarked,
    columns: ['id', 'title', 'subject', 'type', 'uploadedBy'],
    fields: [
      { name: 'id', label: 'Material ID', required: false },
      { name: 'title', label: 'Title', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'type', label: 'Material Type', required: true },
      { name: 'uploadedBy', label: 'Uploaded By' }
    ]
  },

  announcements: {
    title: 'Announcements',
    singular: 'Announcement',
    description: 'View important university announcements.',
    icon: Megaphone,
    columns: ['id', 'title', 'message', 'date', 'priority'],
    fields: [
      { name: 'id', label: 'Announcement ID', required: false },
      { name: 'title', label: 'Title', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'priority', label: 'Priority', type: 'select', options: ['Normal', 'Important', 'Urgent'], required: true }
    ]
  },

  'my-classes': {
    title: 'My Classes',
    singular: 'Class',
    description: 'View assigned classes and teaching schedules.',
    icon: BriefcaseBusiness,
    columns: ['id', 'subject', 'course', 'semester', 'students', 'room'],
    fields: [
      { name: 'id', label: 'Class ID', required: false },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'course', label: 'Course', required: true },
      { name: 'semester', label: 'Semester', required: true },
      { name: 'students', label: 'Student Count', type: 'number' },
      { name: 'room', label: 'Classroom', required: true }
    ]
  },

  'student-records': {
    title: 'Student Records',
    singular: 'Student Record',
    description: 'Review student academic records.',
    icon: Users,
    columns: ['id', 'studentName', 'email', 'course', 'semester', 'status'],
    fields: [
      { name: 'id', label: 'Student ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'course', label: 'Course', required: true },
      { name: 'semester', label: 'Semester', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  },

  'marks-entry': {
    title: 'Marks Entry',
    singular: 'Marks Record',
    description: 'Enter and manage student examination marks.',
    icon: BarChart3,
    columns: ['id', 'studentName', 'subject', 'marks', 'grade', 'semester'],
    fields: [
      { name: 'id', label: 'Record ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'marks', label: 'Marks', type: 'number', required: true },
      { name: 'grade', label: 'Grade', required: true },
      { name: 'semester', label: 'Semester', required: true }
    ]
  },

  'leave-requests': {
    title: 'Leave Requests',
    singular: 'Leave Request',
    description: 'Manage and review leave applications.',
    icon: CalendarClock,
    columns: ['id', 'studentName', 'reason', 'fromDate', 'toDate', 'status'],
    fields: [
      { name: 'id', label: 'Request ID', required: false },
      { name: 'studentName', label: 'Applicant Name', required: true },
      { name: 'reason', label: 'Reason', type: 'textarea', required: true },
      { name: 'fromDate', label: 'From Date', type: 'date', required: true },
      { name: 'toDate', label: 'To Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], required: true }
    ]
  },

  'study-requests': {
    title: 'Study Requests',
    singular: 'Study Request',
    description: 'Review academic and study-related requests.',
    icon: FileText,
    columns: ['id', 'studentName', 'subject', 'request', 'date', 'status'],
    fields: [
      { name: 'id', label: 'Request ID', required: false },
      { name: 'studentName', label: 'Student Name', required: true },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'request', label: 'Request Details', type: 'textarea', required: true },
      { name: 'date', label: 'Request Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], required: true }
    ]
  },

  reports: {
    title: 'Reports & Analytics',
    singular: 'Report',
    description: 'View institutional reports and analytics.',
    icon: BarChart3,
    columns: ['id', 'title', 'category', 'generatedBy', 'date', 'status'],
    fields: [
      { name: 'id', label: 'Report ID', required: false },
      { name: 'title', label: 'Report Title', required: true },
      { name: 'category', label: 'Category', required: true },
      { name: 'generatedBy', label: 'Generated By' },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Ready', 'Processing'], required: true }
    ]
  },

  settings: {
    title: 'System Settings',
    singular: 'Setting',
    description: 'Manage university ERP configuration settings.',
    icon: Settings,
    columns: ['id', 'name', 'value', 'description'],
    fields: [
      { name: 'id', label: 'Setting ID', required: false },
      { name: 'name', label: 'Setting Name', required: true },
      { name: 'value', label: 'Setting Value', required: true },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  }
};

/*
|--------------------------------------------------------------------------
| ROLE-BASED MODULE ACCESS
|--------------------------------------------------------------------------
*/

export const moduleAccess = {
  STUDENT: [
    'attendance',
    'timetable',
    'assignments',
    'examinations',
    'results',
    'fees',
    'library',
    'study-materials',
    'announcements'
  ],

  FACULTY: [
    'my-classes',
    'student-records',
    'class-attendance',
    'assignments',
    'marks-entry',
    'timetable',
    'announcements',
    'leave-requests',
    'study-requests'
  ],

  ADMIN: [
    'students',
    'faculty',
    'departments',
    'courses',
    'subjects',
    'attendance',
    'class-attendance',
    'assignments',
    'timetable',
    'examinations',
    'results',
    'fees',
    'library',
    'study-materials',
    'announcements',
    'leave-requests',
    'reports',
    'settings'
  ]
};

/*
|--------------------------------------------------------------------------
| MODULE CONFIGURATION EXPORT
|--------------------------------------------------------------------------
*/

export const moduleConfig = common;

/*
|--------------------------------------------------------------------------
| NAVIGATION LABELS
|--------------------------------------------------------------------------
*/

export const navLabels = {
  dashboard: 'Dashboard',
  profile: 'My Profile',

  students: 'Students',
  faculty: 'Faculty',
  departments: 'Departments',
  courses: 'Courses',
  subjects: 'Subjects',

  attendance: 'Attendance',
  'class-attendance': 'Class Attendance',

  assignments: 'Assignments',
  timetable: 'Timetable',
  examinations: 'Examinations',
  results: 'Results',
  fees: 'Fees',

  library: 'Library',
  'study-materials': 'Study Materials',
  announcements: 'Announcements',

  'my-classes': 'My Classes',
  'student-records': 'Student Records',
  'marks-entry': 'Marks Entry',

  'leave-requests': 'Leave Requests',
  'study-requests': 'Study Requests',

  reports: 'Reports & Analytics',
  settings: 'Settings'
};
