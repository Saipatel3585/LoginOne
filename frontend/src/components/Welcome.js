import { useNavigate } from 'react-router-dom';
import styles from './Welcome.module.css';

function Welcome() {
  const navigate   = useNavigate();
  const username   = localStorage.getItem('loggedInUser') || 'User';
  const initial    = username[0].toUpperCase();
  const hour       = new Date().getHours();
  const greeting   = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/');
  };

  return (
    <div className={styles.scene}>
      <div className={styles.card}>
        <div className={styles.avatar}>{initial}</div>

        <h1 className={styles.title}>
          {greeting},<br />
          <em>{username}</em>.
        </h1>

        <p className={styles.sub}>
          You've successfully authenticated.<br />
          Your session is active and secure.
        </p>

        <div className={styles.badges}>
          <span className={styles.badge}>
            <span className={styles.dot} />
            Authenticated
          </span>
          <span className={styles.badge}>
            <span className={styles.dot} />
            Session Active
          </span>
        </div>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default Welcome;