
import { useEffect, useState } from 'react';
import {
  UserRound,
  Mail,
  Building2,
  ShieldCheck,
  Save,
  Phone,
  LoaderCircle
} from 'lucide-react';

import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Profile() {
  const { user } = useAuth();
  const { notify } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
    course: user?.course || '',
    semester: user?.semester || '',
    role: user?.role || ''
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      department: user?.department || '',
      course: user?.course || '',
      semester: user?.semester || '',
      role: user?.role || ''
    });
  }, [user]);

  const update = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const loadProfile = async () => {
    setLoading(true);

    try {
      const response = await api.get('/profile');
      const profile = response.data;

      setForm((previous) => ({
        ...previous,
        ...profile
      }));
    } catch (error) {
      notify(
        error.response?.data?.message ||
        'Unable to load your profile.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const submit = async (event) => {
    event.preventDefault();

    if (saving) return;

    setSaving(true);

    try {
      // Only send fields supported by the verified profile API.
      const response = await api.put('/profile', {
        name: form.name.trim(),
        phone: form.phone.trim()
      });

      const updatedUser = {
        ...user,
        ...response.data
      };

      localStorage.setItem(
        'erp_user',
        JSON.stringify(updatedUser)
      );

      // AuthContext will listen for this event and synchronize its state.
      window.dispatchEvent(
        new CustomEvent('erp:profile-updated', {
          detail: updatedUser
        })
      );

      notify('Profile updated successfully.', 'success');
    } catch (error) {
      notify(
        error.response?.data?.message ||
        error.message ||
        'Unable to update your profile.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="page-title-row">
        <div>
          <div className="module-kicker">
            <UserRound size={16} />
            ACCOUNT
          </div>

          <h1>My Profile</h1>

          <p>
            Manage your personal and university account information.
          </p>
        </div>
      </div>

      <div className="profile-layout">
        <section className="panel profile-summary">
          <div className="profile-avatar">
            {form.name?.[0]?.toUpperCase() || 'U'}
          </div>

          <h2>{form.name || 'University User'}</h2>

          <p>
            {form.role === 'ADMIN'
              ? 'Administrator'
              : form.role === 'FACULTY'
                ? 'Faculty'
                : 'Student'}
          </p>

          <span className="status-pill active">
            {form.role}
          </span>

          <div className="profile-meta">
            <span>
              <Mail size={15} />
              {form.email}
            </span>

            <span>
              <Building2 size={15} />
              {form.department || 'University'}
            </span>

            <span>
              <ShieldCheck size={15} />
              Authenticated university account
            </span>
          </div>
        </section>

        <form
          className="panel profile-form"
          onSubmit={submit}
        >
          <div className="panel-heading">
            <div>
              <h3>Personal information</h3>
              <p>Update your profile details.</p>
            </div>
          </div>

          {loading ? (
            <div className="empty-table">
              <LoaderCircle size={24} />
              <b>Loading profile...</b>
            </div>
          ) : (
            <>
              <div className="form-grid">
                <label className="field-label">
                  Full name
                  <input
                    value={form.name}
                    onChange={(event) =>
                      update('name', event.target.value)
                    }
                    required
                  />
                </label>

                <label className="field-label">
                  Email address
                  <input
                    type="email"
                    value={form.email}
                    disabled
                  />
                </label>

                <label className="field-label">
                  Phone number
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      update('phone', event.target.value)
                    }
                  />
                </label>

                <label className="field-label">
                  Department
                  <input value={form.department} disabled />
                </label>

                <label className="field-label">
                  Course / designation
                  <input
                    value={form.course}
                    disabled
                  />
                </label>

                <label className="field-label">
                  Current semester
                  <input
                    value={form.semester}
                    disabled
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderCircle size={16} />
                  ) : (
                    <Save size={16} />
                  )}

                  {saving ? 'Saving...' : 'Save profile'}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </>
  );
}
