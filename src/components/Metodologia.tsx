import styles from './Metodologia.module.css';

const steps = [
  {
    num: 1,
    color: 'var(--purple)',
    time: '00:00 – 00:05 min',
    labelColor: 'var(--purple)',
    label: 'The Spark · Activación',
    title: 'El cerebro despierta',
    text: 'La clase no empieza con "abran su libro en la página 24." Empieza con un reto visual o auditivo que obliga al cerebro a buscar en su memoria lo que aprendió la clase anterior. Sin libros, sin notas. Solo el cerebro trabajando.',
  },
  {
    num: 2,
    color: 'var(--blue)',
    time: '00:05 – 00:20 min',
    labelColor: 'var(--blue)',
    label: 'Chunking · Input dosificado',
    title: 'La información entra en bloques pequeños',
    text: 'El maestro presenta el nuevo contenido en fragmentos mínimos de significado. En el minuto 12 — justo cuando la curva de atención empieza a bajar — se hace una transición: de la pantalla al libro físico. El cambio de soporte resetea la atención y ancla el aprendizaje de forma kinestésica.',
  },
  {
    num: 3,
    color: 'var(--pink)',
    time: '00:20 – 00:35 min',
    labelColor: 'var(--pink)',
    label: 'The Struggle · Práctica esforzada',
    title: 'Tu hijo produce. El maestro guía.',
    text: 'Los alumnos practican. Cuando se equivocan o se bloquean, el maestro no da la respuesta — guía al alumno para que llegue solo. Esto es lo que en neurociencia se llama "dificultad deseable": el esfuerzo extra que hace que el aprendizaje sea duradero.',
  },
  {
    num: 4,
    color: 'var(--green)',
    time: '00:35 – 00:40 min',
    labelColor: 'var(--green)',
    label: 'The Anchor · Consolidación',
    title: 'El cerebro fija lo aprendido',
    text: 'La clase cierra con un micro-reto en plataforma digital que el alumno resuelve de forma exitosa. El feedback inmediato libera dopamina — la señal de logro que fija la información en la memoria a largo plazo mientras tu hijo descansa.',
  },
];

export default function Metodologia() {
  return (
    <section className={styles.section} id="clase">
      <div className={styles.intro}>
        <p className="section-eyebrow centered">Protocolo ANE</p>
        <h2 className="section-title centered">
          ¿Qué pasa en una clase de Eurokids Online?
        </h2>
        <p className="section-sub centered" style={{ marginTop: 14 }}>
          Cada sesión de 40 minutos sigue un protocolo diseñado para maximizar
          la absorción del cerebro en cada fase.
        </p>
      </div>

      <div className={styles.steps}>
        {steps.map((s) => (
          <div key={s.num} className={styles.step}>
            <div
              className={styles.stepNum}
              style={{ background: s.color }}
            >
              {s.num}
            </div>
            <div className={styles.stepBody}>
              <span className={styles.timeBadge}>{s.time}</span>
              <span className={styles.stepLabel} style={{ color: s.labelColor }}>
                {s.label}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
