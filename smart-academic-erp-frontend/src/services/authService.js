
import api from './api';

function normalizeUser(user) {
  if (!user) {
    throw new Error('Invalid user information received from server.');
  }

  return {
    ...user,
    role: String(user.role || '').replace('ROLE_', '').toUpperCase()
  };
}

export default {
  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },

  async login({ email, password }) {
    if (!email || !password) {
      throw new Error('Enter your university email and password.');
    }

    const { data } = await api.post('/auth/login', {
      email: email.trim().toLowerCase(),
      password
    });

    if (!data.token || !data.user) {
      throw new Error('Invalid login response from server.');
    }

    return {
      user: normalizeUser(data.user),
      token: data.token
    };
  },

  async getCurrentUser() {
    const { data } = await api.get('/profile');
    return normalizeUser(data);
  },

  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', {
      email: email.trim().toLowerCase()
    });

    return data;
  }
};
