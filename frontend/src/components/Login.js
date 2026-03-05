import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import styles from './Login.module.css';

// ── Icons ──────────────────────────────────────────────────────────────────
const UserIcon = () => (
  <svg className={styles.fieldIcon} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const LockIcon = () => (
  <svg className={styles.fieldIcon} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const EyeIcon = ({ visible }) => visible ? (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
) : (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5z"/>
  </svg>
);

// ── Component ──────────────────────────────────────────────────────────────
function Login() {
  const navigate = useNavigate();

  // Pre-fill username if "Remember me" was used previously
  const [username, setUsername] = useState(
    () => localStorage.getItem('rememberedUser') || ''
  );
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(
    () => !!localStorage.getItem('rememberedUser')
  );
  const [showPassword, setShowPassword] = useState(false);
  const [error,  setError]  = useState('');
  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState(0); // re-trigger shake animation

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!username.trim()) {
      setError('Please enter your username.');
      setErrorKey(k => k + 1);
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      setErrorKey(k => k + 1);
      return;
    }

    setLoading(true);
    const result = await loginUser(username.trim(), password);
    setLoading(false);

    if (result.ok) {
      // Persist username if "Remember me" is checked
      if (remember) {
        localStorage.setItem('rememberedUser', username.trim());
      } else {
        localStorage.removeItem('rememberedUser');
      }
      localStorage.setItem('loggedInUser', username.trim());
      navigate('/welcome');
    } else {
      setError(result.error);
      setErrorKey(k => k + 1);
    }
  }, [username, password, remember, navigate]);

  return (
    <div className={styles.scene}>
      <div className={styles.card}>

        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandIcon}><ShieldIcon /></div>
          <span className={styles.brandName}>Authority</span>
        </div>

        <h1 className={styles.heading}>Welcome back.</h1>
        <p className={styles.subheading}>Sign in to your account to continue</p>

        {/* Error Banner */}
        {error && (
          <div className={styles.errorBanner} key={errorKey}>
            <AlertIcon />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Username field */}
          <div className={styles.field}>
            <label htmlFor="username">Username</label>
            <div className={styles.inputWrap}>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={e => { setUsername(e.target.value); setError(''); }}
                className={error && !password ? styles.inputError : ''}
                autoComplete="username"
                autoFocus
              />
              <UserIcon />
            </div>
          </div>

          {/* Password field */}
          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <div className={styles.inputWrap}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                className={`${styles.inputWithToggle}${error ? ' ' + styles.inputError : ''}`}
                autoComplete="current-password"
              />
              <LockIcon />
              <button
                type="button"
                className={styles.eyeToggle}
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className={styles.rememberRow}>
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
            />
            <label htmlFor="remember">Remember my username</label>
          </div>

          {/* Submit */}
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            <span className={styles.btnInner}>
              {loading && <span className={styles.spinner} />}
              {loading ? 'Signing in…' : 'Sign In'}
            </span>
          </button>
        </form>

        <div className={styles.divider}>demo credentials</div>
        <p className={styles.hint}>
          Username: <strong>admin</strong> &nbsp;·&nbsp; Password: <strong>admin</strong>
        </p>
      </div>
    </div>
  );
}

export default Login;