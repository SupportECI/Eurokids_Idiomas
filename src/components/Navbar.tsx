import styles from './Navbar.module.css';
import logo from '../public/Logo - Kids.webp';

const WA_LINK =
  'https://wa.me/5215551525447?text=Hola,%20quiero%20información%20sobre%20Eurokids%20Online';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <img src={logo.src} alt="Eurokids Logo" 
        width={90} height={60} />
      </div>
      <a href={WA_LINK} className={styles.cta} target="_blank" rel="noopener noreferrer">
        Quiero más info →
      </a>
    </nav>
  );
}
