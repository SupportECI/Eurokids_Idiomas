'use client';

import { useState } from 'react';
import styles from './Pilares.module.css';

interface Pilar {
  tab: string;
  subColor: string;
  sub: string;
  title: string;
  paragraphs: string[];
  science: string;
  badgeBg: string;
  badgeColor: string;
  badgeText: string;
  visualIcon: string;
  visualTitle: string;
  visualText: string;
}

const pilares: Pilar[] = [
  {
    tab: '🔒 Seguridad emocional',
    subColor: 'var(--purple)',
    sub: 'Pilar 1 · La amígdala',
    title: 'Tu hijo aprende mejor cuando se siente seguro',
    paragraphs: [
      'En el cerebro existe una estructura llamada amígdala que funciona como un interruptor de seguridad. Cuando un niño siente miedo a equivocarse, presión o ansiedad, la amígdala se activa y bloquea el acceso a la memoria y el aprendizaje.',
      'En Eurokids Online, los maestros están entrenados para mantener ese interruptor apagado. Las clases están diseñadas para que el error no sea una amenaza — es parte natural del proceso. Un niño que se siente seguro, aprende hasta 3 veces más rápido.',
    ],
    science:
      '🔬 Base científica: Investigaciones de Stephen Krashen (1982) y neurobiología contemporánea demuestran que los niveles altos de cortisol (estrés) bloquean directamente la adquisición del lenguaje.',
    badgeBg: 'var(--purple-bg)',
    badgeColor: 'var(--purple)',
    badgeText: 'Amígdala · Cortisol · Filtro afectivo',
    visualIcon: '🛡️',
    visualTitle: 'Ambiente de confianza = cerebro abierto al aprendizaje',
    visualText:
      'Cuando un niño siente que puede equivocarse sin consecuencias, su cerebro destina todos sus recursos al aprendizaje en lugar de a la defensa.',
  },
  {
    tab: '⚡ Atención y curiosidad',
    subColor: 'var(--orange)',
    sub: 'Pilar 2 · El sistema dopaminérgico',
    title: 'El cerebro aprende lo que encuentra emocionante',
    paragraphs: [
      'El cerebro tiene un filtro llamado Sistema de Activación Reticular (SARA) que decide qué información merece atención. Si algo es predecible y aburrido, el SARA lo descarta. Si algo es nuevo, retador o genera una pequeña sorpresa, libera dopamina — el neurotransmisor del aprendizaje.',
      'Cada clase en Eurokids Online está diseñada con lo que llamamos "ganchos dopaminérgicos": momentos de reto, juego y novedad que mantienen al cerebro en modo aprendizaje durante toda la sesión, no solo los primeros 10 minutos.',
    ],
    science:
      '🔬 Base científica: Tokuhama-Espinosa (2021) establece que el cerebro prioriza información con carga emocional y novedad. Jensen (2005) define ciclos de atención óptimos de 10 a 20 minutos según la edad del niño.',
    badgeBg: 'var(--yellow-light)',
    badgeColor: '#8a6200',
    badgeText: 'SARA · Dopamina · Novedad',
    visualIcon: '⚡',
    visualTitle: 'Clases diseñadas en micro-bloques de atención',
    visualText:
      'Respetamos los tiempos biológicos del cerebro infantil. Cada 10-15 minutos se introduce una transición o reto nuevo para resetear la atención.',
  },
  {
    tab: '🧠 Funciones ejecutivas',
    subColor: 'var(--blue)',
    sub: 'Pilar 3 · La corteza prefrontal',
    title: 'Tu hijo no solo aprende inglés. Entrena su cerebro.',
    paragraphs: [
      'La corteza prefrontal es la parte más evolucionada del cerebro humano. Ahí viven las funciones ejecutivas: la memoria de trabajo, la atención sostenida, el control de impulsos y la flexibilidad cognitiva. Estas habilidades son el motor del éxito académico y profesional.',
      'Cuando tu hijo aprende inglés con el método de Eurokids Online, no solo adquiere un idioma. Está entrenando su corteza prefrontal. El bilingüismo temprano ha demostrado aumentar la materia gris, mejorar la concentración y desarrollar mayor capacidad para resolver problemas en cualquier área.',
    ],
    science:
      '🔬 Base científica: Dra. Adele Diamond (2013) demuestra que el éxito académico depende directamente del desarrollo de las funciones ejecutivas, y que aprender un segundo idioma es uno de los entrenamientos más efectivos para la corteza prefrontal.',
    badgeBg: 'var(--blue-light)',
    badgeColor: 'var(--blue)',
    badgeText: 'Corteza prefrontal · Funciones ejecutivas',
    visualIcon: '🧠',
    visualTitle: 'Inglés como entrenamiento mental, no solo como idioma',
    visualText:
      'Cada clase fortalece la memoria de trabajo, la atención y la flexibilidad cognitiva — habilidades que tu hijo usará toda la vida.',
  },
  {
    tab: '✨ El poder del error',
    subColor: 'var(--green)',
    sub: 'Pilar 4 · Plasticidad cerebral',
    title: 'Equivocarse es la señal de que el cerebro está aprendiendo',
    paragraphs: [
      'El cerebro es una máquina de predicción. Cuando comete un error, se activa la Corteza Cingulada Anterior — una señal de alerta que dice "ajusta tu modelo". Ese momento de error, en un ambiente seguro, es exactamente cuando se forman las conexiones sinápticas más fuertes.',
      'En Eurokids Online el error nunca se sanciona. Se gestiona. Los maestros están entrenados para convertir cada equivocación en una oportunidad de aprendizaje. Tu hijo aprende a ver el error como una chispa de crecimiento, no como un fracaso.',
    ],
    science:
      '🔬 Base científica: Dehaene (2020) identifica la retroalimentación del error como uno de los cuatro pilares universales del aprendizaje. Rizzolatti (2004) explica cómo las neuronas espejo permiten adquirir el idioma de forma natural mediante la interacción social.',
    badgeBg: 'var(--green-light)',
    badgeColor: 'var(--green)',
    badgeText: 'Neuroplasticidad · Corteza Cingulada',
    visualIcon: '✨',
    visualTitle: 'El error como evidencia de crecimiento cerebral',
    visualText:
      'Cuando un niño se equivoca en un ambiente de confianza, el cerebro reconfigura sus conexiones. Así es como se aprende de verdad.',
  },
];

export default function Pilares() {
  const [active, setActive] = useState(0);
  const p = pilares[active];

  return (
    <section className={styles.section} id="metodologia">
      <div className={styles.intro}>
        <p className="section-eyebrow centered">Los 4 pilares</p>
        <h2 className="section-title centered">
          Así funciona el cerebro de tu hijo en cada clase
        </h2>
        <p className="section-sub centered" style={{ marginTop: 14 }}>
          Cada pilar responde a un mecanismo real del cerebro infantil. Haz clic
          en cada uno para descubrirlo.
        </p>
      </div>

      <div className={styles.tabs}>
        {pilares.map((pi, i) => (
          <button
            key={pi.tab}
            className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
            onClick={() => setActive(i)}
          >
            {pi.tab}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.text}>
          <span className={styles.sub} style={{ color: p.subColor }}>
            {p.sub}
          </span>
          <h3 className={styles.contentTitle}>{p.title}</h3>
          {p.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className={styles.scienceNote}>{p.science}</div>
        </div>

        <div className={styles.visual}>
          <div className={styles.bigIcon}>{p.visualIcon}</div>
          <span
            className={styles.badge}
            style={{ background: p.badgeBg, color: p.badgeColor }}
          >
            {p.badgeText}
          </span>
          <h4>{p.visualTitle}</h4>
          <p>{p.visualText}</p>
        </div>
      </div>
    </section>
  );
}
