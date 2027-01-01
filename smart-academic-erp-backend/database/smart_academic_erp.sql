
-- =====================================================
-- CAMPUSFLOW - SMART ACADEMIC ERP
-- Complete MySQL Database Schema
-- =====================================================

CREATE DATABASE IF NOT EXISTS smart_academic_erp
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE smart_academic_erp;

-- =====================================================
-- 1. USERS
-- Existing users table definition preserved
-- =====================================================

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(40) COLLATE utf8mb4_unicode_ci NOT NULL,
    name VARCHAR(120) COLLATE utf8mb4_unicode_ci NOT NULL,
    email VARCHAR(180) COLLATE utf8mb4_unicode_ci NOT NULL,
    password VARCHAR(255) COLLATE utf8mb4_unicode_ci NOT NULL,
    role VARCHAR(20) COLLATE utf8mb4_unicode_ci NOT NULL,
    department VARCHAR(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    course VARCHAR(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    semester VARCHAR(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    phone VARCHAR(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    designation VARCHAR(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    active TINYINT(1) NOT NULL DEFAULT '1',
    created_at DATETIME(6) DEFAULT NULL,

    PRIMARY KEY (id),

    UNIQUE KEY uk_users_email (email),
    UNIQUE KEY UK6dotkott2kjsp8vw4d0m25fb7 (email),

    CONSTRAINT chk_users_role
        CHECK (role IN ('STUDENT', 'FACULTY', 'ADMIN'))
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;


-- =====================================================
-- 2. DEPARTMENTS
-- =====================================================

CREATE TABLE IF NOT EXISTS departments (
    id VARCHAR(40) PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    code VARCHAR(20) NOT NULL UNIQUE,
    head_faculty_user_id VARCHAR(40),
    status VARCHAR(20) NOT NULL DEFAULT 'Active',

    CONSTRAINT fk_department_head
        FOREIGN KEY (head_faculty_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;


-- =====================================================
-- 3. COURSES
-- =====================================================

CREATE TABLE IF NOT EXISTS courses (
    id VARCHAR(40) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(30) NOT NULL UNIQUE,
    department_id VARCHAR(40) NOT NULL,
    duration VARCHAR(40),
    seat_capacity INT DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',

    CONSTRAINT fk_course_department
        FOREIGN KEY (department_id)
        REFERENCES departments(id)
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- =====================================================
-- 4. SUBJECTS
-- =====================================================

CREATE TABLE IF NOT EXISTS subjects (
    id VARCHAR(40) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(30) NOT NULL UNIQUE,
    course_id VARCHAR(40) NOT NULL,
    semester VARCHAR(30) NOT NULL,
    credits DECIMAL(4,1) DEFAULT 0,
    faculty_user_id VARCHAR(40),

    CONSTRAINT fk_subject_course
        FOREIGN KEY (course_id)
        REFERENCES courses(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_subject_faculty
        FOREIGN KEY (faculty_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;


-- =====================================================
-- 5. ENROLLMENTS
-- =====================================================

CREATE TABLE IF NOT EXISTS enrollments (
    id VARCHAR(40) PRIMARY KEY,
    student_user_id VARCHAR(40) NOT NULL,
    course_id VARCHAR(40) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester VARCHAR(30) NOT NULL,
    enrollment_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',

    CONSTRAINT fk_enrollment_student
        FOREIGN KEY (student_user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_enrollment_course
        FOREIGN KEY (course_id)
        REFERENCES courses(id)
        ON DELETE RESTRICT,

    UNIQUE KEY uk_student_course_year
        (student_user_id, course_id, academic_year)
) ENGINE=InnoDB;


-- =====================================================
-- 6. ATTENDANCE
-- =====================================================

CREATE TABLE IF NOT EXISTS attendance (
    id VARCHAR(40) PRIMARY KEY,
    student_user_id VARCHAR(40) NOT NULL,
    subject_id VARCHAR(40) NOT NULL,
    faculty_user_id VARCHAR(40),
    attendance_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    hours DECIMAL(4,1) DEFAULT 1,
    remarks VARCHAR(255),

    CONSTRAINT fk_attendance_student
        FOREIGN KEY (student_user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_attendance_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_attendance_faculty
        FOREIGN KEY (faculty_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL,

    UNIQUE KEY uk_student_subject_date
        (student_user_id, subject_id, attendance_date)
) ENGINE=InnoDB;


-- =====================================================
-- 7. ASSIGNMENTS
-- =====================================================

CREATE TABLE IF NOT EXISTS assignments (
    id VARCHAR(40) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    subject_id VARCHAR(40) NOT NULL,
    description TEXT,
    due_date DATE NOT NULL,
    faculty_user_id VARCHAR(40) NOT NULL,
    max_marks DECIMAL(6,2) DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_assignment_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_assignment_faculty
        FOREIGN KEY (faculty_user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- =====================================================
-- 8. TIMETABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS timetable (
    id VARCHAR(40) PRIMARY KEY,
    course_id VARCHAR(40) NOT NULL,
    subject_id VARCHAR(40) NOT NULL,
    faculty_user_id VARCHAR(40),
    day_of_week VARCHAR(15) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    room VARCHAR(50),
    section VARCHAR(20),

    CONSTRAINT fk_timetable_course
        FOREIGN KEY (course_id)
        REFERENCES courses(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_timetable_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_timetable_faculty
        FOREIGN KEY (faculty_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;


-- =====================================================
-- 9. EXAMINATIONS
-- =====================================================

CREATE TABLE IF NOT EXISTS examinations (
    id VARCHAR(40) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    subject_id VARCHAR(40) NOT NULL,
    exam_date DATE NOT NULL,
    exam_time TIME NOT NULL,
    venue VARCHAR(100),
    exam_type VARCHAR(30) NOT NULL,
    max_marks DECIMAL(6,2) DEFAULT 100,

    CONSTRAINT fk_exam_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- =====================================================
-- 10. RESULTS
-- =====================================================

CREATE TABLE IF NOT EXISTS results (
    id VARCHAR(40) PRIMARY KEY,
    student_user_id VARCHAR(40) NOT NULL,
    examination_id VARCHAR(40) NOT NULL,
    subject_id VARCHAR(40) NOT NULL,
    semester VARCHAR(30) NOT NULL,
    marks_obtained DECIMAL(6,2) NOT NULL,
    max_marks DECIMAL(6,2) NOT NULL DEFAULT 100,
    grade VARCHAR(5),
    credits DECIMAL(4,1) DEFAULT 0,
    published_at TIMESTAMP NULL,

    CONSTRAINT fk_result_student
        FOREIGN KEY (student_user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_result_exam
        FOREIGN KEY (examination_id)
        REFERENCES examinations(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_result_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE RESTRICT,

    UNIQUE KEY uk_student_exam
        (student_user_id, examination_id)
) ENGINE=InnoDB;


-- =====================================================
-- 11. FEE RECORDS
-- =====================================================

CREATE TABLE IF NOT EXISTS fee_records (
    id VARCHAR(40) PRIMARY KEY,
    student_user_id VARCHAR(40) NOT NULL,
    term VARCHAR(120) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    receipt_number VARCHAR(60) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_fee_student
        FOREIGN KEY (student_user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- =====================================================
-- 12. ANNOUNCEMENTS
-- =====================================================

CREATE TABLE IF NOT EXISTS announcements (
    id VARCHAR(40) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    audience VARCHAR(50) NOT NULL DEFAULT 'All',
    announcement_date DATE NOT NULL,
    priority VARCHAR(20) NOT NULL DEFAULT 'Normal',
    status VARCHAR(20) NOT NULL DEFAULT 'Draft',
    description TEXT,
    created_by_user_id VARCHAR(40),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_announcement_creator
        FOREIGN KEY (created_by_user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;


-- =====================================================
-- END OF DATABASE SCHEMA
-- =====================================================
