import styles from './Problema.module.css';

const cards = [
  {
    icon: '😰',
    title: 'El estrés bloquea el aprendizaje',
    text: 'Cuando un niño tiene miedo a equivocarse o siente presión en clase, su cerebro libera cortisol. Y el cortisol literalmente bloquea la adquisición del lenguaje. La amígdala activa una respuesta de "peligro" que impide que la información llegue donde debe llegar.',
  },
  {
    icon: '📝',
    title: 'Memorizar reglas no es aprender un idioma',
    text: 'El método tradicional enseña gramática y vocabulario en listas. El problema: el cerebro humano no aprende idiomas así. Ningún niño aprendió a hablar español memorizando reglas del pretérito pluscuamperfecto.',
  },
  {
    icon: '😴',
    title: 'El cerebro ignora lo aburrido',
    text: 'El Sistema de Activación Reticular del cerebro filtra todo lo que no percibe como novedoso o emocionalmente relevante. Si la clase es predecible y aburrida, el cerebro simplemente… desconecta.',
  },
  {
    icon: '🔄',
    title: 'Sin repetición significativa, no hay retención',
    text: '2 clases a la semana de 50 minutos en un salón de 30 alumnos. Cada niño habla inglés menos de 3 minutos por clase. No es suficiente exposición para que el cerebro construya conexiones duraderas.',
  },
];

export default function Problema() {
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>El problema real</p>
      <h2 className={styles.title}>
        ¿Por qué tu hijo no aprende inglés<br />en la escuela?
      </h2>
      <p className={styles.sub}>
        No es falta de esfuerzo. No es falta de inteligencia. La respuesta está
        en la neurociencia.
      </p>

      <div className={styles.grid}>
        {cards.map((c) => (
          <div key={c.title} className={styles.card}>
            <div className={styles.cardIcon}>{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.reveal}>
        <p>
          La ciencia es clara:{' '}
          <strong>
            el cerebro infantil es la máquina de aprendizaje de idiomas más
            poderosa del mundo.
          </strong>{' '}
          El problema nunca fue tu hijo. Fue el método. Y Eurokids Online fue
          diseñado desde la neuroeducación para cambiar eso.
        </p>
      </div>
    </section>
  );
}
