import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

/**
 * POST /login
 * @param {string} username
 * @param {string} password
 * @returns {{ ok: boolean, user?: object, error?: string }}
 */
export async function loginUser(username, password) {
  try {
    const res = await API.post('/login', { username, password });
    return { ok: true, user: res.data.user };
  } catch (err) {
    const message =
      err.response?.data?.message ||
      (err.code === 'ECONNABORTED' ? 'Request timed out. Try again.' : 'Network error. Is the server running?');
    return { ok: false, error: message };
  }
}