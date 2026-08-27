import React from 'react';
import { ArrowLeft, CheckCircle2, Download } from 'lucide-react';
import { DownloadGate } from './DownloadGate';
import { RESOURCE_PDF_URLS } from '../data/resourceUrls';
import brandMockupPlaybook from '../assets/images/brand_mockup_playbook.jpg';

interface ResourceDetailProps {
  resourceId: string;
  onBack: () => void;
  onOpenBooking: () => void;
}

interface ResourceContent {
  title: string;
  subtitle: string;
  imageUrl?: string;
  intro?: string;
  bullets?: string[];
  conclusion?: string;
  paragraphs?: string[];
  buttonText: string;
  category: string;
}

const RESOURCE_DATABASE: Record<string, ResourceContent> = {
  'pb-1': {
    category: 'Playbook Ejecución',
    title: 'Playbook: Cómo Conceptualizar la Identidad de Marca de tu Nonprofit',
    subtitle: 'Guía conceptual para que cualquier organización defina propósito, personalidad, voz y posicionamiento antes de sentarse a armar un brief creativo.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786744817/EcoTerra_brand_kit_displayed_202608132051_qhphak.jpg',
    intro: 'Para una organización sin fines de lucro, la **imagen corporativa no es un lujo estético**: es **la base de la confianza** que permite conseguir financiamiento. Los donantes, las fundaciones y las empresas aliadas evalúan a una organización en segundos, antes de leer una sola cifra de impacto. Lo hacen a través de cómo se ve, cómo suena y cómo se presenta — es decir, a través de su marca. Una identidad visual y verbal poco clara comunica, sin quererlo, que la organización tampoco tiene claridad interna: en su misión, en su gestión, en el uso de los recursos. Por el contrario, una marca bien conceptualizada:',
    bullets: [
      '**Genera confianza inmediata** frente a donantes y aliados corporativos, que asocian consistencia visual con solidez institucional.',
      '**Facilita el trabajo** de todo el equipo de comunicación y fundraising, porque ya no hay que decidir el tono o el mensaje cada vez que se redacta algo nuevo.',
      '**Diferencia a la organización** frente a otras causas similares, en un sector donde la mayoría compite por la misma atención y los mismos fondos.',
      '**Se convierte en un activo de largo plazo**, que no depende de una sola persona del equipo ni se pierde con la rotación de personal.'
    ],
    conclusion: 'Antes de invertir en un logo, una campaña o un sitio web nuevo, vale la pena resolver estas preguntas de fondo. Ese es exactamente el propósito de este playbook: dar a tu organización las bases conceptuales para construir —o revisar— su **identidad de marca con intención**, no por default.',
    buttonText: 'Descargar el Playbook'
  },
  'pb-2': {
    category: 'Playbook Ejecución',
    title: 'Primeros Auxilios de RR.PP.: Plan de Incentivos y Detalles para Aliados',
    subtitle: 'Guía práctica de stewardship de bajo costo: qué momentos vale la pena reconocer con un aliado, qué tipo de gesto corresponde según el tamaño y nivel del aliado. Pensado para equipos sin presupuesto de relaciones públicas dedicado.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786746072/Paramedic_performing_CPR_on_patient_202608141620_gim19x.jpg',
    paragraphs: [
      '¿Tu organización avanza sola o está construyendo una comunidad de aliados inquebrantables?',
      'Bienvenido a la *Guía de Primeros Auxilios de RR.PP.: Plan de Incentivos y Detalles para Aliados*. Este no es un manual académico más; es tu brújula de bolsillo diseñada para transformar la manera en que cultivas tus relaciones institucionales. Como expertos en el fortalecimiento de organizaciones de la sociedad civil, sabemos que el impacto real no se logra solo, sino a través de alianzas sólidas. Este recurso te entrega la estructura necesaria para que el agradecimiento pase de ser un trámite a ser el combustible de alta calidad que tu organización necesita para seguir explorando nuevos horizontes.',
      'Muchas organizaciones se encuentran estancadas en el camino porque ven a sus aliados como simples proveedores de fondos. Este es un error de cálculo fatal: cuando la relación se limita a la transacción, el "pasivo competitivo" crece y la lealtad se desvanece ante la primera tormenta. El problema central es la falta de un sistema de *stewardship* (procuración de vínculos) que convierta los recursos recibidos en una narrativa de éxito compartido. Sin un plan claro, pierdes la libertad de maniobra y te quedas atrapado en el corto plazo, incapaz de ver el panorama completo de tu expedición.',
      'Esta guía es valiosa porque te permite pasar de la intención a la acción táctica. Al integrar conceptos como la Teoría de Cambio y la Matriz de Actores, no solo aprenderás a agradecer, sino a **validar** el papel de tu aliado como un pilar estratégico de tu misión. Aquí encontrarás desde las coordenadas exactas para reconocer hitos clave hasta plantillas de mensajes rápidos que te permitirán, en menos de cinco minutos, consolidar una relación de años. Es hora de dejar de pedir apoyo y empezar a construir una red de compañeros de ruta que crean en tu visión tanto como tú. Atrévete a probar este nuevo camino; el mapa hacia la sostenibilidad total está a un paso de distancia.'
    ],
    buttonText: 'Descargar Guía de RR.PP.'
  },
  'pb-3': {
    category: 'Playbook Ejecución',
    title: 'Plan de Involucramiento: Cómo Llevar a tus Aliados a Participar en tus Proyectos',
    subtitle: 'Marco con niveles de involucramiento —de donante pasivo a embajador activo— con actividades concretas para cada nivel y guía de cómo hacer la invitación a participar sin que se sienta como una petición más de dinero o tiempo.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786747332/People_sharing_meal_at_soup_202608141641_lzzzo7.jpg',
    paragraphs: [
      '¿Sigues pidiendo "ayuda" para sobrevivir o estás listo para reclutar aliados para conquistar el cambio sistémico?',
      'Te presento la **Guía de Expedición: Plan de Involucramiento de Aliados**. Este no es un manual de procuración de fondos tradicional; es tu mapa de navegación para transformar la forma en que conectas tu causa con el mundo. Aquí, la burocracia se queda atrás y la estrategia toma el volante, ayudando a tu organización a dejar de ser una entidad reactiva para convertirse en un nodo vital que articula recursos, personas y resultados.',
      '### El lastre de la "carencia"',
      'Durante demasiado tiempo, muchas organizaciones han operado bajo una lógica de parches, consumiendo toda su energía en sobrevivir al próximo mes. Al centrarnos en la escasez, inconscientemente nos posicionamos como alguien que "pide un favor" y no como un arquitecto de transformaciones profundas. Este enfoque no solo agota tus recursos, sino que limita tu horizonte y te atrapa en una vulnerabilidad constante. *¿Es este el camino que realmente quieres recorrer?*',
      '### Ponderar tus activos y trazar una nueva ruta',
      'Este recurso es valioso porque te enseña a cambiar las reglas del juego. En lugar de equilibrar debilidades, te guiaremos para que tus activos competitivos —tu propuesta de valor y capacidad de ejecución— pesen tanto, que cualquier otra limitación sea irrelevante.',
      '### Con esta guía, aprenderás a:',
      '- **Identificar el "nivel de equipaje" de tus aliados**: Deja de forzar expediciones transatlánticas con quien solo busca un paseo.',
      '- **Usar la Brújula de Actividades**: Transforma visitas de rutina en hitos de impacto real utilizando las 5R (*Resultados, Roles, Relaciones, Reglas y Recursos*).',
      '- **Dominar el Arte de la Invitación**: Deshazte del lenguaje de la escasez y empieza a hablar como un líder que ofrece una oportunidad de aventura y cambio sistémico.',
      '> Tu próxima gran conquista está ahí fuera, esperando a ser descubierta. Descarga la guía, quema las naves de la duda y comienza a trazar el mapa de tu nueva expedición hoy mismo.'
    ],
    buttonText: 'Descargar Plan de Involucramiento'
  },
  'pb-4': {
    category: 'Playbook Ejecución',
    title: 'Los Días CONALEP y el Voluntariado en tu Organización',
    subtitle: 'Mapeo de las fechas y semanas que CONALEP dedica a distintas causas como espacio de oportunidad para que las nonprofits se acerquen a sus planteles con propuestas de voluntariado. Cierra con una carta de intención lista para usar y un machote de convenio de colaboración.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786747951/Students_planting_a_sapling_tree_202608141652_jz1ene.jpg',
    paragraphs: [
      '¿Tu organización está lista para desplegar su impacto con el apoyo de miles de jóvenes agentes de cambio?',
      'Este recurso es tu brújula para transformar la relación con tu entorno. Hemos diseñado una **Carta de Intención** y un **Machote de Convenio de Colaboración** listos para usar, específicamente enfocados en activar el voluntariado del Sistema CONALEP. Este kit no es solo burocracia; es el puente que necesitas para conectar tu misión con la energía, talento y compromiso de la comunidad estudiantil del CONALEP durante sus días y semanas emblemáticas.',
      '### El límite de la operación solitaria',
      'Muchas organizaciones caen en la trampa de intentar abarcar causas complejas con equipos reducidos. Se pierde tiempo valioso redactando documentos desde cero, perdiendo el impulso antes de empezar. El mayor riesgo para una OSC no es la falta de visión, sino la falta de aliados operativos que conviertan esa visión en realidad. Si no tienes una ruta formal para integrar voluntarios, estás dejando pasar el activo más valioso que existe: la fuerza de las nuevas generaciones.',
      '### Abre fronteras con el ecosistema CONALEP',
      'Este kit es valioso porque elimina la fricción administrativa y te permite enfocarte en lo que realmente importa: la acción. Al utilizar estos formatos, tu organización puede integrarse de manera ágil a las jornadas estratégicas de CONALEP:',
      '- **Semana CONALEP de Protección a la Salud (Marzo)**: Jornadas preventivas y estilo de vida.',
      '- **Semana CONALEP de Protección al Medio Ambiente (Junio)**: Ética sustentable y restauración.',
      '- **Semana CONALEP en la Comunidad (Junio)**: Mejora directa del nivel de vida local.',
      '### Días CONALEP:',
      '- **19 de septiembre**: Día CONALEP de Protección Civil.',
      '- **1 de octubre**: Día CONALEP del adulto mayor.',
      '- **12 de octubre**: Día CONALEP de los Pueblos Originarios.',
      '- **3 de diciembre**: Día CONALEP de las personas con discapacidad.',
      '### ¿Por qué este recurso es tu mejor herramienta?',
      '- **Agilidad**: Documentos listos para adaptar, ahorrándote semanas de redacción legal.',
      '- **Enfoque en Resultados**: Diseñados para que la colaboración sea un "ganar-ganar" desde el primer día.',
      '- **Potencia**: Convierte días específicos en hitos de transformación sistémica para tu organización.',
      '> No esperes a que las oportunidades lleguen. Atraviesa la frontera de la gestión tradicional y conviértete en un nodo de cambio activo junto a los estudiantes CONALEP.'
    ],
    buttonText: 'Descargar Guía y Convenio CONALEP'
  },
  'pub-1': {
    category: 'Informe del 3er Sector',
    title: 'El financiamiento de las Organizaciones Civiles.',
    subtitle: '¿De dónde viene realmente el dinero de las OSC mexicanas, qué tan grave fue el golpe de 2025 y qué organizaciones están más expuestas?',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/Hammer_breaking_clay_piggy_bank_202608201511_s7rvqz.jpg',
    paragraphs: [
      '> El sector no lucrativo mexicano tiene un peso económico mayor de lo que la mayoría de la población imagina: en 2024 generó el **3.3% del PIB nacional** y sostuvo **3.3 millones de puestos de trabajo**, casi la mitad de ellos ocupados por personas voluntarias que no reciben remuneración.',
      'Sin embargo, ese tamaño convive con una base financiera estrecha y vulnerable: una parte significativa de las organizaciones depende de pocas fuentes de ingresos, el financiamiento público federal muestra una tendencia a la baja desde hace años, y la cooperación internacional —columna vertebral de causas como derechos humanos, medio ambiente y desarrollo comunitario— se contrajo de forma abrupta en **2025** tras el cierre de USAID y recortes en varios países europeos.',
      '### Este informe responde tres preguntas:',
      '- **¿De dónde viene realmente el dinero?** Radiografía de las fuentes de financiamiento de las OSC mexicanas con datos verificables.',
      '- **¿Qué tan grave fue el golpe de 2025?** Análisis del impacto del cierre de USAID y los recortes de cooperación internacional.',
      '- **¿Qué organizaciones están más expuestas?** Mapa de vulnerabilidad financiera de cara a los próximos años.',
      '> Datos verificables de *INEGI*, *Cemefi*, *USAID* y el *Registro Federal de Organizaciones de la Sociedad Civil* respaldan cada conclusión de este informe.'
    ],
    buttonText: 'Descargar informe completo'
  },
  'pub-2': {
    category: 'Informe del 3er Sector',
    title: 'Ley de Donatarias Autorizadas.',
    subtitle: '¿Qué cambió en el régimen de las donatarias autorizadas, cómo se aplicó la ola de revocaciones y qué deben vigilar las organizaciones?',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/DD3LD547ZFB3TAKSOD6EQATGSQ_hiiwp5.png',
    paragraphs: [
      '> En México, cerca de **10,000 organizaciones civiles y fideicomisos** cuentan con autorización del SAT para recibir donativos deducibles del ISR. Ese estatus no es permanente ni automático: en **2025 el SAT revocó la autorización a 270 de ellas**.',
      'Distintos medios documentaron listas más amplias —hasta más de **100 organizaciones en una sola oleada de marzo de 2026**— que incluyeron a centros de investigación y organizaciones de vigilancia ciudadana de alto perfil, como el *Instituto Mexicano para la Competitividad (IMCO)*, *Mexicanos Primero* y *México Evalúa*.',
      '### El endurecimiento regulatorio:',
      '- La **Resolución Miscelánea Fiscal (RMF) 2026**, publicada el 28 de diciembre de 2025, añadió nuevos requisitos de actualización de datos y trámites.',
      '- La **Ley de Ingresos de la Federación (LIF) 2026** ordenó a Hacienda y al SAT publicar un reporte de transparencia sobre el sector.',
      '> Este informe reconstruye —con datos oficiales y cobertura verificada— qué cambió en el régimen de las donatarias autorizadas, cómo se aplicó la ola de revocaciones y **qué deben vigilar las organizaciones para no perder su autorización**.'
    ],
    buttonText: 'Descargar informe completo'
  },
  'pub-3': {
    category: 'Informe del 3er Sector',
    title: 'El voluntariado en México.',
    subtitle: 'El peso económico del voluntariado es mucho mayor de lo que la mayoría imagina, incluso comparado con industrias formales de la economía mexicana.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/Man_posing_with_arms_crossed_202608201711_xnsibo.jpg',
    paragraphs: [
      '> México es uno de los pocos países del mundo que mide con **metodología oficial** cuánto vale, en pesos, el tiempo que millones de personas donan sin cobrar. Esa medición se llama *Cuenta Satélite de las Instituciones Sin Fines de Lucro de México (CSISFLM)*, y la elabora el INEGI desde hace más de una década.',
      'Sus resultados más recientes, correspondientes a **2024**, muestran que el sector no lucrativo generó **1 billón 46 mil 284 millones de pesos** —el **3.3% del PIB nacional**— y movilizó **3.3 millones de puestos de trabajo**, de los cuales **1.6 millones** fueron ocupados por personas que no reciben ningún pago.',
      '### Este informe reconstruye:',
      '- **Cuánto ha crecido** el sector, con cifras oficiales del INEGI publicadas entre 2018 y 2025.',
      '- **En qué actividades se concentra** el trabajo voluntario y cuáles son las más relevantes para la economía.',
      '- **Quién dona su tiempo y por qué**, y cómo se compara este aporte con industrias formales de la economía mexicana.',
      '> Incluso medido frente a sectores consolidados, el peso económico del voluntariado es **mucho mayor de lo que la mayoría de la población imagina**.'
    ],
    buttonText: 'Descargar informe completo'
  },
  'pub-4': {
    category: 'Informe del 3er Sector',
    title: 'La credibilidad del tercer sector.',
    subtitle: 'La confianza en las OSC mexicanas es más alta de lo que se cree — y está siendo presionada desde dos direcciones distintas al mismo tiempo.',
    imageUrl: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352146/Inspector_following_footprints_c__202608211642_pak4vo.jpg',
    paragraphs: [
      '> Según el *Edelman Trust Barometer* —el estudio de confianza institucional más citado a nivel global—, las OSC mexicanas han sido, junto con las empresas, de las pocas instituciones que los mexicanos consideran **confiables de forma sostenida entre 2023 y 2025**, muy por encima del gobierno y los partidos políticos.',
      'Esa es la buena noticia, y contradice la idea de que el tercer sector esté en caída libre de credibilidad. La noticia más incómoda es que esa confianza relativamente alta convive con **dos fenómenos** que la están presionando desde direcciones distintas:',
      '### Las dos presiones sobre la confianza:',
      '- **Erosión institucional generalizada**: documentada por el propio INEGI entre 2023 y 2025, que afecta la percepción de todas las instituciones del país, incluidas las OSC.',
      '- **Endurecimiento regulatorio del Estado**: una ola de revocaciones de autorización fiscal en 2025–2026 ha generado un debate público sobre si el gobierno respalda o **debilita activamente** al sector.',
      '> Este informe reúne datos de *INEGI*, *Edelman*, la *OCDE* y cobertura periodística verificada para entender ambas caras de esa moneda.'
    ],
    buttonText: 'Descargar informe completo'
  }
};

export const ResourceDetail: React.FC<ResourceDetailProps> = ({ resourceId, onBack, onOpenBooking }) => {
  const resource = RESOURCE_DATABASE[resourceId] || RESOURCE_DATABASE['pb-1'];
  const downloadUrl = RESOURCE_PDF_URLS[resourceId] || '#';

  const renderRichText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-extrabold text-[#121E2B]">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={idx} className="italic font-semibold text-[#121E2B]">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <div className="bg-[#FAF9F5] text-[#121E2B] font-outfit min-h-screen animate-in fade-in duration-300">

      {/* Back Button — visible below the sticky header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-[#121E2B] hover:bg-[#FA8028] hover:text-white hover:border-[#FA8028] font-extrabold text-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Regresar a Comunidad</span>
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

        {/* TOP SECTION: Split grid (Left text/form, Right image) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">

            {/* Main Title — no category tag */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121E2B] leading-[1.1] tracking-tight">
              {resource.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              {resource.subtitle}
            </p>

            {/* Download Gate */}
            <DownloadGate
              resourceId={resourceId}
              resourceTitle={resource.title}
              downloadUrl={downloadUrl}
              buttonLabel={resource.buttonText}
            />

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-black/5 bg-slate-100 relative group">
              {resource.imageUrl ? (
                <img
                  src={resource.imageUrl}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-[#FA8028]/10 flex items-center justify-center">
                  <Download className="w-12 h-12 text-[#FA8028]" />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Detailed rich-text body */}
        <div className="pt-8 border-t border-slate-200 space-y-8 max-w-4xl">

          {resource.paragraphs && resource.paragraphs.length > 0 ? (
            <div className="space-y-6">
              {resource.paragraphs.map((p, idx) => {
                if (p.startsWith('### ')) {
                  return (
                    <div key={idx} className="pt-4">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#121E2B] flex items-center gap-3">
                        <span className="w-2.5 h-6 bg-[#FA8028] rounded-full inline-block shrink-0"></span>
                        <span>{renderRichText(p.replace('### ', ''))}</span>
                      </h3>
                    </div>
                  );
                }
                if (p.startsWith('- ')) {
                  return (
                    <div key={idx} className="flex items-start gap-3.5 pl-2 sm:pl-4">
                      <div className="w-5 h-5 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/35 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FA8028]" />
                      </div>
                      <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                        {renderRichText(p.replace('- ', ''))}
                      </p>
                    </div>
                  );
                }
                if (p.startsWith('> ')) {
                  return (
                    <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FA8028]/10 via-[#FA8028]/5 to-transparent border-l-4 border-[#FA8028] my-4 shadow-sm">
                      <p className="text-base sm:text-lg font-bold text-[#121E2B] leading-relaxed italic">
                        {renderRichText(p.replace('> ', ''))}
                      </p>
                    </div>
                  );
                }
                if (idx === 0 && p.startsWith('¿')) {
                  return (
                    <div key={idx} className="p-6 sm:p-7 rounded-3xl bg-[#121E2B] text-white shadow-xl border border-white/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#FA8028]/10 rounded-full blur-2xl pointer-events-none"></div>
                      <p className="text-lg sm:text-2xl font-extrabold leading-snug tracking-tight text-white relative z-10">
                        {renderRichText(p)}
                      </p>
                    </div>
                  );
                }
                return (
                  <p
                    key={idx}
                    className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal"
                  >
                    {renderRichText(p)}
                  </p>
                );
              })}
            </div>
          ) : (
            <>
              {/* Paragraph Introduction */}
              {resource.intro && (
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal">
                  {renderRichText(resource.intro)}
                </p>
              )}

              {/* Bulleted Key Points */}
              {resource.bullets && resource.bullets.length > 0 && (
                <ul className="space-y-4 pt-2">
                  {resource.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <div className="w-5 h-5 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/35 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FA8028]" />
                      </div>
                      <span className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                        {renderRichText(bullet)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Paragraph Conclusion */}
              {resource.conclusion && (
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal pt-2">
                  {renderRichText(resource.conclusion)}
                </p>
              )}
            </>
          )}

          {/* CTA Download Button — opens the same form */}
          <div className="pt-10 flex flex-col items-center justify-center gap-4 text-center">
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-10 py-4 rounded-full bg-[#8E44AD] hover:bg-[#7D3C98] text-white font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all shadow-lg hover:shadow-xl active:scale-[0.98] inline-flex items-center gap-3 cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>{resource.buttonText}</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="text-xs sm:text-sm font-extrabold text-[#FA8028] hover:text-[#E6711B] underline tracking-wide uppercase cursor-pointer"
            >
              ¿Necesitas apoyo para implementarlo? Agenda consultoría gratis
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};


