
import { Routes, Route, Navigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

import WorkspaceLayout from './components/WorkspaceLayout';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <Navigate
      to={user ? `/${user.role.toLowerCase()}/dashboard` : '/login'}
      replace
    />
  );
}

function LoginRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (user) {
    return (
      <Navigate
        to={`/${user.role.toLowerCase()}/dashboard`}
        replace
      />
    );
  }

  return <Login />;
}

function RegisterRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (user) {
    return (
      <Navigate
        to={`/${user.role.toLowerCase()}/dashboard`}
        replace
      />
    );
  }

  return <Register />;
}

function RoleRoutes({ role }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return (
      <Navigate
        to={`/${user.role.toLowerCase()}/dashboard`}
        replace
      />
    );
  }

  return (
    <Routes>
      <Route element={<WorkspaceLayout role={role} />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path=":module" element={<ModulePage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/register" element={<RegisterRoute />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/student/*" element={<RoleRoutes role="STUDENT" />} />
      <Route path="/faculty/*" element={<RoleRoutes role="FACULTY" />} />
      <Route path="/admin/*" element={<RoleRoutes role="ADMIN" />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
