
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
    getRecords,
    getDashboard
} from '../services/dataService';

import {
    ArrowUpRight,
    CalendarDays,
    Clock3,
    FileText,
    Wallet,
    Users,
    GraduationCap,
    BookOpen,
    ClipboardCheck,
    Plus,
    ArrowRight,
    Download
} from 'lucide-react';

import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { user } = useAuth();
    const role = user?.role;

    const [records, setRecords] = useState([]);
    const [dashboard, setDashboard] = useState(null);
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!role) return;

        let active = true;

        const loadDashboard = async () => {
            setLoading(true);
            setError('');

            const recentModule =
                role === 'STUDENT'
                    ? 'assignments'
                    : role === 'FACULTY'
                        ? 'my-classes'
                        : 'students';

            const scheduleModule =
                role === 'STUDENT'
                    ? 'examinations'
                    : role === 'FACULTY'
                        ? 'timetable'
                        : 'announcements';

            try {
                const results = await Promise.allSettled([
                    getDashboard(role),
                    getRecords(role, recentModule),
                    getRecords(role, scheduleModule)
                ]);

                if (!active) return;

                const [dashboardResult, recordsResult, scheduleResult] =
                    results;

                if (dashboardResult.status === 'fulfilled') {
                    setDashboard(dashboardResult.value);
                } else {
                    setDashboard(null);
                }

                if (recordsResult.status === 'fulfilled') {
                    setRecords(
                        Array.isArray(recordsResult.value)
                            ? recordsResult.value
                            : []
                    );
                } else {
                    setRecords([]);
                }

                if (scheduleResult.status === 'fulfilled') {
                    setSchedule(
                        Array.isArray(scheduleResult.value)
                            ? scheduleResult.value
                            : []
                    );
                } else {
                    setSchedule([]);
                }

                if (results.every(r => r.status === 'rejected')) {
                    setError(
                        'Unable to retrieve dashboard information from the server.'
                    );
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.message ||
                        'Unable to load dashboard information.'
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadDashboard();

        return () => {
            active = false;
        };
    }, [role]);

    const greet =
        role === 'ADMIN'
            ? 'Here is your institution at a glance.'
            : role === 'FACULTY'
                ? 'Here is what is happening with your classes today.'
                : 'Here is your academic snapshot for this semester.';

    const quickLinks =
        role === 'STUDENT'
            ? [
                ['Attendance', 'attendance', ClipboardCheck],
                ['Assignments', 'assignments', FileText],
                ['Fee details', 'fees', Wallet],
                ['Timetable', 'timetable', CalendarDays]
            ]
            : role === 'FACULTY'
                ? [
                    ['My classes', 'my-classes', BookOpen],
                    ['Mark attendance', 'class-attendance', ClipboardCheck],
                    ['Assignments', 'assignments', FileText],
                    ['Student records', 'student-records', Users]
                ]
                : [
                    ['Students', 'students', GraduationCap],
                    ['Faculty', 'faculty', Users],
                    ['Courses', 'courses', BookOpen],
                    ['Reports', 'reports', ArrowUpRight]
                ];

    const title =
        role === 'STUDENT'
            ? 'My assignments'
            : role === 'FACULTY'
                ? 'Assigned classes'
                : 'Recently added students';

    const scheduleTitle =
        role === 'STUDENT'
            ? 'Examination schedule'
            : role === 'FACULTY'
                ? 'Class timetable'
                : 'Campus announcements';

    const dateField = item =>
        item.dueDate || item.date || item.fromDate || '';

    const formatDate = value => {
        if (!value) return 'Date not available';

        const parsed = new Date(value);

        if (Number.isNaN(parsed.getTime())) return value;

        return parsed.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <>
            <div className="welcome-row">
                <div>
                    <span className="eyebrow">
                        {new Date().toLocaleDateString('en-IN', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        })}
                    </span>

                    <h1>
                        Welcome, {user?.name?.split(' ')[0] || 'User'}
                        <span className="wave"> ✦</span>
                    </h1>

                    <p>{greet}</p>
                </div>

                <div className="welcome-actions">
                    <button
                        className="outline-btn"
                        onClick={() => window.print()}
                    >
                        <Download size={16} />
                        Export view
                    </button>

                    {role === 'ADMIN' && (
                        <Link
                            className="primary-btn"
                            to="/admin/students"
                        >
                            <Plus size={16} />
                            Add student
                        </Link>
                    )}
                </div>
            </div>

            {error && (
                <div className="empty-note">
                    {error}
                </div>
            )}

            <div className="stat-grid">
                <article className="stat-card">
                    <div className="stat-icon tone-0">
                        <GraduationCap size={19} />
                    </div>

                    <div className="stat-top">
                        <span>Dashboard summary records</span>
                        <span className="trend">
                            <ArrowUpRight size={13} />
                            Backend
                        </span>
                    </div>

                    <strong>
                        {loading
                            ? '...'
                            : dashboard?.records ?? 'N/A'}
                    </strong>

                    <small>
                        {dashboard?.message ||
                            'Information retrieved from the server'}
                    </small>
                </article>
            </div>

            <div className="dashboard-grid">
                <section className="panel chart-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Database connection overview</h3>
                            <p>Live information from your ERP backend</p>
                        </div>

                        <span className="soft-pill">
                            {loading ? 'Loading' : 'Server data'}
                        </span>
                    </div>

                    <div className="chart-area">
                        {loading ? (
                            <div className="empty-note">
                                Loading dashboard information...
                            </div>
                        ) : dashboard ? (
                            <div className="empty-note">
                                {dashboard.message}
                                <br />
                                Role: {dashboard.role}
                                <br />
                                Records: {dashboard.records}
                            </div>
                        ) : (
                            <div className="empty-note">
                                Dashboard information is currently unavailable.
                            </div>
                        )}
                    </div>
                </section>

                <section className="panel schedule-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>{scheduleTitle}</h3>
                            <p>Information retrieved from the database</p>
                        </div>

                        <CalendarDays size={19} />
                    </div>

                    {loading ? (
                        <div className="empty-note">
                            Loading records...
                        </div>
                    ) : schedule.length > 0 ? (
                        schedule.slice(0, 5).map((item, index) => (
                            <div
                                className="schedule-item"
                                key={item.id || index}
                            >
                                <div className="schedule-date">
                                    {formatDate(dateField(item))}
                                </div>

                                <div>
                                    <b>
                                        {item.title ||
                                            item.name ||
                                            item.subject ||
                                            item.day ||
                                            'ERP record'}
                                    </b>

                                    <small>
                                        {item.time ||
                                            item.venue ||
                                            item.room ||
                                            item.description ||
                                            item.status ||
                                            'Academic information'}
                                    </small>
                                </div>

                                <Clock3 size={15} />
                            </div>
                        ))
                    ) : (
                        <div className="empty-note">
                            No schedule records available.
                        </div>
                    )}
                </section>
            </div>

            <div className="bottom-grid">
                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <h3>{title}</h3>
                            <p>Recent records from your database</p>
                        </div>

                        <Link
                            to={`/${role?.toLowerCase()}/${role === 'STUDENT'
                                ? 'assignments'
                                : role === 'FACULTY'
                                    ? 'my-classes'
                                    : 'students'}`}
                        >
                            View all <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="mini-list">
                        {loading ? (
                            <div className="empty-note">
                                Loading records...
                            </div>
                        ) : records.length > 0 ? (
                            records.slice(0, 4).map((r, i) => (
                                <div
                                    className="mini-row"
                                    key={r.id || i}
                                >
                                    <div className="mini-avatar">
                                        {(r.title ||
                                            r.name ||
                                            r.subject ||
                                            'R')[0]}
                                    </div>

                                    <div>
                                        <b>
                                            {r.title ||
                                                r.name ||
                                                r.subject ||
                                                'Academic record'}
                                        </b>

                                        <small>
                                            {r.subject ||
                                                r.course ||
                                                r.department ||
                                                r.email ||
                                                'University record'}
                                        </small>
                                    </div>

                                    <span className="status-pill">
                                        {r.status || 'Active'}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="empty-note">
                                No recent records available.
                            </div>
                        )}
                    </div>
                </section>

                <section className="panel quick-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Quick access</h3>
                            <p>Jump into common tasks</p>
                        </div>
                    </div>

                    <div className="quick-links">
                        {quickLinks.map(([label, path, Icon]) => (
                            <Link
                                to={`/${role?.toLowerCase()}/${path}`}
                                key={path}
                            >
                                <Icon size={18} />
                                <span>{label}</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}
