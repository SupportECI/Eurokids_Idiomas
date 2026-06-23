import styles from './Inversion.module.css';

const WA_LINK =
  'https://wa.me/5215551525447?text=Hola,%20quiero%20información%20sobre%20Eurokids%20Online';

const includes = [
  'Clases en vivo todos los días hábiles',
  'Grupos de máximo 10 alumnos',
  'Formadores Cognitivos certificados en neuroeducación',
  'Plataforma digital de práctica incluida',
  'Reporte descriptivo de progreso por unidad',
  'Programa para preescolar, primaria y secundaria',
];

export default function Inversion() {
  return (
    <section className={styles.section} id="precio">
      <div className={styles.inner}>
        <p className="section-eyebrow centered">Inversión</p>
        <h2 className="section-title centered">
          Una inversión en el cerebro de tu hijo
        </h2>
        <p className="section-sub centered" style={{ marginTop: 14 }}>
          No es solo una clase de inglés. Es neuroeducación, formadores
          cognitivos certificados y un método respaldado por la ciencia.
        </p>

        <div className={styles.priceCard}>
          <div className={styles.priceBadge}>Colegiatura mensual</div>
          <div className={styles.amount}>$1,599</div>
          <p className={styles.period}>MXN por mes · Sin contratos · Sin matrícula</p>

          <ul className={styles.includes}>
            {includes.map((item) => (
              <li key={item}>
                <span className={styles.check}>✓</span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href={WA_LINK}
            className="btn-primary"
            style={{ display: 'block', textAlign: 'center' }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Preguntar por horarios disponibles →
          </a>
        </div>

        <p className={styles.note}>
          Los horarios son por la tarde entre semana. Escríbenos para conocer la
          disponibilidad para el nivel de tu hijo.
        </p>
      </div>
    </section>
  );
}
