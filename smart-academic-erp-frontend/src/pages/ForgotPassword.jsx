
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ArrowLeft,
  Mail,
  LoaderCircle
} from 'lucide-react';

import authService from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError('');
    setLoading(true);

    try {
      await authService.forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to submit your request.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="simple-auth">
      <form className="simple-card" onSubmit={submit}>
        <div className="brand-logo">
          <GraduationCap />
        </div>

        <span className="eyebrow">ACCOUNT RECOVERY</span>

        <h2>Reset your password</h2>

        <p className="muted">
          Enter your university email. We will guide you
          through the reset process.
        </p>

        {sent ? (
          <div className="success-box">
            <Mail />
            If the account exists, password reset instructions
            will be sent.
          </div>
        ) : (
          <>
            <label className="field-label">
              University email

              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@university.edu"
                disabled={loading}
              />
            </label>

            {error && (
              <p className="error-text">{error}</p>
            )}

            <button
              className="primary-btn full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={16} />
                  Sending...
                </>
              ) : (
                'Send reset instructions'
              )}
            </button>
          </>
        )}

        <Link className="back-link" to="/login">
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      </form>
    </div>
  );
}
