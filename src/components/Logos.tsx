import styles from './Logos.module.css';

const logos = [
  { icon: '🧠', name: 'NeuroKids',          sub: 'Modelo pedagógico' },
  { icon: '📖', name: 'Richmond',           sub: 'Material educativo oficial' },
  { icon: '🎓', name: 'Pearson Benchmark',  sub: 'Evaluación externa' },
  { icon: '🌍', name: 'Marco Común Europeo', sub: 'MCER · Referencia internacional' },
];

export default function Logos() {
  return (
    <section className={styles.section}>
      <p className={styles.title}>Respaldo académico y metodológico</p>
      <div className={styles.row}>
        {logos.map((l) => (
          <div key={l.name} className={styles.item}>
            <span className={styles.icon}>{l.icon}</span>
            <span className={styles.name}>{l.name}</span>
            <span className={styles.sub}>{l.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
