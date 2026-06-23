import styles from './Niveles.module.css';

const niveles = [
  {
    stripe: 'linear-gradient(90deg, var(--yellow), var(--orange))',
    icon: '🌱',
    title: 'Preescolar',
    edadColor: 'var(--orange)',
    edad: '5 a 6 años',
    checkColor: 'var(--orange)',
    items: [
      'Inmersión sensorial y lúdica total',
      'Canciones, juegos y movimiento como herramientas de aprendizaje',
      'Enfoque en pronunciación natural y confianza oral',
      'Grupos ultra reducidos para máxima atención individual',
      'Sin presión académica — solo experiencia positiva con el idioma',
    ],
  },
  {
    stripe: 'linear-gradient(90deg, var(--purple), var(--blue))',
    icon: '📚',
    title: 'Primaria',
    edadColor: 'var(--purple)',
    edad: '7 a 10 años',
    checkColor: 'var(--purple)',
    items: [
      'Ventana óptima de neuroplasticidad lingüística',
      'Desarrollo de comunicación oral y escrita estructurada',
      'Entrenamiento de funciones ejecutivas a través del inglés',
      'Libro físico + plataforma digital en cada sesión',
      'Preparación hacia certificaciones internacionales',
    ],
  },
  {
    stripe: 'linear-gradient(90deg, var(--pink), var(--purple))',
    icon: '🚀',
    title: 'Secundaria',
    edadColor: 'var(--pink)',
    edad: '11 a 13 años',
    checkColor: 'var(--pink)',
    items: [
      'Fluencia comunicativa con pensamiento crítico en inglés',
      'Debates, proyectos orales y producción espontánea',
      'Autonomía digital y autorregulación académica',
      'Preparación certificaciones: Pearson, Cambridge YL',
      'Inglés como herramienta de acceso al mundo real',
    ],
  },
];

export default function Niveles() {
  return (
    <section className={styles.section} id="niveles">
      <div className={styles.intro}>
        <p className="section-eyebrow centered">Programa académico</p>
        <h2 className="section-title centered">
          Diseñado para cada etapa del cerebro de tu hijo
        </h2>
        <p className="section-sub centered" style={{ marginTop: 14 }}>
          El cerebro de un niño de 5 años aprende diferente al de uno de 12.
          Nuestro programa lo respeta.
        </p>
      </div>

      <div className={styles.grid}>
        {niveles.map((n) => (
          <div key={n.title} className={styles.card}>
            <div className={styles.stripe} style={{ background: n.stripe }} />
            <div className={styles.icon}>{n.icon}</div>
            <h3>{n.title}</h3>
            <p className={styles.edad} style={{ color: n.edadColor }}>
              {n.edad}
            </p>
            <ul>
              {n.items.map((item) => (
                <li key={item}>
                  <span className={styles.check} style={{ color: n.checkColor }}>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
