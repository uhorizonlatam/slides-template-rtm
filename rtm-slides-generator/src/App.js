// src/App.js

import React, { useState } from 'react';
import './index.css';

// Importa todos los componentes que hemos creado hasta ahora
import TitleSlide from './components/TitleSlide.jsx';
import SectionWithImageSlide from './components/SectionWithImageSlide.jsx';
import ConclusionSlide from './components/ConclusionSlide.jsx';
import KeyMetricsSlide from './components/KeyMetricsSlide.jsx';
import ThreeStepProcessSlide from './components/ThreeStepProcessSlide.jsx';
import ComparisonSlide from './components/ComparisonSlide.jsx';
import ImpactAndRecommendationsSlide from './components/ImpactAndRecommendationsSlide.jsx';
import QuoteSlide from './components/QuoteSlide.jsx'; 
import AgendaSlide from './components/AgendaSlide.jsx';
import ProblemSolutionBenefitSlide from './components/ProblemSolutionBenefitSlide.jsx';
import TimelineSlide from './components/TimelineSlide.jsx';
import TeamSlide from './components/TeamSlide.jsx'; 
import QASlide from './components/QASlide.jsx';
import ChartAnalysisSlide from './components/ChartAnalysisSlide.jsx';
import AIConceptsSlide from './components/AIConceptsSlide.jsx';
import ProjectScopeSlide from './components/ProjectScopeSlide.jsx';
import KnowledgeLevelsSlide from './components/KnowledgeLevelsSlide.jsx'; 
import PhasesSlide from './components/PhasesSlide.jsx'; 
import WorkshopStructureSlide from './components/WorkshopStructureSlide.jsx';
import UseCasesSlide from './components/UseCasesSlide.jsx';
import TrainingSessionsSlide from './components/TrainingSessionsSlide.jsx';

// Este es el array de datos completo, sin omisiones.
const presentationData = [
  {
    type: 'title',
    props: {
      title: "Propuesta de Transformación con IA",
      subtitle: "Una visión estratégica para el futuro de la empresa",
      date: "6 de Agosto, 2025",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/Logo-blanco.png",
      imgSrc: "https://img.freepik.com/fotos-gratis/conceito-de-homens-de-negocios-de-aperto-de-mao_53876-31214.jpg",
      tagline: "Transformando Empresas<br>Para Transformar Países"
    }
  },
  {
    type: 'section-with-image',
    props: {
      title: "Análisis de la Situación Actual",
      paragraph: "Este es el cuadro de texto principal donde puedes desarrollar el contenido de la sección.",
      listItems: ["Primer punto clave de la sección.", "Segundo punto con información relevante.", "Tercer punto para detallar otro aspecto."],
      imgSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2940&auto=format=fit&crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Análisis y Estrategia.",
      slideNumber: "2"
    }
  },
  {
    type: 'conclusion',
    props: {
      title: "Conclusión y Puntos Clave",
      keyPointsTitle: "Resumen de Puntos Clave",
      keyPoints: [
        { bold: "Punto Clave 1:", text: "Breve descripción del primer punto principal." },
        { bold: "Punto Clave 2:", text: "Síntesis de la segunda idea importante." },
        { bold: "Punto Clave 3:", text: "Resumen del tercer concepto fundamental." }
      ],
      discussionTitle: "Comentarios y Preguntas",
      discussionText: "Este espacio está destinado para las preguntas de la audiencia, comentarios adicionales o los siguientes pasos a seguir.",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Resumen y Cierre.",
      slideNumber: "3"
    }
  },
  {
    type: 'key-metrics',
    props: {
      title: "Datos Clave y Métricas",
      subtitle: "Aquí presentamos las métricas más importantes que reflejan nuestro progreso y los resultados obtenidos.",
      metrics: [
        { value: "120%", label: "Crecimiento Anual" },
        { value: "$1.5M", label: "Ingresos Trimestrales" },
        { value: "95%", label: "Satisfacción del Cliente" },
        { value: "15+", label: "Proyectos Completados" }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Datos Clave.",
      slideNumber: "4"
    }
  },
  {
    type: 'three-step-process',
    props: {
      title: "Nuestro Proceso en 3 Pasos",
      subtitle: "Descubre cómo transformamos ideas en resultados a través de un enfoque claro y estructurado.",
      steps: [
        { number: 1, title: "Planificación Estratégica", description: "Definimos objetivos claros y diseñamos la hoja de ruta para el éxito." },
        { number: 2, title: "Ejecución y Desarrollo", description: "Implementamos las soluciones con agilidad y eficiencia, manteniendo la calidad." },
        { number: 3, title: "Optimización y Crecimiento", description: "Analizamos resultados, optimizamos procesos y buscamos nuevas oportunidades." }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Proceso.",
      slideNumber: "5"
    }
  },
  {
    type: 'comparison',
    props: {
      title: "Comparación: Enfoque A vs. Enfoque B",
      subtitle: "Analizamos dos perspectivas diferentes para ayudarte a tomar la mejor decisión.",
      columnA: {
        title: "Enfoque A",
        points: ["Característica principal del Enfoque A.", "Ventaja clave de esta opción.", "Consideración importante para el Enfoque A.", "Beneficio adicional."]
      },
      columnB: {
        title: "Enfoque B",
        points: ["Característica principal del Enfoque B.", "Ventaja clave de esta alternativa.", "Consideración importante para el Enfoque B.", "Beneficio adicional."]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Comparación.",
      slideNumber: "6"
    }
  },
  {
    type: 'impact-recommendations',
    props: {
      title: "Impacto y Recomendaciones Clave",
      findings: {
        title: "Hallazgos Clave",
        points: ["Identificamos una oportunidad significativa en el mercado emergente.", "La eficiencia operativa puede mejorarse en un 15% con nuevas herramientas.", "La satisfacción del cliente ha aumentado un 10% tras la última campaña."]
      },
      recommendations: {
        title: "Nuestras Recomendaciones",
        points: ["Invertir en investigación y desarrollo para nuevas soluciones.", "Implementar un programa de capacitación continua para el personal.", "Fortalecer la presencia digital a través de nuevas estrategias de marketing."]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Impacto y Recomendaciones.",
      slideNumber: "7"
    }
  },
  {
    type: 'quote', // El nuevo tipo
    props: {
      quote: "El éxito no es definitivo, el fracaso no es fatal: es el coraje de continuar lo que cuenta.",
      author: "Winston Churchill",
      authorTitle: "Ex Primer Ministro del Reino Unido",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/Logo-blanco.png", // Usamos el logo blanco para contraste
      footerText: "Diapositiva de Cita.",
      slideNumber: "8"
    }
  },
  {
    type: 'agenda', // El nuevo tipo
    props: {
      title: "Agenda de la Presentación",
      agendaItems: [
        { topic: "Introducción", description: "Breve resumen de los objetivos." },
        { topic: "Análisis de Datos Clave", description: "Métricas y tendencias importantes." },
        { topic: "Nuestro Proceso", description: "Cómo trabajamos en 3 pasos." },
        { topic: "Comparativas", description: "Enfoques y soluciones." },
        { topic: "Impacto y Recomendaciones", description: "Hallazgos y próximos pasos." },
        { topic: "Sesión de Preguntas", description: "Abierto a sus inquietudes." }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Agenda.",
      slideNumber: "9"
    }
  },
  {
    type: 'problem-solution-benefit', // El nuevo tipo
    props: {
      title: "Problema, Solución y Beneficios",
      problem: {
        title: "Problema",
        text: "Muchos negocios enfrentan desafíos en la gestión de datos y la toma de decisiones estratégicas."
      },
      solution: {
        title: "Solución",
        text: "Nuestra plataforma integral ofrece herramientas avanzadas para el análisis y la visualización de datos."
      },
      benefits: {
        title: "Beneficios",
        points: [
          "Optimización de procesos.",
          "Reducción de costos operativos.",
          "Mejora en la toma de decisiones.",
          "Aumento de la productividad."
        ]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Problema-Solución-Beneficio.",
      slideNumber: "10"
    }
  },
  {
    type: 'timeline', // El nuevo tipo
    props: {
      title: "Nuestra Línea de Tiempo y Hitos",
      subtitle: "Un recorrido por los momentos clave que han marcado nuestro camino y logros.",
      milestones: [
        { year: "2020", title: "Fundación", description: "Inicio de operaciones y establecimiento de la visión." },
        { year: "2022", title: "Expansión Regional", description: "Apertura de nuevas oficinas en mercados clave." },
        { year: "2024", title: "Innovación Tecnológica", description: "Lanzamiento de nuestra plataforma de IA." },
        { year: "2025", title: "Futuro y Visión", description: "Proyecciones y próximos objetivos estratégicos." }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Línea de Tiempo.",
      slideNumber: "11"
    }
  },
  {
    type: 'team', // El nuevo tipo
    props: {
      title: "Conoce a Nuestro Equipo",
      subtitle: "Un grupo de profesionales apasionados y dedicados a alcanzar la excelencia.",
      members: [
        { name: "Juan Pérez", role: "CEO & Fundador", bio: "Líder visionario con más de 20 años de experiencia en la industria.", photoSrc: "https://placehold.co/120x120/cccccc/000000?text=Foto" },
        { name: "María García", role: "Directora de Operaciones", bio: "Experta en optimización de procesos y eficiencia operativa.", photoSrc: "https://placehold.co/120x120/cccccc/000000?text=Foto" },
        { name: "Carlos Sánchez", role: "Jefe de Tecnología", bio: "Innovador tecnológico al frente de nuestras soluciones de vanguardia.", photoSrc: "https://placehold.co/120x120/cccccc/000000?text=Foto" },
        { name: "Ana López", role: "Directora de Marketing", bio: "Estratega de marketing con un enfoque en el crecimiento y la marca.", photoSrc: "https://placehold.co/120x120/cccccc/000000?text=Foto" }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Equipo.",
      slideNumber: "12"
    }
  },
  {
    type: 'qa', // El nuevo tipo
    props: {
      title: "Preguntas y Respuestas",
      mainText: "¡Gracias por su atención! Estamos listos para responder a sus preguntas.",
      secondaryText: "Por favor, levante la mano o utilice el chat para sus consultas.",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/Logo-blanco.png",
      footerText: "Diapositiva de Q&A.",
      slideNumber: "13"
    }
  },
  {
    type: 'chart-analysis', // El nuevo tipo
    props: {
      title: "Análisis de Datos y Gráficos",
      chartSrc: "https://placehold.co/400x300/e0e0e0/000000?text=Gráfico+Aquí",
      analysisTitle: "Conclusiones del Análisis",
      analysisText: "Este gráfico muestra una tendencia clara en el crecimiento de nuestras ventas durante el último trimestre. La implementación de nuevas estrategias de marketing ha tenido un impacto positivo significativo.",
      analysisPoints: [
        "Aumento del 25% en la adquisición de nuevos clientes.",
        "Reducción del 10% en los costos de marketing por conversión.",
        "Mejora en la retención de clientes en un 5%."
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Gráfico y Análisis.",
      slideNumber: "14"
    }
  },
  {
    type: 'ai-concepts', // El nuevo tipo
    props: {
      title: "La Inteligencia Artificial: una evolución en la forma de pensar, decidir y operar",
      column1: {
        title: "Impulsada por nuevas capacidades tecnológicas",
        intro: "La IA ha pasado de ser una promesa a una realidad gracias al desarrollo de:",
        points: [
          { text: "Algoritmos más potentes", iconSrc: "https://placehold.co/20x20/000000/FFFFFF?text=AI" },
          { text: "Crecimiento exponencial de los datos (big data)", iconSrc: "https://placehold.co/20x20/000000/FFFFFF?text=Data" },
          { text: "Aumento en la capacidad de cómputo (GPUs/TPUs)", iconSrc: "https://placehold.co/20x20/000000/FFFFFF?text=GPU" },
          { text: "Nuevas arquitecturas (transformers)", iconSrc: "https://placehold.co/20x20/000000/FFFFFF?text=Arch" },
        ]
      },
      column2: {
        title: "Produce cambios en procesos y modelos de negocio",
        points: [
          "Automatización inteligente: procesos más eficientes y escalables.",
          "Nuevas soluciones personalizadas: servicios más relevantes gracias a la analítica avanzada.",
          "Modelos disruptivos de negocio: asistentes virtuales, recomendaciones, etc."
        ]
      },
      column3: {
        title: "IA Convencional vs IA Generativa",
        points: [
          "IA Convencional: Analiza datos, encuentra patrones, predice resultados.",
          "IA Generativa: Crea nuevos contenidos (texto, imagen, audio, código)."
        ],
        imgSrc: "https://placehold.co/300x200/e0e0e0/000000?text=Balanza+IA"
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Conceptos de IA.",
      slideNumber: "15"
    }
  },
  {
    type: 'project-scope', // El nuevo tipo
    props: {
      title: "Identificar oportunidades estratégicas de IA y desarrollar capacidades iniciales",
      objectives: {
        title: "Objetivos del Proyecto",
        points: [
          { main: "Desarrollar capacidades iniciales para el uso efectivo de IA", subpoints: ["Brindar comprensión clara sobre IA Convencional y Generativa.", "Capacitar a la Alta Dirección y Mandos Medios.", "Fomentar el uso de buenas prácticas y prompts efectivos."] },
          { main: "Identificar oportunidades estratégicas de aplicación de IA", subpoints: ["Explorar casos de uso relevantes para la cadena de valor.", "Mapear oportunidades a partir de la Cadena de Valor.", "Identificar puntos críticos para generar eficiencia."] }
        ]
      },
      scope: {
        title: "Alcance del Proyecto",
        points: [
          { main: "3 horas de capacitación y 6 horas de taller" },
          { main: "2 sesiones de capacitación (3 horas en total):", subpoints: ["IA Convencional - 1.5 horas", "IA Generativa - 1.5 horas"] },
          { main: "4 talleres prácticos de IA Generativa:", subpoints: ["Dos talleres con Alta Dirección.", "Dos talleres con Mandos Medios."] },
          { main: "Entregables:", subpoints: ["Excel con oportunidades de IA.", "Informe de diagnóstico de madurez.", "Material de capacitación."] }
        ]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Objetivos y Alcance.",
      slideNumber: "16"
    }
  },
  {
    type: 'knowledge-levels', // El nuevo tipo
    props: {
      title: "El conocimiento y aplicación en IA Generativa es un proceso y el objetivo es llevar a TDM al Nivel 2",
      subtitle: "Niveles de Conocimiento",
      levels: [
        { number: 1, title: "Introducción a la IA", description: "Comprensión fundamental de la IA, con un enfoque en IA Generativa, sus tipos, actores clave y modelos." },
        { number: 2, title: "IA Generativa para el Trabajo - Esencial", description: "Habilidades prácticas para usar herramientas como ChatGPT y Gemini en entornos profesionales." },
        { number: 3, title: "IA Generativa para Mi Trabajo - Avanzado", description: "Uso de herramientas y técnicas avanzadas para tareas sofisticadas como análisis de datos y desarrollo de MVPs." },
        { number: 4, title: "IA Generativa para Mis Equipos", description: "Automatizar flujos de trabajo utilizando arquitecturas de IA agente e integraciones avanzadas." },
        { number: 5, title: "Aplicaciones de IA Generativa de Valor", description: "Explora herramientas y plataformas avanzadas para aplicaciones a escala empresarial." }
      ],
      footerNote: "Niveles Ideales para Altos Ejecutivos<br>Se usa ChatGPT como Plataforma de Práctica",
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Niveles de Conocimiento.",
      slideNumber: "17"
    }
  },
  {
    type: 'phases', // El nuevo tipo
    props: {
      title: "Proponemos desarrollar el Proyecto en 3 fases",
      subtitle: "Metodología Propuesta",
      phases: [
        {
          duration: "1 semana",
          title: "1. Establecer el Punto de Partida",
          objective: "Establecer el nivel de madurez de conocimiento de IA y refinar el contenido.",
          activities: ["Entrevistas 1 a 1 para alineamiento.", "Confirmar asistentes y grupos.", "Enviar encuesta de nivel de uso de IA.", "Definir y validar 'Customer Journey Map'."]
        },
        {
          duration: "2 semanas",
          title: "2. Desarrollar Capacitaciones y Talleres",
          objective: "Alinear conceptos, explorar casos de uso e identificar oportunidades de aplicación de IA.",
          activities: ["2 sesiones de capacitación (3h total).", "2 talleres prácticos de IA en el Día a Día.", "2 talleres prácticos para explorar oportunidades."]
        },
        {
          duration: "1 semana",
          color: "bg-green-700",
          title: "3. Presentar Oportunidades y Próximos Pasos",
          objective: "Revisar oportunidades y definir plan de acción.",
          activities: ["Presentación de las oportunidades identificadas.", "Definir próximos pasos."]
        }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Cronograma de Fases.",
      slideNumber: "18"
    }
  },
  {
    type: 'workshop-structure', // El nuevo tipo
    props: {
      title: "Trabajaremos con dos grupos en capacitaciones y talleres híbridos",
      attendees: {
        title: "Asistentes a los Talleres",
        format: "Formato de Taller: Híbrido",
        groups: [
          { name: "Alta Dirección (~ 20-25 personas)", roles: ["Directores Ejecutivos", "Vicepresidencia", "C-Level", "CEOs de Países"] },
          { name: "Mandos Medios (~ 20-25 personas)", roles: [] }
        ]
      },
      structure: {
        title: "Estructura de Capacitaciones y Talleres",
        sessions: [
          { tag: "IA 1<br>1.5 h", description: "Inteligencia Artificial Convencional", color: "bg-blue-700"},
          { tag: "IA 2<br>1.5 h", description: "Inteligencia Artificial Generativa", color: "bg-blue-700"},
          { tag: "Taller 1A<br>1.5 h", description: "Aplicación de IA-Gen en mi trabajo<br>Grupo: Alta Dirección", color: "bg-blue-500" },
          { tag: "Taller 1B<br>1.5 h", description: "Aplicación de IA-Gen en mi trabajo<br>Grupo: Mandos Medios", color: "bg-blue-500" },
        ]
      },
      legend: [
        { text: "Capacitación Todos Juntos", color: "bg-blue-700" },
        { text: "Capacitación por Grupo", color: "bg-blue-500" }
      ],
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Estructura de Talleres.",
      slideNumber: "19"
    }
  },
  {
    type: 'use-cases', // El nuevo tipo
    props: {
      title: "Algunos casos de uso que se podrían compartir en los Talleres",
      columnA: {
        title: "IA Convencional",
        points: [
          "Mantenimiento Predictivo con IA para Equipos en Proyectos Mineros: ML combinado con sensores IoT para analizar datos en tiempo real.",
          "Gestión de Proyectos con IA para Coordinación Transfronteriza: Plataformas para predecir retrasos y optimizar recursos.",
          "Seguridad Laboral con Visión Artificial: Sistemas para monitorear sitios en tiempo real, detectando comportamientos inseguros.",
          "Control de Calidad con IA para Materiales de Construcción: Visión artificial para detectar defectos como grietas o irregularidades."
        ]
      },
      columnB: {
        title: "IA Generativa",
        points: [
          "Optimización de Diseño con IA Generativa para Proyectos de Infraestructura: La IA propone opciones optimizadas que cumplen especificaciones.",
          "Simulación de Escenarios de Proyecto: Simular múltiples escenarios, generando cronogramas y planes de mitigación de riesgos.",
          "Generación de Propuestas Técnicas: Redactar borradores de propuestas técnicas, basándose en datos de proyectos previos.",
          "Diseño de Materiales Personalizados con IA Generativa: Diseñar materiales generando especificaciones óptimas para geomallas o tuberías."
        ]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Casos de Uso.",
      slideNumber: "20"
    }
  },
  {
    type: 'training-sessions', // El nuevo tipo
    props: {
      title: "Tendremos 2 sesiones de capacitación y 4 Talleres en total",
      columnA: {
        title: "Sesiones Generales de Capacitación",
        subtitle: "Cada Sesión de 1.5 horas",
        sessions: [
          { title: "IA Convencional", points: ["Conceptos", "Casos de uso", "Aplicaciones prácticas", "Oportunidades en TDM"] },
          { title: "IA Generativa", points: ["Fundamentos y Herramientas clave", "Potencial de impacto", "Ingeniería de Prompts", "Casos de uso específicos"] }
        ]
      },
      columnB: {
        title: "Sesión Específica – Teórica / Práctica",
        subtitle: "Sesión de 4 horas",
        sessions: [
          { title: 'Aplicación de "IA Generativa en mi Trabajo"', points: ["Mejora de la productividad ejecutiva", "Apoyo al pensamiento estratégico", "Fomento de la innovación"] },
          { title: 'Aplicación de "IA en mi Negocio"', points: ["Revisión breve de oportunidades identificadas", "Taller Práctico de uso de IA Generativa", "Presentación de Resultados por Grupos"] }
        ]
      },
      logoSrc: "https://rtm.com.pe/wp-content/uploads/2025/07/2_LOGOTIPO_RESPONSIVE.png",
      footerText: "Diapositiva de Sesiones de Capacitación.",
      slideNumber: "21"
    }
  }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => setCurrentSlide(prev => (prev + 1) % presentationData.length);
  const handlePrev = () => setCurrentSlide(prev => (prev - 1 + presentationData.length) % presentationData.length);

  const renderSlide = (slideData, index) => {
    if (index !== currentSlide) return null;

    const slideProps = { ...slideData.props, key: index };
    let component;

    switch (slideData.type) {
      case 'title': component = <TitleSlide {...slideProps} />; break;
      case 'section-with-image': component = <SectionWithImageSlide {...slideProps} />; break;
      case 'conclusion': component = <ConclusionSlide {...slideProps} />; break;
      case 'key-metrics': component = <KeyMetricsSlide {...slideProps} />; break;
      case 'three-step-process': component = <ThreeStepProcessSlide {...slideProps} />; break;
      case 'comparison': component = <ComparisonSlide {...slideProps} />; break;
      case 'impact-recommendations': component = <ImpactAndRecommendationsSlide {...slideProps} />; break;
      case 'quote': component = <QuoteSlide {...slideProps} />; break;
      case 'agenda': component = <AgendaSlide {...slideProps} />; break;
      case 'problem-solution-benefit': component = <ProblemSolutionBenefitSlide {...slideProps} />; break;
      case 'timeline': component = <TimelineSlide {...slideProps} />; break;
      case 'team': component = <TeamSlide {...slideProps} />; break;
      case 'qa': component = <QASlide {...slideProps} />; break;
      case 'chart-analysis': component = <ChartAnalysisSlide {...slideProps} />; break;
      case 'ai-concepts': component = <AIConceptsSlide {...slideProps} />; break;
      case 'project-scope': component = <ProjectScopeSlide {...slideProps} />; break;
      case 'knowledge-levels': component = <KnowledgeLevelsSlide {...slideProps} />; break;
      case 'phases': component = <PhasesSlide {...slideProps} />; break;
      case 'workshop-structure': component = <WorkshopStructureSlide {...slideProps} />; break;
      case 'use-cases': component = <UseCasesSlide {...slideProps} />; break;
      case 'training-sessions': component = <TrainingSessionsSlide {...slideProps} />; break;
      default: component = <div className="slide active-slide p-9">Diapositiva no encontrada</div>;
    }
    
    return React.cloneElement(component, {
        className: `slide active-slide ${component.props.className || ''}`.trim()
    });
  };

  return (
    <div className="w-full h-full">
      <main className="w-[1280px] h-[720px] mx-auto relative rounded-xl overflow-hidden shadow-lg">
        {presentationData.map(renderSlide)}
      </main>

      <div className="w-[1280px] mx-auto mt-6 flex justify-between items-center">
        <button onClick={handlePrev} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Anterior
        </button>
        <div className="text-gray-600 font-semibold">
          {currentSlide + 1} / {presentationData.length}
        </div>
        <button onClick={handleNext} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;