import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">MonitorTemp</Link>
      </div>
      <ul className={styles.navLinks}>
        <li>
          <Link href="/dashboard" className={router.pathname === '/dashboard' ? styles.active : ''}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/history" className={router.pathname === '/history' ? styles.active : ''}>
            Histórico
          </Link>
        </li>
        <li>
          <Link href="/alerts" className={router.pathname === '/alerts' ? styles.active : ''}>
            Alertas
          </Link>
        </li>
        <li>
          <Link href="/settings" className={router.pathname === '/settings' ? styles.active : ''}>
            Configurações
          </Link>
        </li>
      </ul>
    </nav>
  );
}