import { SolutionCenterData } from '../types';

export const SOLUTION_CENTERS: Record<string, SolutionCenterData> = {
  recursos: {
    id: "recursos",
    cardTitle: "¿Tu organización no tiene recursos suficientes?",
    cardSubtitle: "Objetivo: Construir ingresos sostenibles.",
    heroTitle: "Sostenibilidad Financiera e Inbound Fundraising para Organizaciones Sociales",
    heroSubtitle: "Dejar de perseguir donativos aislados para construir un ecosistema de ingresos recurrentes no etiquetados.",
    empathyText: "Sabemos la angustia que genera la volatilidad financiera. Vivir de convocatoria en convocatoria o depender de eventos anuales desgasta a tu equipo, compromete la continuidad de tus programas y limita tu visión estratégica a largo plazo.",
    whyItHappens: [
      "Falta de un modelo de captación recurrente centrado en la propuesta de valor social y no en la súplica.",
      "Dependencia excesiva de fondos etiquetados que cubren únicamente la operación directa pero no el fortalecimiento institucional.",
      "Ausencia de tecnología y automatización para cultivar relaciones de confianza con donantes individuales a gran escala."
    ],
    strategies: [
      {
        id: "donantes-recurrentes",
        title: "Sistema de Donantes Recurrentes (Inbound Fundraising)",
        whatItSolves: "Elimina la incertidumbre mensual creando una comunidad de donantes individuales con cargos automáticos programados.",
        whenItWorks: "Ideal cuando tu organización cuenta con historias de impacto directo pero carece de un portal digital ágil de conversión y retención.",
        howWeWork: "Diseñamos el embudo digital, configuramos pasarelas de pago recurrentes con alta tasa de éxito y creamos la secuencia automatizada de comunicación.",
        relatedCaseTitle: "Fundación Educación Activa (+320% en donantes recurrentes)"
      },
      {
        id: "prospeccion-empresas",
        title: "Prospección de Empresas y Alianzas B2B",
        whatItSolves: "Transforma la solicitud de donativo en una propuesta de inversión de impacto alineada a las metas ESG/RSE del sector privado.",
        whenItWorks: "Cuando deseas acceder a fondos corporativos de mayor volumen y establecer compromisos plurianuales.",
        howWeWork: "Elaboramos el Dossier Ejecutivo de Alianzas, definimos las métricas de retorno social y estructuramos las mesas de negociación directas.",
        relatedCaseTitle: "Asociación Hábitat Sustentable (4 corporativos multinacionales integrados)"
      },
      {
        id: "crowdfunding",
        title: "Campañas de Crowdfunding e Impacto Colectivo",
        whatItSolves: "Moviliza comunidades en torno a causas o proyectos específicos con metas financieras claras y urgencia estratégica.",
        whenItWorks: "Para financiar proyectos de infraestructura, emergencias comunitarias o equipamiento tecnológico inmediato.",
        howWeWork: "Estructuramos la narrativa de campaña, preparamos a los embajadores digitales y gestionamos la estrategia multicanal de difusión.",
        relatedCaseTitle: "Red de Salud Social ($1.2M MXN en campaña de 45 días)"
      },
      {
        id: "productos-causa",
        title: "Productos con Causa y Modelos de Ingresos Propios",
        whatItSolves: "Diversifica la matriz financiera generando ingresos por comercialización de servicios, certificaciones o productos con causa.",
        whenItWorks: "Cuando la organización posee conocimiento especializado, metodologías replicables o capacidades instaladas valoradas por el mercado.",
        howWeWork: "Validamos el modelo de negocio social, diseñamos el empaque de producto/servicio y estructuramos el canal de comercialización.",
        relatedCaseTitle: "Instituto de Capacitación Comunitario"
      },
      {
        id: "patrocinios",
        title: "Patrocinios Institucionales Estratégicos",
        whatItSolves: "Conecta marcas comerciales con eventos, publicaciones o iniciativas emblemáticas de la organización.",
        whenItWorks: "Para financiar foros, congresos, informes anuales de impacto o programas con alta visibilidad pública.",
        howWeWork: "Mapeamos marcas alineadas a los valores de la causa, creamos los paquetes de patrocinio y acompañamos las reuniones de cierre."
      },
      {
        id: "diversificacion",
        title: "Diversificación y Gobernanza Financiera",
        whatItSolves: "Evita que más del 25% de los ingresos de la organización dependan de un solo donante o fuente.",
        whenItWorks: "Para organizaciones en fase de maduración que buscan tranquilidad ante la salida de fundaciones internacionales o cambios gubernamentales.",
        howWeWork: "Realizamos una auditoría de matriz financiera, redistribuimos canales de ingreso y establecemos políticas de reserva institucional."
      }
    ],
    howWeWorkSteps: [
      { step: "01", title: "Auditoría de Fuentes", description: "Analizamos tu historial de donantes, tasa de retención y canales actuales." },
      { step: "02", title: "Diseño de la Arquitectura", description: "Creamos las ofertas de donación, paquetes B2B y sistemas de cobro." },
      { step: "03", title: "Despliegue Tecnológico", description: "Implementamos plataformas digitales de captación automatizadas." },
      { step: "04", title: "Acompañamiento y Cierre", description: "Entrenamos a tu equipo en prospección y fidelización activa." }
    ],
    cases: [
      {
        id: "fundacion-educacion",
        organization: "Fundación Educación Activa",
        orgType: "Asociación Civil",
        challengeCategory: "recursos",
        initialProblem: "Dependían en un 85% de una sola beca internacional que finalizaba en 6 meses. La organización corría riesgo real de cerrar operaciones.",
        process: "Desarrollamos una estrategia de Inbound Fundraising para donantes recurrentes individuales, acompañada de un rediseño del sitio web y un sistema automatizado de correos de impacto.",
        result: "+320% en donantes recurrentes mensuales en 8 meses, cubriendo el 60% de la operación fija sin depender de la beca saliente.",
        metrics: [
          { label: "Crecimiento Recurrente", value: "+320%" },
          { label: "Independencia Operativa", value: "60%" },
          { label: "Tiempo de Retorno", value: "90 días" }
        ],
        quote: "Espacio Público no nos dio una página web; nos construyó la columna vertebral financiera que hoy nos permite planificar el futuro con serenidad.",
        author: "Dra. Sofía Morales",
        role: "Directora Ejecutiva"
      }
    ],
    faqs: [
      {
        question: "¿Cuánto tiempo toma ver los primeros resultados en Inbound Fundraising?",
        answer: "Las primeras donaciones recurrentes y respuestas de prospección suelen concretarse entre la semana 4 y 8 de la implementación del sistema."
      },
      {
        question: "¿Necesitamos personal técnico dedicado para mantener el sistema?",
        answer: "No. Diseñamos sistemas automatizados y capacitamos a tu equipo en 2 horas para que la gestión diaria requiera menos de 30 minutos semanales."
      },
      {
        question: "¿Cómo justificamos esta inversión ante el Patronato o Consejo?",
        answer: "Presentamos un modelo financiero claro donde el retorno social y económico estimado supera por 4x el valor del acompañamiento estratégico."
      }
    ]
  },

  credibilidad: {
    id: "credibilidad",
    cardTitle: "¿Las empresas aún no confían plenamente en tu organización?",
    cardSubtitle: "Objetivo: Fortalecer la credibilidad institucional.",
    heroTitle: "Institucionalidad y Posicionamiento de Alta Credibilidad Corporativa",
    heroSubtitle: "Transforma tu organización en un socio estratégico indispensable para el sector privado.",
    empathyText: "Es frustrante saber que tu trabajo en campo cambia vidas, pero al presentarte ante un comité de responsabilidad social o dirección corporativa, te perciben como una organización informal o poco estructurada.",
    whyItHappens: [
      "Falta de convocatorias focalizadas e hiper-segmentadas que lleguen directamente a la población vulnerable o perfil meta.",
      "Procesos de registro complejos o en papel que desmotivan y dificultan la inscripción de los beneficiarios elegibles.",
      "Ausencia de canales digitales ágiles y seguimiento automatizado para validar el perfil e incorporar a los participantes."
    ],
    strategies: [
      {
        id: "dossier-b2b",
        title: "Dossier Ejecutivo de Alianzas Estratégicas",
        whatItSolves: "Abre puertas en comités ejecutivos con un documento de posicionamiento B2B riguroso.",
        whenItWorks: "Para reuniones con directores de sostenibilidad, RSE, capital humano y fundaciones empresariales.",
        howWeWork: "Traducimos tus programas a métricas corporativas, estructuramos niveles de patrocinio y diseñamos materiales ejecutivos de primer nivel."
      },
      {
        id: "portal-transparencia",
        title: "Portal Digital de Transparencia y Gobierno Corporativo",
        whatItSolves: "Demuestra de forma impecable el cumplimiento normativo, estados financieros auditados y gobernanza.",
        whenItWorks: "Indispensable para aplicar a convocatorias de fundaciones corporativas globales y donatarias autorizadas.",
        howWeWork: "Construimos una sección web interactiva de rendición de cuentas que inspira confianza inmediata en auditores."
      },
      {
        id: "narrativa-esg",
        title: "Alineación de Impacto a Criterios ESG / ODS",
        whatItSolves: "Conecta la misión de tu ONG con los Objetivos de Desarrollo Sostenible e indicadores ambientales, sociales y de gobernanza de las empresas.",
        whenItWorks: "Para competir por presupuestos corporativos de Sostenibilidad e Inversión Social.",
        howWeWork: "Identificamos los vectores de convergencia entre los Objetivos de Desarrollo Sostenible (ODS) y los programas directos de tu ONG."
      },
      {
        id: "reportes-impacto",
        title: "Reportes Anuales de Impacto Interactivas",
        whatItSolves: "Sustituye PDFs pesados y aburridos por informes digitales dinámicos que enamoran a donantes e inversionistas.",
        whenItWorks: "Para la rendición de cuentas anual ante la asamblea, patronato y principales financiadores.",
        howWeWork: "Diseñamos reportes digitales con datos interactivos, videos testimoniales e indicadores cuantitativos."
      }
    ],
    howWeWorkSteps: [
      { step: "01", title: "Diagnóstico de Percepción", description: "Evaluamos cómo ven las empresas a tu organización e identificamos brechas de credibilidad." },
      { step: "02", title: "Estructuración B2B", description: "Diseñamos el portafolio de inversión social e indicadores ESG." },
      { step: "03", title: "Renovación Institucional", description: "Modernizamos tus activos de comunicación y portal de transparencia." },
      { step: "04", title: "Mapeo de Alianzas", description: "Estructuramos la agenda de prospección y reuniones corporativas." }
    ],
    cases: [
      {
        id: "asociacion-habitat",
        organization: "Asociación Hábitat Sustentable",
        orgType: "Fundación",
        challengeCategory: "credibilidad",
        initialProblem: "Llevaban 2 años intentando conseguir alianzas con empresas locales sin éxito. Todas las propuestas eran archivadas sin respuesta.",
        process: "Reestructuramos su propuesta de valor a un lenguaje de Sostenibilidad Corporativa (ESG), rediseñamos el dossier ejecutivo y creamos un sitio de transparencia auditado.",
        result: "Cierre de 4 alianzas estratégicas corporativas plurianuales en menos de 5 meses, multiplicando por 5 su presupuesto de proyectos comunitarios.",
        metrics: [
          { label: "Alianzas Cerradas", value: "4 Corporativos" },
          { label: "Incremento Presupuestal", value: "5x" },
          { label: "Tasa de Respuesta B2B", value: "70%" }
        ],
        quote: "El cambio de lenguaje fue drástico. De pronto las empresas dejaron de vernos como una causa que pide apoyo para vernos como un socio de inversión social.",
        author: "Lic. Roberto Garza",
        role: "Presidente del Patronato"
      }
    ],
    faqs: [
      {
        question: "¿Cómo saber si nuestra organización está lista para buscar alianzas empresariales?",
        answer: "Si cuentas con programas activos y capacidad operativa para ejecutar proyectos en campo, estás lista. Nosotros nos encargamos del empaque institucional."
      },
      {
        question: "¿Espacio Público realiza las reuniones comerciales con las empresas?",
        answer: "Preparamos todo el material estratégico, ensayamos la presentación ejecutiva contigo y podemos acompañarte en las reuniones clave."
      }
    ]
  },

  voluntarios: {
    id: "voluntarios",
    cardTitle: "¿Cada vez es más difícil atraer voluntarios?",
    cardSubtitle: "Objetivo: Construir una comunidad comprometida.",
    heroTitle: "Atracción, Fidelización y Gestión Inteligente de Comunidades y Voluntariado",
    heroSubtitle: "Pasa del voluntariado ocasional e inconstante a una fuerza de embajadores comprometidos con tu causa.",
    empathyText: "Convocas a jornadas comunitarias y asiste poca gente; o bien, llegan muchos voluntarios el primer día pero el 80% desaparece a las dos semanas. La falta de compromiso agota a tu equipo y vuelve la operación insostenible.",
    whyItHappens: [
      "Falta de perfiles de rol definidos y expectativas claras de participación.",
      "Procesos manuales de registro y seguimiento que generan fricción y abandono temprano.",
      "Inexistencia de un plan de incentivos, capacitación y reconocimiento constante."
    ],
    strategies: [
      {
        id: "onboarding-automatizado",
        title: "Sistema de Onboarding y Filtrado Automatizado",
        whatItSolves: "Filtra y capacita automáticamente a los postulantes antes de su primera jornada presencial.",
        whenItWorks: "Cuando recibes solicitudes pero dedicas horas a llamadas manuales para coordinar horarios.",
        howWeWork: "Creamos formularios inteligentes, videos breves de inducción y asignación automatizada por perfiles."
      },
      {
        id: "voluntariado-corporativo",
        title: "Programas de Voluntariado Corporativo de Alto Impacto",
        whatItSolves: "Atrae a empleados de empresas aliadas para jornadas masivas o voluntariado profesional pro-bono.",
        whenItWorks: "Para vincular el voluntariado con financiamiento corporativo estructurado.",
        howWeWork: "Diseñamos experiencias de voluntariado llave en mano para empresas, coordinando logística y medición de satisfacción."
      },
      {
        id: "embajadores-comunitarios",
        title: "Comunidades de Embajadores y Liderazgo Local",
        whatItSolves: "Fideliza voluntariado recurrente otorgándoles roles de liderazgo y propiedad sobre proyectos.",
        whenItWorks: "Para escalar operaciones en diferentes regiones o ciudades sin aumentar la plantilla pagada.",
        howWeWork: "Estructuramos programas de certificación interna de líderes y esquemas de gobernanza comunitaria."
      }
    ],
    howWeWorkSteps: [
      { step: "01", title: "Mapeo de Roles", description: "Definimos exactamente qué tipo de perfil necesita tu organización en campo y gabinete." },
      { step: "02", title: "Embudo de Atracción", description: "Construimos la landing page de reclutamiento y la campaña digital." },
      { step: "03", title: "Automatización de Inducción", description: "Configuramos el sistema de capacitación automática y gestión de tareas." },
      { step: "04", title: "Estrategia de Fidelización", description: "Implementamos reconocimientos, métricas de horas y eventos de comunidad." }
    ],
    cases: [
      {
        id: "red-apoyo",
        organization: "Red de Apoyo Comunitario",
        orgType: "ONG",
        challengeCategory: "voluntarios",
        initialProblem: "Perdían el 75% de sus voluntarios registrados antes de completar el primer mes por falta de seguimiento rápido.",
        process: "Implementamos una plataforma automatizada de reclutamiento e inducción digital, reduciendo la fricción de ingreso a 3 clics.",
        result: "+240% de retención de voluntarios a 6 meses y ahorro de 25 horas semanales de trabajo administrativo en coordinación.",
        metrics: [
          { label: "Retención a 6 Meses", value: "82%" },
          { label: "Horas Ahorradas", value: "25 hrs/sem" },
          { label: "Voluntarios Activos", value: "450+" }
        ],
        quote: "Pasamos de batallar para juntar 10 personas a tener listas de espera para participar en nuestras brigadas.",
        author: "Mtra. Carmen Treviño",
        role: "Coordinadora de Operaciones"
      }
    ],
    faqs: [
      {
        question: "¿El sistema sirve tanto para voluntariado presencial como virtual?",
        answer: "Sí, la plataforma adapta las rutas de inducción dependiendo de si la modalidad es trabajo en campo o apoyo profesional remoto."
      }
    ]
  },

  visibilidad: {
    id: "visibilidad",
    cardTitle: "¿Tu organización hace un gran trabajo pero pocas personas lo conocen?",
    cardSubtitle: "Objetivo: Incrementar la visibilidad.",
    heroTitle: "Estrategia de Visibilidad, Posicionamiento y Storytelling de Impacto Social",
    heroSubtitle: "Haz que el impacto real de tu trabajo se escuche, inspire y movilice a las decisiones correctas.",
    empathyText: "Hacen un trabajo extraordinario en la comunidad, cambian realidades todos los días, pero sus redes sociales tienen pocas interacciones, la prensa no los menciona y la sociedad en general desconoce su existencia.",
    whyItHappens: [
      "No contar con una identidad visual (branding) profesional que transmita solvencia, confianza y excelencia institucional.",
      "Comunicar actividades internas e informes técnicos en lugar de construir una comunicación de autoridad en el sector.",
      "Ausencia de narrativas e historias de impacto que demuestren resultados tangibles e inspiren la inversión social."
    ],
    strategies: [
      {
        id: "storytelling-documental",
        title: "Estrategia de Storytelling y Producción de Evidencia",
        whatItSolves: "Convierte datos frios e informes técnicos en piezas audiovisuales y escritas con alta carga emotiva y rigurosidad.",
        whenItWorks: "Para conectar profundamente con donantes estratégicos y sensibilizar al público general.",
        howWeWork: "Realizamos entrevistas en campo, producimos minidocumentales y redactamos crónicas de transformación."
      },
      {
        id: "posicionamiento-medios",
        title: "Relaciones Públicas e Incidencia Institucional",
        whatItSolves: "Posiciona a los líderes de tu ONG como voceros y referentes expertos en medios de comunicación y foros.",
        whenItWorks: "Para influir en agenda pública, políticas locales y ganar respaldo de líderes clave.",
        howWeWork: "Diseñamos boletines ejecutivos, gestionamos entrevistas en medios impresos/digitales y preparamos discursos."
      },
      {
        id: "renovacion-digital",
        title: "Rediseño de Ecosistema Digital de Alto Rendimiento",
        whatItSolves: "Sustituye páginas web lentas y desactualizadas por un portal institucional ágil, optimizado para SEO y conversión.",
        whenItWorks: "Cuando el sitio actual genera pena mostrarlo o no transmite la dimensión real del trabajo de la ONG.",
        howWeWork: "Diseñamos la arquitectura web, optimizamos la velocidad, adaptamos responsive y conectamos llamadas a la acción directas."
      }
    ],
    howWeWorkSteps: [
      { step: "01", title: "Auditoría de Marca", description: "Analizamos tu tono de voz, narrativa actual y canales de distribución." },
      { step: "02", title: "Matriz de Contenidos", description: "Definimos los pilares narrativos centrados en beneficiarios y soluciones." },
      { step: "03", title: "Producción y Redes", description: "Creamos los activos gráficos, audiovisuales y piezas editoriales." },
      { step: "04", title: "Estrategia de Distribución", description: "Lanzamos campañas dirigidas a audiencias clave y tomadores de decisiones." }
    ],
    cases: [
      {
        id: "fundacion-bosques",
        organization: "Fundación Conservación y Bosques",
        orgType: "Asociación Civil",
        challengeCategory: "visibilidad",
        initialProblem: "A pesar de proteger 5,000 hectáreas de bosque, no tenían presencia relevante en medios ni canales digitales.",
        process: "Diseñamos una campaña de Storytelling Transmedia con minidocumentales en campo, renovación de sitio web y estrategia de vocería.",
        result: "+500% en alcance digital orgánico, cobertura en 12 medios nacionales y atracción de 2 grandes donantes institucionales.",
        metrics: [
          { label: "Alcance Digital", value: "+500%" },
          { label: "Impacto en Medios", value: "12 Medios" },
          { label: "Donantes Atraídos", value: "2 Globales" }
        ],
        quote: "Logramos que la causa saliera del anonimato. Hoy somos el referente obligatorio en conservación forestal en la región.",
        author: "Ing. Mateo Alarcón",
        role: "Director de Proyectos"
      }
    ],
    faqs: [
      {
        question: "¿El storytelling compromete la privacidad de los beneficiarios?",
        answer: "Jamás. Trabajamos bajo estrictos protocolos de ética, consentimiento informado y protección de datos, enfocándonos en la dignidad humana."
      }
    ]
  },

  automatizacion: {
    id: "automatizacion",
    cardTitle: "¿Tu equipo dedica demasiado tiempo a tareas administrativas?",
    cardSubtitle: "Objetivo: Automatizar procesos.",
    heroTitle: "Automatización Operativa, CRM Social e Inteligencia Artificial para ONGs",
    heroSubtitle: "Libera a tu equipo de la carga burocrática repetitiva para multiplicar su capacidad de impacto en campo.",
    empathyText: "Tu equipo pasó de querer cambiar el mundo a gastar 30 horas semanales llenando hojas de cálculo aisladas, redactando correos uno a uno, persiguiendo comprobantes e intentando armar reportes manuales para el patronato.",
    whyItHappens: [
      "Procesos manuales y repetitivos que consumen decenas de horas en tareas administrativas rutinarias.",
      "Sistemas desconectados y datos dispersos en hojas de cálculo propensas a errores de captura.",
      "Ausencia de herramientas tecnológicas e Inteligencia Artificial adaptadas a la operación real de una ONG."
    ],
    strategies: [
      {
        id: "crm-social",
        title: "Implementación e Integración de CRM Social",
        whatItSolves: "Centraliza en un solo lugar donantes, aliados, voluntarios, proyectos y trámites sin perder un solo contacto.",
        whenItWorks: "Cuando la información vive en las computadoras personales del equipo o en carpetas de Excel perdidas.",
        howWeWork: "Configuramos el CRM, migramos bases de datos de forma segura e interconectamos la web y formularios."
      },
      {
        id: "agentes-ia",
        title: "Agentes de Inteligencia Artificial para Gestión Social",
        whatItSolves: "Automatiza la síntesis de informes técnicos, redacción de borradores de proyectos y respuestas a dudas frecuentes.",
        whenItWorks: "Para equipos pequeños que necesitan multiplicar su productividad sin contratar más personal administrativo.",
        howWeWork: "Diseñamos asistentes virtuales entrenados con el contexto específico de tu organización y proyectos."
      },
      {
        id: "automatizacion-recibos",
        title: "Flujos Automatizados de Agradecimiento y Recibos",
        whatItSolves: "Envía cartas de agradecimiento personalizadas y certificados de donación de forma inmediata tras recibir una aportación.",
        whenItWorks: "Para aumentar la tasa de retención de donantes en sus primeros 30 días.",
        howWeWork: "Conectamos pasarelas de pago con sistemas de correo automatizado y generación de documentos."
      }
    ],
    howWeWorkSteps: [
      { step: "01", title: "Auditoría de Flujos", description: "Mapeamos cada proceso manual e identificamos cuellos de botella." },
      { step: "02", title: "Selección de Herramientas", description: "Elegimos software especializado con licencias gratuitas o subsidiadas para ONGs." },
      { step: "03", title: "Construcción e Integración", description: "Conectamos los sistemas y probamos los flujos automatizados." },
      { step: "04", title: "Capacitación Práctica", description: "Entrenamos al equipo operativo para asegurar la adopción continua." }
    ],
    cases: [
      {
        id: "instituto-desarrollo",
        organization: "Instituto de Desarrollo Comunitario",
        orgType: "Fundación",
        challengeCategory: "automatizacion",
        initialProblem: "El equipo directivo gastaba 3 días enteros al mes armando el reporte financiero e impacto para el patronato.",
        process: "Implementamos un tablero de control en tiempo real alimentado automáticamente por el CRM e IA de síntesis de datos.",
        result: "Reducción del tiempo de reporte de 3 días a 15 minutos, liberando 40% del tiempo directivo para gestión estratégica.",
        metrics: [
          { label: "Tiempo de Reporte", value: "15 min" },
          { label: "Tiempo Liberado", value: "40%" },
          { label: "Errores Manuales", value: "0%" }
        ],
        quote: "Recuperamos el control de nuestro tiempo. Ahora el equipo está en campo creando impacto en lugar de atrapado frente a Excel.",
        author: "Lic. Andrea Solares",
        role: "Directora General"
      }
    ],
    faqs: [
      {
        question: "¿El software recomendado representa un costo mensual elevado para la ONG?",
        answer: "Priorizamos herramientas con programas de donación de software para ONGs (Google para ONGs, Microsoft, TechSoup, HubSpot for Nonprofits)."
      }
    ]
  }
};
