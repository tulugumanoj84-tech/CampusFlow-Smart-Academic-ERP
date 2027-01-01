
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Lock,
  Phone,
  ArrowRight
} from 'lucide-react';

import authService from '../services/authService';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const navigate = useNavigate();
  const { notify } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'STUDENT'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field, value) => {
    setForm(current => ({
      ...current,
      [field]: value
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      notify('Password must contain at least 8 characters.', 'error');
      return;
    }

    if (form.password !== form.confirmPassword) {
      notify('Passwords do not match.', 'error');
      return;
    }

    setLoading(true);

    try {
      await authService.register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        password: form.password,
        role: form.role
      });

      notify(
        'Registration successful. Please sign in.',
        'success'
      );

      navigate('/login', { replace: true });
    } catch (error) {
      notify(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Registration failed. Please try again.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-art">
        <div className="login-brand">
          <div className="brand-logo">
            <GraduationCap />
          </div>
          <b>CampusFlow</b>
        </div>

        <div className="art-copy">
          <span className="eyebrow">JOIN THE CAMPUS</span>
          <h1>
            Your academic journey.
            <br />
            <em>One connected platform.</em>
          </h1>
          <p>
            Create your university account and access
            your academic workspace.
          </p>
        </div>

        <div className="art-foot">
          SMART ACADEMIC ERP · 2026
        </div>
      </section>

      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <div className="mobile-brand">
            <div className="brand-logo">
              <GraduationCap />
            </div>
            CampusFlow
          </div>

          <span className="eyebrow">NEW ACCOUNT</span>

          <h2>Create your account</h2>

          <p className="muted">
            Enter your details to register with your university.
          </p>

          <label className="field-label">
            Full name
            <div className="password-wrap">
              <input
                type="text"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                placeholder="Enter your full name"
                required
                maxLength={100}
                autoComplete="name"
              />
              <UserRound size={17} />
            </div>
          </label>

          <label className="field-label">
            University email
            <div className="password-wrap">
              <input
                type="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                placeholder="name@university.edu"
                required
                maxLength={150}
                autoComplete="email"
              />
              <Mail size={17} />
            </div>
          </label>

          <label className="field-label">
            Phone number
            <div className="password-wrap">
              <input
                type="tel"
                value={form.phone}
                onChange={e => update('phone', e.target.value)}
                placeholder="Enter phone number"
                maxLength={20}
                autoComplete="tel"
              />
              <Phone size={17} />
            </div>
          </label>

          <label className="field-label">
            Register as
            <select
              value={form.role}
              onChange={e => update('role', e.target.value)}
            >
              <option value="STUDENT">Student</option>
              <option value="FACULTY">Faculty</option>
            </select>
          </label>

          <label className="field-label">
            Password
            <div className="password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => update('password', e.target.value)}
                placeholder="Create a password"
                required
                minLength={8}
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          <label className="field-label">
            Confirm password
            <div className="password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={e => update('confirmPassword', e.target.value)}
                placeholder="Confirm your password"
                required
                autoComplete="new-password"
              />
              <Lock size={17} />
            </div>
          </label>

          <button
            className="primary-btn login-submit"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Creating account...' : 'Create account'}
            <ArrowRight size={17} />
          </button>

          <p className="login-legal">
            By registering, you agree to the university's
            acceptable use policy.
          </p>

          <p className="muted" style={{ textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
