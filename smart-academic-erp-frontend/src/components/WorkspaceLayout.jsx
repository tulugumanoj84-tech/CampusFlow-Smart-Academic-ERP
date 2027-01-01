
import { useState } from 'react';
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
  Navigate
} from 'react-router-dom';

import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Building2,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  FileText,
  Wallet,
  Library,
  Megaphone,
  BarChart3,
  Settings,
  UserRound,
  CalendarClock,
  BookMarked,
  BriefcaseBusiness,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  ChevronDown,
  Search
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { moduleAccess, navLabels } from '../config/modules';

const icons = {
  dashboard: LayoutDashboard,
  students: GraduationCap,
  faculty: Users,
  departments: Building2,
  courses: BookOpen,
  subjects: BookMarked,
  attendance: ClipboardCheck,
  'class-attendance': ClipboardCheck,
  assignments: FileText,
  timetable: CalendarDays,
  examinations: CalendarClock,
  results: BarChart3,
  fees: Wallet,
  library: Library,
  'study-materials': BookMarked,
  announcements: Megaphone,
  'my-classes': BriefcaseBusiness,
  'student-records': Users,
  'marks-entry': BarChart3,
  'leave-requests': CalendarClock,
  'study-requests': FileText,
  reports: BarChart3,
  settings: Settings,
  profile: UserRound
};

export default function WorkspaceLayout({ role }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notify } = useToast();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const nav = useNavigate();
  const loc = useLocation();

  // Authentication and role protection
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return (
      <Navigate
        to={`/${String(user.role).toLowerCase()}/dashboard`}
        replace
      />
    );
  }

  const items = [
    'dashboard',
    'profile',
    ...(moduleAccess[role] || [])
  ];

  const title =
    role === 'ADMIN'
      ? 'Administration'
      : role === 'FACULTY'
        ? 'Faculty workspace'
        : 'Student workspace';

  // Search and navigate to an available module
  const handleSearch = (event) => {
    if (event.key !== 'Enter') return;

    const query = search.trim().toLowerCase();

    if (!query) {
      notify('Enter a module name to search.', 'info');
      return;
    }

    const matchedItem = items.find((item) => {
      const label = navLabels[item] || item;
      return (
        item.toLowerCase().includes(query) ||
        label.toLowerCase().includes(query)
      );
    });

    if (matchedItem) {
      const destination =
        matchedItem === 'dashboard'
          ? `/${role.toLowerCase()}/dashboard`
          : `/${role.toLowerCase()}/${matchedItem}`;

      nav(destination);
      setSearch('');
      setOpen(false);
    } else {
      notify('No matching module found.', 'info');
    }
  };

  const handleLogout = () => {
    logout();
    nav('/login', { replace: true });
  };

  const currentPage = loc.pathname.split('/').pop();
  const currentLabel = navLabels[currentPage] || 'Overview';

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">
            <GraduationCap size={23} />
          </div>

          <div>
            <b>CampusFlow</b>
            <small>SMART ACADEMIC ERP</small>
          </div>

          <button
            className="mobile-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X />
          </button>
        </div>

        <div className="workspace-label">{title}</div>

        <nav className="side-nav">
          {items.map((item) => {
            const Icon = icons[item] || FileText;

            return (
              <NavLink
                key={item}
                to={
                  item === 'dashboard'
                    ? `/${role.toLowerCase()}/dashboard`
                    : `/${role.toLowerCase()}/${item}`
                }
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  'nav-link ' + (isActive ? 'active' : '')
                }
              >
                <Icon size={18} />

                <span>{navLabels[item] || item}</span>

                {item === 'assignments' && role === 'STUDENT' && (
                  <i className="nav-dot" />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <b>Need assistance?</b>
            <span>Contact the university IT desk.</span>
            <a href="mailto:support@university.edu">
              Get support ↗
            </a>
          </div>

          <button
            className="nav-link logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>

          <div className="crumb">
            <span>Workspace</span>
            <b>/</b>
            <strong>{currentLabel}</strong>
          </div>

          <div className="top-actions">
            <div className="top-search">
              <Search size={16} />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={handleSearch}
                placeholder="Search modules..."
                aria-label="Search modules"
              />
            </div>

            <button
              className="icon-btn"
              onClick={toggleTheme}
              title="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>

            <button
              className="icon-btn notification-btn"
              onClick={() =>
                notify('You are all caught up.', 'info')
              }
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>

            <div className="user-menu">
              <div className="avatar">
                {user.name?.[0] || 'U'}
              </div>

              <div>
                <b>{user.name || 'User'}</b>
                <small>
                  {role === 'ADMIN'
                    ? 'Administrator'
                    : role === 'FACULTY'
                      ? 'Faculty'
                      : 'Student'}
                </small>
              </div>

              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>

        <footer className="footer">
          © 2026 CampusFlow University
          <span>Smart Academic ERP</span>
        </footer>
      </div>

      {open && (
        <button
          className="sidebar-scrim"
          onClick={() => setOpen(false)}
          aria-label="Close navigation"
        />
      )}
    </div>
  );
}
