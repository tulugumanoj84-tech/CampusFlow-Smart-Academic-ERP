
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import {
    GraduationCap,
    Eye,
    EyeOff,
    ShieldCheck,
    BookOpen,
    Users,
    ArrowRight
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('STUDENT');
    const [show, setShow] = useState(false);

    const { login, loading } = useAuth();
    const nav = useNavigate();
    const { notify } = useToast();

    const submit = async (e) => {
        e.preventDefault();

        try {
            const user = await login({
                email: email.trim(),
                password
            });

            // Prevent access to a different role's portal
            if (user.role !== role) {
                notify(
                    `Your account does not have ${role.toLowerCase()} access.`,
                    'error'
                );

                return;
            }

            nav(`/${user.role.toLowerCase()}/dashboard`);
        } catch (err) {
            notify(
                err.response?.data?.message ||
                err.message ||
                'Login failed. Please check your credentials.',
                'error'
            );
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

                    <span className="eyebrow">
                        THE CONNECTED CAMPUS
                    </span>

                    <h1>
                        One platform.<br />
                        <em>Every possibility.</em>
                    </h1>

                    <p>
                        A smarter way to manage learning, teaching
                        and university operations.
                    </p>

                    <div className="art-points">
                        <span>
                            <ShieldCheck />
                            Secure role-based access
                        </span>

                        <span>
                            <BookOpen />
                            Connected academic workflows
                        </span>

                        <span>
                            <Users />
                            One campus community
                        </span>
                    </div>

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

                    <span className="eyebrow">
                        WELCOME BACK
                    </span>

                    <h2>Sign in to your portal</h2>

                    <p className="muted">
                        Use your university credentials to continue.
                    </p>

                    <label className="field-label">
                        Access portal

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="STUDENT">
                                Student portal
                            </option>

                            <option value="FACULTY">
                                Faculty portal
                            </option>

                            <option value="ADMIN">
                                Administrator portal
                            </option>
                        </select>
                    </label>

                    <label className="field-label">
                        University email

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="name@university.edu"
                            autoComplete="username"
                        />
                    </label>

                    <label className="field-label">
                        Password

                        <div className="password-wrap">

                            <input
                                type={show ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Enter password"
                                autoComplete="current-password"
                            />

                            <button
                                type="button"
                                onClick={() => setShow(!show)}
                                aria-label={show ? 'Hide password' : 'Show password'}
                            >
                                {show
                                    ? <EyeOff size={17} />
                                    : <Eye size={17} />
                                }
                            </button>

                        </div>
                    </label>

                    <div className="login-meta">

                        <label className="check-label">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <Link to="/forgot-password">
                            Forgot password?
                        </Link>

                    </div>

                    <button
                        className="primary-btn login-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                        <ArrowRight size={17} />
                    </button>

<p className="muted" style={{ textAlign: 'center' }}>
  Don't have an account?{' '}
  <Link to="/register">Create an account</Link>
</p>


                    <p className="login-legal">
                        By continuing, you agree to the university's
                        acceptable use policy.
                    </p>

                </form>

            </section>

        </div>
    );
}
