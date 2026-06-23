import styles from './Ciencia.module.css';

export default function Ciencia() {
  return (
    <section className={styles.section} id="ciencia">
      <div className={styles.intro}>
        <p className="section-eyebrow centered">La ciencia detrás</p>
        <h2 className="section-title centered">
          No es una clase de inglés.<br />Es neuroeducación aplicada.
        </h2>
        <p className="section-sub centered" style={{ marginTop: 16 }}>
          Eurokids Online no inventó un "método nuevo". Tomó lo que la
          neurociencia ya sabe sobre cómo aprende el cerebro infantil y lo
          convirtió en cada minuto de clase.
        </p>
      </div>

      <blockquote className={styles.quote}>
        <p>"Solo se puede aprender aquello que se ama."</p>
        <cite>— Dr. Francisco Mora, neurocientífico. Universidad Complutense de Madrid</cite>
      </blockquote>

      <div className={styles.body}>
        <p>
          Esto no es poesía. Es biología. La información que entra al cerebro{' '}
          <strong>primero pasa por el sistema límbico</strong> — el centro
          emocional — antes de poder ser procesada por la corteza cerebral donde
          ocurre el razonamiento.
        </p>
        <p>
          Esto significa que si un niño{' '}
          <strong>no está emocionalmente conectado con lo que aprende</strong>,
          el cerebro lo descarta antes de procesarlo. No importa cuántas veces
          lo repita. No entra.
        </p>
        <p>
          Por eso en Eurokids Online cada clase está diseñada para activar
          primero la emoción, la curiosidad y la seguridad.{' '}
          <strong>Primero el cerebro. Luego el inglés.</strong>
        </p>
      </div>
    </section>
  );
}
