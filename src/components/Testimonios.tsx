import styles from './Testimonios.module.css';

const testimonios = [
  {
    label: 'Testimonio · Familia 1',
    name: 'Mamá de alumno de Primaria',
    quote: '"En 3 meses habló más inglés que en 2 años de escuela"',
  },
  {
    label: 'Testimonio · Familia 2',
    name: 'Papá de alumna de Preescolar',
    quote: '"Lo que más me sorprendió es que ella pedía ir a clase"',
  },
  {
    label: 'Testimonio · Familia 3',
    name: 'Mamá de alumno de Secundaria',
    quote: '"Ya no le tiene miedo al inglés — al contrario, lo busca"',
  },
];

export default function Testimonios() {
  return (
    <section className={styles.section} id="testimonios">
      <div className={styles.intro}>
        <p className="section-eyebrow centered">Lo dicen los papás</p>
        <h2 className="section-title centered">Resultados reales, familias reales</h2>
        <p className="section-sub centered" style={{ marginTop: 14 }}>
          Mira cómo cambió el inglés de sus hijos — y lo que más sorprende a los papás.
        </p>
      </div>

      <div className={styles.grid}>
        {testimonios.map((t) => (
          <div key={t.name} className={styles.card}>
            <div className={styles.thumb}>
              <div className={styles.placeholder}>
                <span style={{ fontSize: 40 }}>▶️</span>
                <p>Testimonio en video</p>
              </div>
              <div className={styles.overlay} />
              <span className={styles.thumbLabel}>{t.label}</span>
            </div>
            <div className={styles.body}>
              <p className={styles.name}>{t.name}</p>
              <p className={styles.desc}>{t.quote}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
