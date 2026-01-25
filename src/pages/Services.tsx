import React, { useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Bot, Target, Code, Palette, Compass } from 'lucide-react'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { ServiceDetail } from '../components/sections/ServiceDetail'

const serviceNavItems = [
  { id: 'ai_automation', label: 'IA & Automatización', icon: Bot },
  { id: 'marketing_digital', label: 'Marketing Digital', icon: Target },
  { id: 'desarrollo_software', label: 'Desarrollo Software', icon: Code },
  { id: 'branding_diseno', label: 'Branding & Diseño', icon: Palette },
  { id: 'consultoria_estrategica', label: 'Consultoría', icon: Compass },
]

const servicesData = [
  {
    id: 'ai_automation',
    icon: <Bot size={32} />,
    title: 'IA & Automatización',
    headline: 'Vuestro Equipo de IA que Nunca Duerme',
    subheadline:
      'Agentes inteligentes que cualifican leads, atienden clientes y automatizan procesos mientras vosotros os centráis en lo que importa.',
    problemHeadline: 'Vuestro Equipo Está Enterrado en Tareas Repetitivas',
    problemBody:
      'Cada día, vuestro personal dedica horas a responder las mismas preguntas por WhatsApp. A filtrar leads que nunca se convierten. A actualizar hojas de cálculo que nadie mira.\n\nMientras tanto, los leads cualificados esperan. Los clientes se frustran. Y vosotros sentís que estáis pagando salarios para que la gente haga trabajo de robots.',
    painPoints: [
      'Leads fríos mezclados con oportunidades reales',
      'Respuestas manuales que tardan horas (o días)',
      'Datos dispersos entre 15 herramientas distintas',
      'Tareas repetitivas que consumen al equipo',
      'Atención al cliente que acaba a las 19:00',
    ],
    solutionHeadline: 'Sistemas de IA que Trabajan. De Verdad.',
    solutionIntro:
      'No vendemos chatbots genéricos. Construimos sistemas de inteligencia artificial adaptados a vuestro negocio, integrados con vuestras herramientas, entrenados con vuestra voz de marca.',
    offerings: [
      {
        name: 'BelvIA Customer Agents',
        description:
          'Agentes de atención al cliente que responden en vuestro tono, cualifican leads automáticamente, agendan citas y escalan solo cuando es necesario.',
        value: 'Equivalente a 3 comerciales trabajando turnos completos',
        features: [
          'Respuestas en menos de 30 segundos',
          'Cualificación automática de leads',
          'Integración con vuestro CRM',
          'Multicanal: web, WhatsApp, Instagram',
        ],
      },
      {
        name: 'Flujos de Automatización Inteligente',
        description:
          'Conectamos vuestras herramientas para que los datos fluyan solos. CRM, email, calendario, todo sincronizado.',
        value: '8+ horas semanales recuperadas por empleado',
        features: [
          'Integración de CRM, email, calendario',
          'Workflows personalizados sin código',
          'Notificaciones inteligentes',
          'Reportes automáticos',
        ],
      },
      {
        name: 'Motores de Contenido con IA',
        description:
          'Generación de contenido adaptado a vuestra marca: posts, descripciones, emails. Supervisado por humanos, ejecutado por máquinas.',
        value: '20+ horas de creación de contenido ahorradas al mes',
        features: [
          'Voz de marca consistente',
          'Contenido para todas las plataformas',
          'Calendario editorial automatizado',
          'Aprobación humana antes de publicar',
        ],
      },
    ],
    benefits: [
      { metric: '70%', description: 'Reducción en tiempo de respuesta' },
      { metric: '+300', description: 'Leads procesados automáticamente/mes' },
      { metric: '24/7', description: 'Atención sin aumentar plantilla' },
      { metric: '3x', description: 'Más productividad del equipo' },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery',
        duration: '1-2 semanas',
        description:
          'Mapeamos vuestros procesos, identificamos cuellos de botella y definimos dónde la IA genera más impacto.',
      },
      {
        number: '02',
        title: 'Diseño',
        duration: '1-2 semanas',
        description:
          'Diseñamos la arquitectura: qué herramientas se conectan, cómo fluyen los datos, qué decisiones toma el agente.',
      },
      {
        number: '03',
        title: 'Construcción',
        duration: '4-8 semanas',
        description:
          'Desarrollamos los agentes, configuramos integraciones y creamos los flujos. Pruebas continuas con vuestro equipo.',
      },
      {
        number: '04',
        title: 'Lanzamiento',
        duration: '1 semana',
        description:
          'Activación en producción, monitorización intensiva, ajustes en tiempo real. Formación final del equipo.',
      },
    ],
    guarantee: {
      headline: 'Nuestra Garantía',
      body: 'Si en los primeros 90 días vuestro sistema de IA no procesa al menos el doble de interacciones que vuestro equipo manejaba manualmente, seguimos trabajando sin coste adicional hasta conseguirlo.',
    },
    objections: [
      {
        objection: '¿La IA puede entender nuestro negocio?',
        response:
          'Por eso dedicamos semanas al discovery y entrenamos el agente con vuestros datos reales. El resultado es un asistente que habla como vosotros porque ha aprendido de vosotros.',
      },
      {
        objection: 'Nuestros clientes quieren hablar con humanos',
        response:
          'Y lo harán. El agente cualifica y resuelve lo sencillo. Cuando detecta una oportunidad real o situación compleja, escala inmediatamente a vuestro equipo con todo el contexto.',
      },
      {
        objection: 'Nuestro equipo no es técnico',
        response:
          'No necesitan serlo. Diseñamos interfaces sencillas y proporcionamos formación práctica. Si saben usar WhatsApp, pueden gestionar el sistema.',
      },
    ],
    ctaHeadline: 'Vuestro Equipo de IA Puede Estar Activo en 8 Semanas',
    ctaBody:
      'Cada día que pasáis haciendo tareas repetitivas manualmente es un día que no recuperaréis.',
    ctaText: 'Hablemos de Vuestro Proyecto',
  },
  {
    id: 'marketing_digital',
    icon: <Target size={32} />,
    title: 'Marketing Digital',
    headline: 'Vuestra Agenda Llena. No Solo Vuestro Feed.',
    subheadline:
      'Marketing que genera citas, no solo likes. Para clínicas y marcas hartas de agencias que hablan de impresiones mientras las salas de espera están vacías.',
    problemHeadline: 'Vuestro Instagram Luce Genial. Vuestra Agenda, No.',
    problemBody:
      'Habéis trabajado con agencias que os prometían el oro. Os enseñaron informes con miles de impresiones, cientos de likes, gráficas que subían.\n\nPero cuando mirabais vuestra agenda de citas... seguía igual de vacía que antes. El problema no es que el marketing digital no funcione. Es que la mayoría de agencias no entienden vuestro negocio.',
    painPoints: [
      'Agencias que prometen y no cumplen',
      'Informes con métricas que no entendéis',
      'Presupuesto de ads que desaparece sin resultados',
      'Contenido que no suena a vuestra marca',
      'Competidores que aparecen antes en Google',
    ],
    solutionHeadline: 'Marketing de Resultados. Sin Florituras.',
    solutionIntro:
      'Nosotros no vendemos likes. Vendemos pacientes nuevos en vuestra clínica. Leads cualificados para vuestro equipo comercial.',
    offerings: [
      {
        name: 'Performance Ads (Google + Meta)',
        description:
          'Campañas de anuncios diseñadas para generar leads cualificados, no impresiones vacías. Segmentación quirúrgica, creatividades que convierten.',
        value: 'Coste por lead 40% menor que la media del sector',
        features: [
          'Google Ads: Search, Display, YouTube',
          'Meta Ads: Facebook e Instagram',
          'A/B testing continuo',
          'Reporting semanal con métricas reales',
        ],
      },
      {
        name: 'SEO y Contenido Estratégico',
        description:
          'Posicionamos vuestra web en Google para las búsquedas que importan. Contenido que atrae tráfico cualificado y convierte.',
        value: 'Tráfico orgánico que reduce dependencia de ads',
        features: [
          'Auditoría SEO completa',
          'Estrategia de palabras clave por servicio',
          'Link building en medios del sector',
          'Optimización técnica de la web',
        ],
      },
      {
        name: 'Social Media Management',
        description:
          'Gestión completa de vuestras redes con contenido que representa vuestra marca y genera engagement real.',
        value: 'Presencia profesional sin dedicar horas al móvil',
        features: [
          'Calendario editorial mensual',
          'Creación de contenido (fotos, vídeos, textos)',
          'Community management activo',
          'Stories y Reels estratégicos',
        ],
      },
    ],
    benefits: [
      { metric: '+300', description: 'Leads cualificados al mes (media)' },
      { metric: '40%', description: 'Reducción en coste por lead' },
      { metric: '5 min', description: 'Tiempo máximo de respuesta' },
      { metric: '3x', description: 'ROI medio sobre inversión' },
    ],
    process: [
      {
        number: '01',
        title: 'Auditoría',
        duration: 'Semana 1',
        description:
          'Analizamos todo: web, redes, ads actuales, competencia. Identificamos qué funciona y qué no.',
      },
      {
        number: '02',
        title: 'Estrategia',
        duration: 'Semana 2',
        description:
          'Diseñamos un plan de 90 días con canales, presupuestos, mensajes y KPIs claros.',
      },
      {
        number: '03',
        title: 'Lanzamiento',
        duration: 'Semana 3-4',
        description:
          'Activamos campañas, publicamos contenido, configuramos automatizaciones. Empezáis a ver movimiento.',
      },
      {
        number: '04',
        title: 'Optimización',
        duration: 'Continuo',
        description:
          'Cada semana analizamos datos, ajustamos campañas, probamos nuevas creatividades.',
      },
    ],
    guarantee: {
      headline: 'Nuestra Garantía: Resultados o No Cobramos',
      body: 'Si en los primeros 90 días no generamos al menos el doble de leads cualificados que vuestra estrategia actual, seguimos trabajando gratis hasta conseguirlo.',
    },
    objections: [
      {
        objection: 'Ya probamos con agencias y no funcionó',
        response:
          'La diferencia: nosotros solo trabajamos con belleza, salud y life sciences. No somos generalistas. Sabemos exactamente qué funciona en vuestro sector.',
      },
      {
        objection: 'El marketing digital no funciona en nuestro sector',
        response:
          'Vuestros competidores están llenando agendas con Google y Meta ahora mismo. La cuestión no es si funciona, sino cómo se ejecuta.',
      },
      {
        objection: 'No tenemos presupuesto suficiente',
        response:
          'Si facturáis más de 300K al año, tenéis presupuesto. La pregunta es: ¿preferís gastar 3.000€/mes generando pacientes nuevos o seguir esperando?',
      },
    ],
    ctaHeadline: 'Vuestra Competencia Llena Agendas Mientras Vosotros Leéis Esto',
    ctaBody:
      'La auditoría es gratis. El coste de no actuar no lo es. Solo hacemos 5 auditorías gratuitas al mes.',
    ctaText: 'Quiero Mi Auditoría Gratis',
  },
  {
    id: 'desarrollo_software',
    icon: <Code size={32} />,
    title: 'Desarrollo de Software',
    headline: 'Software que Hace Crecer Vuestro Negocio',
    subheadline:
      'Aplicaciones web, móviles e integraciones construidas por equipos senior. Para quienes necesitan tecnología que funciona, no proyectos que nunca acaban.',
    problemHeadline: 'El Software de Vuestra Clínica Está Frenando Vuestro Crecimiento',
    problemBody:
      'Tenéis un sistema de gestión que parece de los 90. Una web que no convierte. Datos en Excel que nadie analiza. Procesos manuales que os hacen perder horas cada día.\n\nMientras tanto, vuestros competidores tienen apps, portales de pacientes, sistemas integrados.',
    painPoints: [
      'Sistemas que no se hablan entre sí',
      'Datos valiosos atrapados en hojas de cálculo',
      'Web obsoleta que no refleja vuestra marca',
      'Procesos manuales que consumen tiempo',
      'Proyectos de software que nunca acaban',
    ],
    solutionHeadline: 'Productos Digitales que Funcionan. A Tiempo.',
    solutionIntro:
      'No somos una fábrica de código. Somos un equipo senior que construye productos digitales con visión de negocio. Metodología ágil con entregas cada 2 semanas.',
    offerings: [
      {
        name: 'Aplicaciones Web',
        description:
          'Desde webs corporativas de alto rendimiento hasta plataformas complejas con áreas de cliente, reservas online y dashboards.',
        value: 'Web que trabaja para vosotros 24/7',
        features: [
          'Diseño responsive y optimizado',
          'Sistema de reservas integrado',
          'Área de cliente personalizada',
          'SEO técnico desde el desarrollo',
        ],
      },
      {
        name: 'Aplicaciones Móviles',
        description:
          'Apps nativas (iOS/Android) o híbridas. Recordatorios, seguimiento de tratamientos, loyalty programs, telemedicina.',
        value: 'Vuestra marca en el bolsillo de cada paciente',
        features: [
          'Desarrollo nativo o Flutter',
          'Push notifications inteligentes',
          'Integración con calendario y CRM',
          'Publicación en App Store y Play Store',
        ],
      },
      {
        name: 'APIs e Integraciones',
        description:
          'Conectamos vuestros sistemas para que los datos fluyan. CRM con agenda, web con ERP, app con laboratorio.',
        value: 'Fin de la entrada manual de datos',
        features: [
          'APIs REST y GraphQL',
          'Integración con ERPs del sector',
          'Sincronización en tiempo real',
          'Documentación completa',
        ],
      },
    ],
    benefits: [
      { metric: '100%', description: 'Proyectos entregados a tiempo' },
      { metric: 'Senior', description: 'Solo devs con 5+ años experiencia' },
      { metric: '2 sem', description: 'Ciclos de entrega' },
      { metric: '10+', description: 'Años en salud y belleza' },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery',
        duration: '2-4 semanas',
        description:
          'Entendemos vuestro negocio, usuarios y objetivos. Definimos requisitos y estimamos esfuerzo.',
      },
      {
        number: '02',
        title: 'Diseño',
        duration: '2-4 semanas',
        description:
          'Diseñamos la experiencia de usuario y la interfaz visual. Prototipo interactivo antes de escribir código.',
      },
      {
        number: '03',
        title: 'Desarrollo',
        duration: '8-16 semanas',
        description:
          'Sprints de 2 semanas con demos al final de cada uno. Veis progreso real, dais feedback.',
      },
      {
        number: '04',
        title: 'Lanzamiento',
        duration: '1 semana',
        description:
          'Despliegue en producción, monitorización, formación del equipo. Estamos a vuestro lado.',
      },
    ],
    guarantee: {
      headline: 'Nuestra Garantía',
      body: 'Si no cumplimos con los plazos acordados (salvo cambios de alcance solicitados por vosotros), las semanas de retraso son a nuestro coste.',
    },
    objections: [
      {
        objection: 'El desarrollo de software es muy caro',
        response:
          'Un software bien construido genera retorno durante años. Un software barato que no funciona os cuesta el doble.',
      },
      {
        objection: 'Nuestro último proyecto fue un desastre',
        response:
          'Por eso trabajamos con sprints cortos, demos constantes y comunicación transparente. Nunca os encontraréis sorpresas.',
      },
      {
        objection: 'No tenemos equipo técnico',
        response:
          'No lo necesitáis. Nosotros somos vuestro equipo técnico. Os traducimos todo a lenguaje de negocio.',
      },
    ],
    ctaHeadline: 'Vuestro Producto Digital Puede Estar en Producción en 4 Meses',
    ctaBody: 'La tecnología no es un lujo. Es una ventaja competitiva.',
    ctaText: 'Hablemos de Vuestro Proyecto',
  },
  {
    id: 'branding_diseno',
    icon: <Palette size={32} />,
    title: 'Branding & Diseño',
    headline: 'Marcas que Destacan. En un Mar de Iguales.',
    subheadline:
      'Identidad, estrategia y diseño para clínicas y marcas que están hartas de parecer una más. Porque si vuestra marca no destaca, no existe.',
    problemHeadline: 'Vuestra Marca Parece Igual que las Otras 500 Clínicas de la Ciudad',
    problemBody:
      'Mirad vuestro feed de Instagram. Ahora mirad el de vuestra competencia. Prácticamente iguales, ¿verdad? Mismos colores pastel. Mismas fotos de stock. Mismos mensajes genéricos.\n\nEn un mercado saturado, parecerse a todos es la forma más rápida de ser ignorado.',
    painPoints: [
      'Logo que parece de mil otras clínicas',
      'Web que no refleja la calidad de vuestro trabajo',
      'Mensajes genéricos que no conectan',
      'Imagen inconsistente entre canales',
      'Incapacidad de justificar precios premium',
    ],
    solutionHeadline: 'Marcas con Personalidad. Que Venden.',
    solutionIntro:
      'No hacemos logos bonitos. Construimos sistemas de marca que comunican valor, generan confianza y justifican vuestros precios. Estrategia primero, diseño después.',
    offerings: [
      {
        name: 'Estrategia de Marca',
        description:
          'Definimos quiénes sois, para quién, y por qué deberían elegiros. Posicionamiento, propuesta de valor, personalidad.',
        value: 'Claridad que guía todas las decisiones',
        features: [
          'Análisis de mercado y competencia',
          'Definición de cliente ideal',
          'Posicionamiento diferenciador',
          'Arquitectura de mensajes',
        ],
      },
      {
        name: 'Identidad Visual',
        description:
          'Logo, colores, tipografías, elementos gráficos. Un sistema visual completo que funciona en todos los puntos de contacto.',
        value: 'Reconocimiento instantáneo',
        features: [
          'Logo principal y variaciones',
          'Paleta de colores',
          'Sistema tipográfico',
          'Brandbook completo',
        ],
      },
      {
        name: 'Diseño Web',
        description:
          'Web que representa vuestra marca y convierte visitantes en pacientes. Diseño que genera confianza, UX que facilita la acción.',
        value: 'Web que trabaja 24/7 para vosotros',
        features: [
          'Diseño responsive',
          'UX optimizada para conversión',
          'Copy persuasivo integrado',
          'Sistema de reservas',
        ],
      },
    ],
    benefits: [
      { metric: '20-30%', description: 'Premium de precio posible' },
      { metric: '5x', description: 'Más memorable que marca genérica' },
      { metric: '60%', description: 'Eligen por imagen antes que precio' },
      { metric: '100%', description: 'Coherencia en todos los canales' },
    ],
    process: [
      {
        number: '01',
        title: 'Inmersión',
        duration: '1-2 semanas',
        description:
          'Workshop con vuestro equipo. Entendemos negocio, objetivos, competencia, paciente ideal.',
      },
      {
        number: '02',
        title: 'Estrategia',
        duration: '2-3 semanas',
        description:
          'Definimos posicionamiento, propuesta de valor, personalidad, mensajes. El ADN de vuestra marca.',
      },
      {
        number: '03',
        title: 'Exploración Visual',
        duration: '2 semanas',
        description:
          'Presentamos 2-3 direcciones creativas. Elegís la que mejor representa quiénes sois.',
      },
      {
        number: '04',
        title: 'Desarrollo',
        duration: '3-4 semanas',
        description:
          'Refinamos la dirección elegida. Creamos el sistema completo: logo, colores, tipografías, aplicaciones.',
      },
    ],
    guarantee: {
      headline: 'Nuestra Garantía',
      body: 'Si después de la fase de exploración visual no encontramos una dirección que os entusiasme, os devolvemos el 100% de lo invertido hasta ese punto.',
    },
    objections: [
      {
        objection: 'El branding es muy caro para lo que es',
        response:
          'Un logo en Fiverr cuesta 50€. Una marca que justifica precios premium genera cientos de miles en facturación. No son comparables.',
      },
      {
        objection: 'Nuestros pacientes no les importa el branding',
        response:
          'Vuestros pacientes no dicen que les importa el branding. Pero eligen clínicas que "les transmiten confianza". Eso ES branding.',
      },
      {
        objection: 'No tenemos tiempo para un proyecto tan largo',
        response:
          'Un proyecto de branding bien hecho os ahorra años de indecisión sobre colores, mensajes, imagen.',
      },
    ],
    ctaHeadline: 'Vuestra Marca Es la Primera Impresión. Y la Última.',
    ctaBody:
      'Antes de que un paciente entre en vuestra clínica, ya ha decidido si confía en vosotros.',
    ctaText: 'Hablemos de Vuestra Marca',
  },
  {
    id: 'consultoria_estrategica',
    icon: <Compass size={32} />,
    title: 'Consultoría Estratégica',
    headline: 'Estrategia que Transforma Negocios. No Solo PowerPoints.',
    subheadline:
      'Consultoría de transformación digital, estrategia de IA y crecimiento para quienes quieren escalar de verdad, no solo hablar de ello.',
    problemHeadline: 'Sabéis que Tenéis que Cambiar. Pero No Sabéis Por Dónde Empezar.',
    problemBody:
      'La digitalización. La IA. La automatización. Escucháis estas palabras cada día. Sabéis que son importantes. Sabéis que vuestros competidores están moviéndose.\n\nPero cuando os sentáis a pensar qué hacer... el caos. Mil opciones. Mil proveedores. Y al final, no hacéis nada.',
    painPoints: [
      'Parálisis por exceso de opciones',
      'Proyectos que empiezan y nunca acaban',
      'Inversiones en tecnología sin retorno',
      'Equipo resistente al cambio',
      'Competidores que avanzan mientras dudáis',
    ],
    solutionHeadline: 'Claridad. Prioridades. Acción.',
    solutionIntro:
      'No vendemos humo. No entregamos documentos de 200 páginas que nadie lee. Trabajamos con vosotros para crear planes que se ejecutan. Y os acompañamos hasta que veáis resultados.',
    offerings: [
      {
        name: 'Auditoría de Madurez Digital',
        description:
          'Evaluamos vuestra situación actual: tecnología, procesos, equipo, datos. Os decimos exactamente dónde estáis y qué os falta.',
        value: 'Diagnóstico claro antes de invertir',
        features: [
          'Análisis de sistemas actuales',
          'Evaluación de procesos clave',
          'Benchmark con competencia',
          'Hoja de ruta priorizada',
        ],
      },
      {
        name: 'Estrategia de IA y Automatización',
        description:
          'Definimos dónde tiene sentido implementar IA en vuestro negocio (y dónde no). Casos de uso concretos, ROI estimado.',
        value: 'IA con sentido de negocio, no moda',
        features: [
          'Mapeo de oportunidades de IA',
          'Priorización por impacto/esfuerzo',
          'Estimación de ROI',
          'Plan de implementación por fases',
        ],
      },
      {
        name: 'Plan de Transformación Digital',
        description:
          'Roadmap completo de 12-24 meses para transformar vuestro negocio. Tecnología, procesos, equipo. Con hitos claros.',
        value: 'Visión de futuro con pasos concretos',
        features: [
          'Visión y objetivos a 2 años',
          'Roadmap por trimestres',
          'Presupuesto detallado',
          'KPIs de seguimiento',
        ],
      },
    ],
    benefits: [
      { metric: '70%', description: 'Reducción en tiempo de decisiones' },
      { metric: '3x', description: 'ROI medio de proyectos implementados' },
      { metric: '6 meses', description: 'Tiempo medio para ver resultados' },
      { metric: '90%', description: 'Recomendaciones implementadas' },
    ],
    process: [
      {
        number: '01',
        title: 'Sesión de Clarificación',
        duration: '1 hora (gratis)',
        description: 'Entendemos vuestros objetivos y validamos si podemos ayudar. Sin compromiso.',
      },
      {
        number: '02',
        title: 'Kick-off e Inmersión',
        duration: '1-2 días',
        description:
          'Workshop con el equipo directivo. Entrevistas con personas clave. Recogida de información.',
      },
      {
        number: '03',
        title: 'Análisis y Diagnóstico',
        duration: '2-3 semanas',
        description:
          'Procesamos la información, analizamos competencia, identificamos oportunidades y riesgos.',
      },
      {
        number: '04',
        title: 'Presentación y Acompañamiento',
        duration: '90 días',
        description:
          'Presentamos al equipo directivo, resolvemos dudas. Sesiones de seguimiento para asegurar implementación.',
      },
    ],
    guarantee: {
      headline: 'Nuestra Garantía',
      body: 'Si después de la fase de análisis no encontramos al menos 3 oportunidades de mejora con ROI positivo en menos de 12 meses, os devolvemos el 100% de lo invertido.',
    },
    objections: [
      {
        objection: 'Ya trabajamos con consultores y no sirvió de nada',
        response:
          'La mayoría de consultores entregan documentos y desaparecen. Nosotros acompañamos durante 90 días de implementación. Y si queréis, ejecutamos las recomendaciones.',
      },
      {
        objection: 'Conocemos nuestro negocio mejor que nadie',
        response:
          'Sin duda. Y nosotros conocemos la tecnología, los procesos y lo que funciona en vuestro sector mejor que vosotros. La combinación es poderosa.',
      },
      {
        objection: 'No tenemos tiempo para consultoría ahora',
        response:
          'No tenéis tiempo para seguir haciendo las cosas mal. Una consultoría de 6 semanas os puede ahorrar años de prueba y error.',
      },
    ],
    ctaHeadline: 'Cada Mes Sin Estrategia Clara Es un Mes Perdido',
    ctaBody: 'La sesión de clarificación es gratis. Decidir no actuar es lo que os cuesta.',
    ctaText: 'Reservad Vuestra Sesión Gratis',
  },
]

export function Services() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [location])

  return (
    <PageLayout>
      {/* Hero */}
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tighter mb-6">
            No Vendemos Servicios.
            <br />
            <span className="text-white/40">Construimos Máquinas de Crecimiento.</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Combinamos estrategia de marketing, desarrollo de software e inteligencia artificial
            para crear sistemas que generan leads, cualifican prospectos y llenan agendas.
          </p>
        </div>

        {/* Service Navigation */}
        <div className="flex flex-wrap justify-center gap-4">
          {serviceNavItems.map((item) => (
            <Link
              key={item.id}
              to={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full liquid-glass text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm"
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Service Details */}
      {servicesData.map((service) => (
        <ServiceDetail key={service.id} {...service} />
      ))}
    </PageLayout>
  )
}
