import styles from './Comparativa.module.css';

const rows = [
  {
    feature: 'Método de enseñanza',
    traditional: 'Memorización de reglas y vocabulario',
    eurokids: 'Neuroeducación aplicada',
  },
  {
    feature: 'Tamaño de grupo',
    traditional: '20–35 alumnos',
    eurokids: 'Máx. 10 alumnos',
  },
  {
    feature: 'Clases en vivo',
    traditional: 'Videos o clases grabadas',
    eurokids: '✓ 100% en vivo siempre',
    eurokidsGood: true,
    traditionalBad: true,
  },
  {
    feature: 'Ambiente emocional',
    traditional: 'Error = sanción o vergüenza',
    eurokids: '✓ Error = oportunidad de aprendizaje',
    eurokidsGood: true,
  },
  {
    feature: 'Funciones ejecutivas',
    traditional: 'No se trabajan',
    eurokids: '✓ Entrenadas en cada clase',
    eurokidsGood: true,
    traditionalBad: true,
  },
  {
    feature: 'Atención biológica respetada',
    traditional: 'Clases largas y pasivas',
    eurokids: '✓ Micro-bloques con transiciones activas',
    eurokidsGood: true,
    traditionalBad: true,
  },
  {
    feature: 'Maestros especializados',
    traditional: 'Docentes generales',
    eurokids: '✓ Formadores Cognitivos certificados',
    eurokidsGood: true,
  },
  {
    feature: 'Seguimiento para padres',
    traditional: 'Calificación numérica cada bimestre',
    eurokids: '✓ Reporte descriptivo del progreso real',
    eurokidsGood: true,
    traditionalBad: true,
  },
  {
    feature: 'Idioma desde preescolar',
    traditional: 'Generalmente desde los 8 años',
    eurokids: '✓ Desde los 5 años',
    eurokidsGood: true,
    traditionalBad: true,
  },
];

export default function Comparativa() {
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>Por qué Eurokids Online</p>
      <h2 className={styles.title}>No todas las clases de inglés son iguales</h2>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thFeature}>Característica</th>
              <th className={styles.thTrad}>Clase tradicional / app</th>
              <th className={styles.thEuro}>Eurokids Online</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.feature}>
                <td className={styles.tdFeature}>{r.feature}</td>
                <td className={r.traditionalBad ? styles.tdTradBad : styles.tdTrad}>
                  {r.traditional}
                </td>
                <td className={r.eurokidsGood ? styles.tdEuroGood : styles.tdEuro}>
                  {r.eurokids}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
