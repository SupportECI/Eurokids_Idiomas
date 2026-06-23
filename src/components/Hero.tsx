import Image from 'next/image';
import styles from './Hero.module.css';
import hero from '../public/hero.png';

const WA_LINK =
  'https://wa.me/5215551525447?text=Hola,%20quiero%20información%20sobre%20Eurokids%20Online';

const stats = [
  { num: '5–13',    label: 'años de edad' },
  { num: 'Máx. 10', label: 'alumnos por grupo' },
  { num: '100%',    label: 'en vivo, no grabado' },
  { num: '3',       label: 'niveles educativos' },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Clases en vivo · Grupos de máx. 10 alumnos
        </div>

        <h1 className={styles.title}>
          ¡El inglés online<br />
          que <span className={styles.accentPurple}>sí</span>{' '}
          <span className={styles.accentPink}>funciona!</span>
        </h1>

        <p className={styles.sub}>
          Tu hijo lleva años de inglés en la escuela…{' '}
          <strong>y todavía no puede decir una oración completa.</strong> No es
          su culpa. Es el método. Nosotros lo cambiamos todo.
        </p>

        <div className={styles.actions}>
          <a href={WA_LINK} className="btn-primary" target="_blank" rel="noopener noreferrer">
            Quiero saber más →
          </a>
          <a href="#metodologia" className="btn-secondary">
            Ver cómo funciona
          </a>
        </div>

        <div className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.imageWrap}>
        <Image
          src={hero}
          alt="Niño aprendiendo inglés en Eurokids Online"
          width={500}
          height={420}
          priority
          style={{ width: '100%', height: 'auto', borderRadius: 24, objectFit: 'cover' }}
        />
      </div>
    </section>
  );
}
