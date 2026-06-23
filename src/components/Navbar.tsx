import styles from './Navbar.module.css';

const WA_LINK =
  'https://wa.me/5215551525447?text=Hola,%20quiero%20información%20sobre%20Eurokids%20Online';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        euro<span className={styles.logoPink}>kids</span>{' '}
        <span className={styles.logoOnline}>Online</span>
      </div>
      <a href={WA_LINK} className={styles.cta} target="_blank" rel="noopener noreferrer">
        Quiero más info →
      </a>
    </nav>
  );
}
