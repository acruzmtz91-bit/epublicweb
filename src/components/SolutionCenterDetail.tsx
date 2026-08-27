import React, { useState, useEffect } from 'react';
import { SolutionCenterData } from '../types';
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, AlertCircle, Layers, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { CASE_RESULTS } from '../data/caseResults';

import bg1 from '../assets/images/why_us_bg_1_1785997713000.jpg';
import bg2 from '../assets/images/why_us_bg_2_1785997731563.jpg';
import bg3 from '../assets/images/why_us_bg_3_1785997750167.jpg';
import bg4 from '../assets/images/why_us_bg_4_1785997768116.jpg';
import bg5 from '../assets/images/why_us_bg_5_1785997783440.jpg';

interface ServiceItemData {
  title: string;
  desc: string;
}

interface FeatureSlide {
  title: string;
  desc: string;
  type: 'video' | 'image';
  src: string;
  alt?: string;
}

const flexibleSlides: FeatureSlide[] = [
  {
    type: 'video',
    src: 'https://res.cloudinary.com/dkmxyuqas/video/upload/v1786089692/0806_hcpirw.mp4',
    title: 'Crea estrategias de comunicación con una identificación de audiencias de donantes',
    desc: 'Identifica el perfil de los potenciales donantes de tu organización para crear estrategias, campañas y contenido que te permita ver resultados que se reflejen en tu impacto.',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/dkmxyuqas/video/upload/v1786126651/Auditor%C3%ADa_dks323.mp4',
    title: 'Encuentra áreas de oportunidad en tu organización con una auditoría digital',
    desc: 'Obtén la información que otorga el poder para crear una ruta organizacional en donde vale la pena invertir tiempo y recursos.',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/dkmxyuqas/video/upload/v1786141135/0807_1_nnxmgf.mp4',
    title: 'Brinda confianza a tus donantes instalando una pasarela de donaciones segura',
    desc: 'Asegúrate que los datos de tus donantes y que sus contribuciones se procesen de una forma segura.',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/dkmxyuqas/video/upload/v1786394716/video_4_bjqeox.mp4',
    title: 'Háblale a tu audiencia a través de los medios que usan con un servicio de construcción de canales digitales',
    desc: 'Tu audiencia necesita que le hables por los medios que ellos usan y tus canales deben estar configurados de tal manera que tu audiencia te pueda encontrar fácilmente.',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/dkmxyuqas/video/upload/v1786403074/SM_t9rild.mp4',
    title: 'Comparte contenido que realmente conecte y movilice a tu audiencia con una estrategia de Social Media',
    desc: 'Convierte una audiencia en comunidad que puedan conocer tu causa y se movilicen en favor de ella',
  },
  {
    type: 'image',
    src: bg4,
    title: 'Consigue aliados de alto valor con una prospección especializada',
    desc: 'Comienza a concretar reuniones con entidades de alto nivel, que te lleven a conseguir los recursos que tu organización necesita para seguir creando impacto.',
  },
  {
    type: 'image',
    src: bg5,
    title: 'Automatización de gestión y fidelización de donantes',
    desc: 'Automatizamos recibos, mensajes de agradecimiento y reportes de impacto para retener e inspirar a tus donantes mes a mes.',
  },
];

const FeaturePasarela: React.FC<{ slides: FeatureSlide[] }> = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  if (!slides || slides.length === 0) return null;

  const current = slides[currentIndex];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-black/10 shadow-md bg-white group">
      {/* Media Box with Overlay Side Navigation Arrows */}
      <div className="relative w-full bg-slate-950 flex items-center justify-center overflow-hidden min-h-[320px] sm:min-h-[440px] lg:min-h-[540px]">
        {current.type === 'video' ? (
          <video
            key={current.src}
            src={current.src}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto max-h-[640px] sm:max-h-[720px] object-contain transition-all duration-300"
          />
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={current.alt || current.title}
            className="w-full h-72 sm:h-96 lg:h-[480px] object-cover transition-all duration-300"
          />
        )}

        {/* Floating Side Navigation Arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Anterior slide"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-[#1E2E3E] hover:text-[#FA8028] shadow-xl flex items-center justify-center transition-all cursor-pointer focus:outline-hidden hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Siguiente slide"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-[#1E2E3E] hover:text-[#FA8028] shadow-xl flex items-center justify-center transition-all cursor-pointer focus:outline-hidden hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </button>
          </>
        )}

        {/* Slide Counter Badge */}
        {slides.length > 1 && (
          <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-xs text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs tracking-wider">
            {currentIndex + 1} / {slides.length}
          </div>
        )}
      </div>

      {/* Info Content Block */}
      <div className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h4 className="font-extrabold text-base sm:text-lg lg:text-xl tracking-tight leading-snug text-[#1E2E3E] flex-1">
            {current.title}
          </h4>

          {/* Side arrow quick buttons under title on mobile / header right on desktop */}
          {slides.length > 1 && (
            <div className="flex items-center gap-1.5 self-start sm:self-center shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-[#1E2E3E] hover:bg-[#FA8028] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Anterior
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#1E2E3E] text-white hover:bg-[#FA8028] transition-colors cursor-pointer flex items-center gap-1"
              >
                Siguiente <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
          {current.desc}
        </p>

        {/* Pagination Dots */}
        {slides.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-3 border-t border-black/5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentIndex(i)}
                aria-label={`Ir al slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer focus:outline-hidden ${
                  i === currentIndex ? 'w-8 bg-[#FA8028]' : 'w-2.5 bg-black/20 hover:bg-black/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const services1: ServiceItemData[] = [
  {
    title: 'Identificación de audiencias de donantes',
    desc: 'Investigamos quiénes tienen mayor afinidad con tu causa para identificar sus motivaciones, intereses, capacidad y disposición para donar, así como los factores que influyen en su decisión y las barreras que pueden impedirla. Con esta información construimos audiencias estratégicas de donantes individuales, definimos los mensajes y canales adecuados para conectar con cada perfil y establecemos las mejores rutas para convertir su interés en una relación de donación.\n\nEncontramos a las personas que tienen una razón para creer en tu causa y que están dispuestas a crear una relación con tu organización.',
  },
  {
    title: 'Auditoría digital',
    desc: 'Analizamos la presencia digital y los canales de comunicación de tu organización para evaluar si su identidad, contenidos, mensajes, plataformas y recorridos digitales son coherentes con sus objetivos institucionales y con las audiencias que necesita movilizar. Identificamos inconsistencias, oportunidades y puntos de fricción para establecer qué debe corregirse, fortalecerse o desarrollarse y convertir tu presencia digital en una herramienta alineada con tu estrategia.\n\nNo se trata de estar en todos los canales. Se trata de que cada canal cumpla una función dentro de tu estrategia.',
  },
  {
    title: 'Construcción de canales digitales',
    desc: 'Diseñamos, creamos y optimizamos los canales digitales que tu organización necesita para comunicarse con sus audiencias, desde sitios web, blogs y redes sociales hasta perfiles en Google y otras plataformas relevantes. Definimos la función de cada canal, configuramos su estructura, identidad, información y contenidos esenciales para que todos trabajen de manera coherente, faciliten que las personas encuentren a tu organización y las conduzcan hacia la acción que buscas.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing de donantes',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'SEO y GEO',
    desc: 'Analizamos cómo las personas buscan información relacionada con tu causa, tus programas y las necesidades que atiendes para desarrollar una estrategia de SEO y GEO que optimice tus contenidos, sitio web y presencia digital para aparecer en búsquedas relevantes y aumentar las posibilidades de que tu organización sea reconocida y considerada por motores de búsqueda y sistemas de inteligencia artificial al recomendar información, organizaciones o soluciones relacionadas con tu sector.\n\nImagínate que tu organización sea la primera cuando alguien busque una solución y cuando una inteligencia artificial recomiende a quién acudir.',
  },
  {
    title: 'Automatización de hunter leads',
    desc: 'Identificamos y segmentamos prospectos con potencial de convertirse en donantes a partir de criterios previamente definidos, y utilizamos agentes de IA para investigar cada perfil, personalizar el primer acercamiento y generar interacciones directas que despierten interés en la causa, registrando las respuestas y derivando a los prospectos interesados hacia el siguiente paso de la relación.',
  },
  {
    title: 'Automatización de gestión de donantes',
    desc: 'Diseñamos un sistema automatizado para gestionar y fortalecer la relación con tus donantes desde el momento en que realizan una aportación, integrando agradecimientos, comprobantes y facturación, comunicación personalizada sobre la causa y sus resultados, segmentación de donantes y alertas de inactividad para activar campañas de recontacto, con el objetivo de mantenerlos informados, reconocidos y vinculados a la organización a largo plazo.\n\nDe esta manera, cada aportación es el inicio de una relación duradera.',
  },
];

const services2: ServiceItemData[] = [
  {
    title: 'Identificación de audiencias de donantes',
    desc: 'Investigamos quiénes tienen mayor afinidad con tu causa para identificar sus motivaciones, intereses, capacidad y disposición para donar, así como los factores que influyen en su decisión y las barreras que pueden impedirla. Con esta información construimos audiencias estratégicas de donantes individuales, definimos los mensajes y canales adecuados para conectar con cada perfil y establecemos las mejores rutas para convertir su interés en una relación de donación.\n\nEncontramos a las personas que tienen una razón para creer en tu causa y que están dispuestas a crear una relación con tu organización.',
  },
  {
    title: 'Auditoría digital',
    desc: 'Analizamos la presencia digital y los canales de comunicación de tu organización para evaluar si su identidad, contenidos, mensajes, plataformas y recorridos digitales son coherentes con sus objetivos institucionales y con las audiencias que necesita movilizar. Identificamos inconsistencias, oportunidades y puntos de fricción para establecer qué debe corregirse, fortalecerse o desarrollarse y convertir tu presencia digital en una herramienta alineada con tu estrategia.\n\nNo se trata de estar en todos los canales. Se trata de que cada canal cumpla una función dentro de tu estrategia.',
  },
  {
    title: 'Construcción de pasarelas de pago',
    desc: 'Diseñamos e integramos sistemas de pago adaptados a la forma en que tu organización genera ingresos, ya sea mediante donativos, membresías, productos con causa o servicios, conectando la pasarela con tus canales digitales y automatizaciones para facilitar el cobro, registrar cada transacción y activar los procesos posteriores de agradecimiento, comprobación, facturación y seguimiento.',
  },
  {
    title: 'Diseño de estrategia de incentivos',
    desc: 'Diseñamos sistemas de incentivos para campañas de crowdfunding que conviertan cada aportación en una experiencia de participación, definiendo recompensas y beneficios de acuerdo con los distintos niveles de contribución, el perfil de los donantes y la naturaleza de la causa. Creamos desde reconocimientos y experiencias exclusivas hasta productos, contenidos y beneficios especiales, procurando que cada incentivo refuerce la relación con la causa y motive a las personas a aumentar su aportación y compartir la campaña.',
  },
  {
    title: 'Estrategia de medios',
    desc: 'Diseñamos una estrategia de medios para determinar dónde, cuándo y cómo debe aparecer tu organización o campaña fuera de sus propios canales, identificando los medios, plataformas y espacios con mayor afinidad con tus audiencias, desde prensa y medios digitales hasta radio, televisión, publicaciones especializadas y otros espacios de comunicación. Definimos los mensajes, formatos, momentos y oportunidades de difusión para ampliar el alcance de tu comunicación, generar credibilidad y llevar tu causa hacia nuevas audiencias.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing de donantes',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Automatización comercial',
    desc: 'Diseñamos y automatizamos tu operación comercial digital para que vender productos con causa no dependa de procesos manuales, creando tiendas virtuales conectadas con sistemas de gestión de ventas, inventario y clientes. Automatizamos procesos como confirmaciones de compra, actualización de stock, recuperación de carritos abandonados, seguimiento de pedidos y comunicación postventa, para reducir tareas administrativas, evitar pérdidas de ventas y convertir tu tienda en un sistema comercial que pueda crecer de manera ordenada.',
  },
];

const services3: ServiceItemData[] = [
  {
    title: 'Branding',
    desc: 'Construimos la identidad y posicionamiento de tus productos o servicios con causa para que puedan competir en el mercado por su propio valor, conectando su propuesta comercial con la historia y el impacto que generan. Desarrollamos el nombre, concepto, identidad visual, narrativa, empaques, materiales comerciales y lineamientos de comunicación necesarios para presentar el producto de manera atractiva, generar confianza y convertir el propósito social en un elemento que fortalezca su venta.',
  },
  {
    title: 'Creación de tienda virtual',
    desc: 'Diseñamos y desarrollamos tiendas digitales para que tus productos o servicios con causa puedan venderse de manera sencilla, profesional y accesible, estructurando el catálogo, fichas de producto, categorías, métodos de pago, procesos de compra y elementos de confianza necesarios para convertir visitantes en clientes. Integramos la tienda con los canales de comunicación y sistemas de gestión de la organización para que la experiencia de compra forme parte de una estrategia comercial y de impacto, no sea simplemente un escaparate digital.',
  },
  {
    title: 'Identificación de audiencias de donantes',
    desc: 'Investigamos quiénes tienen mayor afinidad con tu causa para identificar sus motivaciones, intereses, capacidad y disposición para donar, así como los factores que influyen en su decisión y las barreras que pueden impedirla. Con esta información construimos audiencias estratégicas de donantes individuales, definimos los mensajes y canales adecuados para conectar con cada perfil y establecemos las mejores rutas para convertir su interés en una relación de donación.\n\nEncontramos a las personas que tienen una razón para creer en tu causa y que están dispuestas a crear una relación con tu organización.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'Automatización comercial',
    desc: 'Diseñamos y automatizamos tu operación comercial digital para que vender productos con causa no dependa de procesos manuales, creando tiendas virtuales conectadas con sistemas de gestión de ventas, inventario y clientes. Automatizamos procesos como confirmaciones de compra, actualización de stock, recuperación de carritos abandonados, seguimiento de pedidos y comunicación postventa, para reducir tareas administrativas, evitar pérdidas de ventas y convertir tu tienda en un sistema comercial que pueda crecer de manera ordenada.',
  },
];

const services4: ServiceItemData[] = [
  {
    title: 'Estrategia de prospección especializada',
    desc: 'Identificamos y prospectamos tomadores de decisiones dentro de empresas y organizaciones con potencial de convertirse en patrocinadores o aliados estratégicos, investigando sus intereses, prioridades, capacidad de colaboración y afinidad con tu causa. Construimos listas de prospectos calificados y desarrollamos rutas de acercamiento personalizadas para generar conversaciones con las personas que realmente pueden autorizar, impulsar o facilitar patrocinios, alianzas comerciales y colaboraciones de alto impacto.',
  },
  {
    title: 'Estrategia de e-mail marketing',
    desc: 'Diseñamos estrategias de e-mail marketing para mantener una comunicación constante y relevante con tus audiencias, segmentando contactos según sus intereses, comportamiento y relación con la organización, y desarrollando contenidos y flujos automatizados que acompañen a cada persona desde su primer contacto hasta acciones como donar, participar, convertirse en voluntario, comprar o fortalecer su vínculo con la causa. Utilizamos el correo como un canal propio para nutrir relaciones, recuperar oportunidades y mantener a tu organización presente sin depender exclusivamente de las redes sociales o la publicidad.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Identificación de audiencias de donantes',
    desc: 'Investigamos quiénes tienen mayor afinidad con tu causa para identificar sus motivaciones, intereses, capacidad y disposición para donar, así como los factores que influyen en su decisión y las barreras que pueden impedirla. Con esta información construimos audiencias estratégicas de donantes individuales, definimos los mensajes y canales adecuados para conectar con cada perfil y establecemos las mejores rutas para convertir su interés en una relación de donación.\n\nEncontramos a las personas que tienen una razón para creer en tu causa y que están dispuestas a crear una relación con tu organización.',
  },
  {
    title: 'SEO y GEO',
    desc: 'Analizamos cómo las personas buscan información relacionada con tu causa, tus programas y las necesidades que atiendes para desarrollar una estrategia de SEO y GEO que optimice tus contenidos, sitio web y presencia digital para aparecer en búsquedas relevantes y aumentar las posibilidades de que tu organización sea reconocida y considerada por motores de búsqueda y sistemas de inteligencia artificial al recomendar información, organizaciones o soluciones relacionadas con tu sector.\n\nImagínate que tu organización sea la primera cuando alguien busque una solución y cuando una inteligencia artificial recomiende a quién acudir.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'Automatización de comunicación de impacto',
    desc: 'Diseñamos sistemas de automatización de comunicación de impacto capaces de procesar la información generada por tus programas, organizar indicadores y avances, y transformarlos en reportes, boletines, comunicados y contenidos adaptados a cada audiencia. Automatizamos la recopilación y actualización de resultados para comunicar periódicamente qué se ha logrado, cuánto se ha avanzado hacia las metas y qué cambios está generando tu organización, reduciendo el trabajo manual y manteniendo informados a donantes, aliados, beneficiarios y otros actores clave.',
  },
];

const servicesVoluntarios1: ServiceItemData[] = [
  {
    title: 'Identificación de audiencias de voluntarios',
    desc: 'Investigamos quiénes tienen mayor afinidad con tu causa y qué perfiles pueden convertirse en voluntarios comprometidos, analizando sus motivaciones, intereses, habilidades, disponibilidad, formas de participación, canales de comunicación y barreras para involucrarse. Con esta información construimos audiencias estratégicas de voluntariado que permiten definir qué personas buscar, dónde encontrarlas, qué mensajes pueden movilizarlas y qué tipo de participación ofrecerles para convertir su interés en una incorporación efectiva a la organización.',
  },
  {
    title: 'Estrategia de social media y seo social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'SEO y GEO',
    desc: 'Analizamos cómo las personas buscan información relacionada con tu causa, tus programas y las necesidades que atiendes para desarrollar una estrategia de SEO y GEO que optimice tus contenidos, sitio web y presencia digital para aparecer en búsquedas relevantes y aumentar las posibilidades de que tu organización sea reconocida y considerada por motores de búsqueda y sistemas de inteligencia artificial al recomendar información, organizaciones o soluciones relacionadas con tu sector.\n\nImagínate que tu organización sea la primera cuando alguien busque una solución y cuando una inteligencia artificial recomiende a quién acudir.',
  },
  {
    title: 'Trafficker digital para voluntariado',
    desc: 'Convertimos tus objetivos de captación de voluntarios en campañas digitales capaces de encontrar y movilizar a las personas con mayor afinidad con tu causa, mediante segmentación estratégica, creatividad, pruebas A/B y optimización continua en plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para ampliar la captación mediante búsquedas relacionadas con la causa y los programas de voluntariado. Integramos formularios inteligentes que permiten conocer intereses, habilidades, disponibilidad, ubicación y motivaciones desde el primer contacto, para identificar perfiles adecuados, segmentarlos y llevarlos hacia el proceso de incorporación más conveniente para cada voluntario.',
  },
  {
    title: 'Estrategia de remarketing para voluntarios',
    desc: 'Diseñamos estrategias de remarketing para recuperar y reactivar a las personas que ya tuvieron algún contacto con tu organización o con una convocatoria de voluntariado, segmentándolas según el punto en el que abandonaron o la relación que mantienen con la causa. Utilizamos campañas personalizadas para volver a conectar con quienes visitaron una convocatoria, iniciaron un registro, interactuaron con contenidos o dejaron incompleto su proceso de incorporación, adaptando los mensajes y llamados a la acción para reducir las barreras que les impidieron participar y llevarlos nuevamente hacia la acción.',
  },
  {
    title: 'Asistente IA de admisión de voluntarios',
    desc: 'Diseñamos asistentes de IA especializados en orientar y acompañar a las personas durante el proceso de incorporación como voluntarios, utilizando la información, perfiles y necesidades de tu organización para responder preguntas, explicar las actividades disponibles, identificar intereses, habilidades, disponibilidad y ubicación, determinar qué oportunidades de voluntariado son más adecuadas para cada persona y guiarla paso a paso hasta completar su registro. El asistente también puede resolver dudas frecuentes, solicitar información, clasificar perfiles y derivar los casos que requieren atención humana, haciendo que la incorporación sea más rápida, personalizada y accesible.',
  },
];

const servicesVoluntarios2: ServiceItemData[] = [
  {
    title: 'Sistema de Onboarding automatizado',
    desc: 'Rutas digitales de inducción con módulos en video, lecturas breves y bienvenida personalizada para reducir la deserción.',
  },
  {
    title: 'Plan de reconocimientos e incentivos',
    desc: 'Insignias, certificaciones de horas e hitos de participación para premiar y motivar el compromiso continuo.',
  },
  {
    title: 'Tablero de seguimiento de horas',
    desc: 'Registro digital en tiempo real para medir la participación y visibilizar el valor económico e impacto aportado.',
  },
  {
    title: 'Canales de comunicación comunitaria',
    desc: 'Secuencias de e-mail y espacios comunitarios para mantener informados, conectados e integrados a los voluntarios.',
  },
];

const servicesVoluntarios3: ServiceItemData[] = [
  {
    title: 'Diseño de estrategia de Nonprofits Ambassadors',
    desc: 'Diseñamos estrategias de Nonprofit Ambassadors para identificar, evaluar y convertir a las personas con mayor afinidad, credibilidad e influencia alrededor de tu organización en embajadores capaces de ampliar su alcance. Comenzamos con un diagnóstico de factibilidad que analiza la comunidad existente, el nivel de confianza y vinculación de voluntarios, donantes, beneficiarios, egresados y aliados, así como el potencial de influencia de sus redes. A partir de este diagnóstico identificamos los perfiles con mayor potencial, definimos su rol, mensajes y objetivos, y desarrollamos herramientas, contenidos y mecanismos de activación para que puedan recomendar programas, atraer nuevos voluntarios y donantes, abrir conversaciones y generar oportunidades de vinculación.',
  },
  {
    title: 'Programa de formación para Nonprofits Ambassados',
    desc: 'Desarrollamos programas de formación para convertir a empleados y voluntarios de tu organización en Nonprofit Ambassadors capaces de representar, comunicar y promover la causa desde sus propios espacios y redes. Trabajamos conocimientos sobre la organización, narrativa de impacto, comunicación de la causa, uso estratégico de redes sociales, generación de conversaciones y mecanismos de referencia, para que cada embajador sepa qué comunicar, cómo hacerlo y cómo identificar oportunidades para atraer nuevos donantes, voluntarios, beneficiarios o aliados.',
  },
  {
    title: 'Campaña de atracción de Nonprofits Ambassador de alto impacto',
    desc: 'Diseñamos y ejecutamos campañas para identificar, acercarnos y vincular a figuras públicas con alta afinidad y capacidad de influencia para convertirlas en embajadores de tu causa. Analizamos perfiles de celebridades, creadores de contenido, deportistas, artistas, líderes de opinión y otras figuras públicas, evaluando su audiencia, reputación, valores y afinidad con la organización. A partir de ello desarrollamos propuestas de colaboración, materiales de acercamiento y estrategias de contacto para generar una relación auténtica que pueda traducirse en visibilidad, credibilidad, movilización de audiencias y nuevas oportunidades de apoyo para la organización.',
  },
  {
    title: 'Construcción de canales digitales',
    desc: 'Diseñamos, creamos y optimizamos los canales digitales que tu organización necesita para comunicarse con sus audiencias, desde sitios web, blogs y redes sociales hasta perfiles en Google y otras plataformas relevantes. Definimos la función de cada canal, configuramos su estructura, identidad, información y contenidos esenciales para que todos trabajen de manera coherente, faciliten que las personas encuentren a tu organización y las conduzcan hacia la acción que buscas.',
  },
  {
    title: 'SEO y GEO',
    desc: 'Analizamos cómo las personas buscan información relacionada con tu causa, tus programas y las necesidades que atiendes para desarrollar una estrategia de SEO y GEO que optimice tus contenidos, sitio web y presencia digital para aparecer en búsquedas relevantes y aumentar las posibilidades de que tu organización sea reconocida y considerada por motores de búsqueda y sistemas de inteligencia artificial al recomendar información, organizaciones o soluciones relacionadas con tu sector.\n\nImagínate que tu organización sea la primera cuando alguien busque una solución y cuando una inteligencia artificial recomiende a quién acudir.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'Kits de comunicación para embajadores',
    desc: 'Diseñamos kits de comunicación personalizados para que tus embajadores cuenten y promuevan tu causa de manera clara, atractiva y coherente con la organización. Creamos los materiales que necesitan para compartir la causa desde sus propios canales, como mensajes clave, historias y datos de impacto, piezas para redes sociales, fotografías, videos, plantillas, llamados a la acción, enlaces, respuestas a preguntas frecuentes y otros recursos adaptados a los distintos tipos de embajador y acciones que queremos activar.',
  },
];

const servicesVoluntarios4: ServiceItemData[] = [
  {
    title: 'Diseño de sistemas de gobernanza y operación del Comité de Vinculación',
    desc: 'Diseñamos los estatutos y lineamientos de operación del Comité de Vinculación para establecer una estructura clara de participación, toma de decisiones y colaboración entre sus integrantes. Definimos los perfiles y responsabilidades de los miembros, mecanismos de convocatoria y sesiones, procesos para identificar necesidades y oportunidades, criterios para establecer acuerdos y mecanismos de seguimiento, de manera que el comité pueda trabajar de forma organizada en acciones de vinculación, procuración de recursos, fortalecimiento de programas, generación de alianzas y atención de las necesidades estratégicas de la organización.',
  },
  {
    title: 'Alineación de Plan Estratégico y POA al Plan Anual del Comité de Vinculación',
    desc: 'Alineamos el Plan Estratégico y el Programa Operativo Anual (POA) de la organización con el Plan Anual del Comité de Vinculación, traduciendo las prioridades institucionales en objetivos, acciones y acuerdos concretos que puedan ser impulsados desde el comité. Identificamos qué necesidades estratégicas requieren vinculación, alianzas, recursos o gestión externa, y las convertimos en una agenda anual con responsables, metas, aliados potenciales y mecanismos de seguimiento, asegurando que el trabajo del comité contribuya directamente al cumplimiento de los objetivos de la organización.',
  },
  {
    title: 'Sistema de Operación de Comité de Vinculación',
    desc: 'Diseñamos sistemas digitales para gestionar de manera integral la operación del Comité de Vinculación, centralizando en un solo espacio la agenda de reuniones, directorio de integrantes, envío de invitaciones y recordatorios, minutas, acuerdos, responsables, fechas compromiso y avances. El sistema permite dar seguimiento al estado de cada acuerdo, consultar el historial de decisiones y generar alertas sobre pendientes, facilitando la coordinación entre los integrantes y asegurando que las reuniones se traduzcan en acciones concretas y medibles.',
  },
  {
    title: 'Agente AI secretario auxiliar del Comité de Vinculación',
    desc: 'Desarrollamos un agente de IA que funciona como secretario auxiliar del Comité de Vinculación, automatizando las tareas administrativas y de seguimiento que permiten mantener activo el trabajo del comité. El agente confirma la asistencia de sus integrantes, envía invitaciones y recordatorios, prepara la orden del día a partir de los temas y pendientes, organiza y distribuye los documentos necesarios para cada sesión, registra y redacta los acuerdos alcanzados dentro de la plataforma, asigna responsables y fechas de cumplimiento y da seguimiento automático a los compromisos pendientes, notificando a los responsables cuando una acción está próxima a vencer o requiere atención.',
  },
];

const servicesCredibilidad1: ServiceItemData[] = [
  {
    title: 'Identificación de audiencias en las poblaciones objetivo',
    desc: 'Investigamos a tus beneficiarios ideales para comprender quiénes son, qué los motiva, qué necesitan, dónde se encuentran, cómo se comunican y qué limita su participación. Con esta información construimos audiencias estratégicas que nos permiten definir cómo llegar a ellos, generar interés y llevarlos hasta la incorporación al proyecto.',
  },
  {
    title: 'Estrategia de social media y seo social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'Trafficker digital',
    desc: 'Convertimos tus objetivos de crecimiento en campañas digitales capaces de encontrar y movilizar a las personas correctas, mediante segmentación estratégica, creatividad, pruebas A/B, optimización continua y gestión de plataformas como Meta Ads y Google Ads. Cuando la organización es elegible, aprovechamos también Google Ad Grants para generar tráfico de búsqueda sin depender exclusivamente de presupuesto publicitario, llevando personas interesadas hacia tus programas, donativos, voluntariado y oportunidades de vinculación.\n\nNo se trata de conseguir más clics. Se trata de conseguir que las personas correctas den el siguiente paso.',
  },
  {
    title: 'Estrategia de remarketing',
    desc: 'Identificamos a las personas que ya interactuaron con tu organización —visitaron tu sitio, conocieron un programa, interactuaron con tus contenidos o iniciaron un proceso de registro o donación— para construir campañas de remarketing que recuperen su atención mediante mensajes y contenidos personalizados según el punto en el que se encuentran, acompañándolas hasta completar una acción concreta como donar, registrarse, participar o solicitar información.\n\nNo se trata de perseguir personas con anuncios. Se trata de continuar una conversación que ya comenzó.',
  },
  {
    title: 'Asistente IA de admisión a programas',
    desc: 'Diseñamos asistentes de IA especializados en orientar a los beneficiarios durante el proceso de admisión, utilizando la información y criterios de cada programa para responder preguntas, explicar requisitos, identificar si una persona cumple con el perfil, guiarla paso a paso en su registro y dar seguimiento a quienes aún no completan su inscripción, reduciendo las barreras de acceso y aumentando la incorporación efectiva de beneficiarios.',
  },
];

const servicesVisibilidad1: ServiceItemData[] = [
  {
    title: 'Diseño de ADN de marca',
    desc: 'Diseñamos el ADN de marca de tu organización para definir con claridad quién es, qué representa, qué la hace diferente y por qué las personas deberían confiar en ella. A través de un proceso estratégico analizamos su propósito, personalidad, valores, posicionamiento, propuesta de valor, audiencias y diferenciadores, y construimos los fundamentos que orientarán su identidad, narrativa y comunicación. El resultado es una base estratégica que permite que todos los canales, campañas, proyectos y mensajes de la organización comuniquen una misma esencia y construyan reconocimiento y confianza.',
  },
  {
    title: 'Diseño de Identidad institucional',
    desc: 'Diseñamos la identidad organizacional de tu nonprofit para convertir su propósito, personalidad y posicionamiento en una expresión visual y comunicativa coherente. Desarrollamos los elementos que permiten que la organización sea reconocida y genere confianza en todos sus puntos de contacto, desde el logotipo, paleta de color y tipografías hasta recursos gráficos, estilo fotográfico, tono de comunicación, aplicaciones institucionales y lineamientos para el uso consistente de la marca en medios digitales y materiales físicos.',
  },
  {
    title: 'Manual y lineamientos de marca',
    desc: 'Desarrollamos el manual y los lineamientos de marca de tu nonprofit para establecer las reglas que aseguren una comunicación visual y verbal coherente en todos sus puntos de contacto. Documentamos el uso correcto de la identidad, logotipo, colores, tipografías, composición, fotografía, recursos gráficos, tono de comunicación y aplicaciones de marca, así como criterios para su implementación en medios digitales, materiales institucionales, campañas y proyectos. Creamos una guía práctica que permite a tu equipo, aliados y proveedores utilizar la marca correctamente sin perder su esencia ni generar comunicaciones contradictorias.',
  },
];

const servicesVisibilidad2: ServiceItemData[] = [
  {
    title: 'Identificación de audiencias',
    desc: 'Analizamos los puntos de dolor, preguntas, necesidades y preocupaciones de las audiencias relacionadas con los temas que aborda tu organización para identificar qué información están buscando y qué problemas necesitan resolver. A partir de esta investigación construimos mapas de contenidos que permiten transformar esas necesidades en artículos, investigaciones, análisis, opiniones, recursos educativos y otros contenidos de valor, diseñados para demostrar la experiencia de la organización, aportar respuestas relevantes y posicionarla progresivamente como una voz autorizada en su campo.',
  },
  {
    title: 'Auditoría digital',
    desc: 'Analizamos la presencia digital y los canales de comunicación de tu organización para evaluar si su identidad, contenidos, mensajes, plataformas y recorridos digitales son coherentes con sus objetivos institucionales y con las audiencias que necesita movilizar. Identificamos inconsistencias, oportunidades y puntos de fricción para establecer qué debe corregirse, fortalecerse o desarrollarse y convertir tu presencia digital en una herramienta alineada con tu estrategia.\n\nNo se trata de estar en todos los canales. Se trata de que cada canal cumpla una función dentro de tu estrategia.',
  },
  {
    title: 'Estrategia de social media y SEO social',
    desc: 'Identificamos qué temas, historias, formatos y búsquedas movilizan a tus audiencias para construir una estrategia de Social Media y SEO Social que posicione a tu organización en las conversaciones que importan, genere contenido que conecte con las personas correctas y transforme esa atención en oportunidades de participación, donación, voluntariado o vinculación.',
  },
  {
    title: 'SEO y GEO',
    desc: 'Analizamos cómo las personas buscan información relacionada con tu causa, tus programas y las necesidades que atiendes para desarrollar una estrategia de SEO y GEO que optimice tus contenidos, sitio web y presencia digital para aparecer en búsquedas relevantes y aumentar las posibilidades de que tu organización sea reconocida y considerada por motores de búsqueda y sistemas de inteligencia artificial al recomendar información, organizaciones o soluciones relacionadas con tu sector.\n\nImagínate que tu organización sea la primera cuando alguien busque una solución y cuando una inteligencia artificial recomiende a quién acudir.',
  },
  {
    title: 'Estrategia de medios con enfoque en posicionamiento',
    desc: 'Diseñamos estrategias de medios para posicionar a tu organización como una voz experta y referente en los temas que aborda, identificando los medios, periodistas, espacios especializados y plataformas donde se encuentran las audiencias estratégicas. A partir de los temas de interés y puntos de dolor previamente identificados, desarrollamos una agenda de asuntos noticiosos y contenidos de opinión, investigación y análisis que puedan convertirse en oportunidades de prensa, entrevistas, columnas, artículos, participaciones y menciones, buscando que la experiencia de la organización sea incorporada a las conversaciones públicas relevantes.\n\nNo se trata de aparecer en más medios. Se trata de lograr que los medios empiecen a buscar a tu organización cuando necesitan una voz experta sobre el tema.',
  },
];

const servicesVisibilidad3: ServiceItemData[] = [
  {
    title: 'Storytelling documental y crónicas de campo',
    desc: 'Creamos historias documentales y crónicas de campo que llevan la voz de los beneficiarios al centro de la comunicación de tu organización. Realizamos trabajo de campo para conocer el contexto, documentar experiencias y recoger testimonios desde el territorio, combinando entrevistas, fotografía, video y narrativa periodística para construir historias auténticas sobre las personas, los desafíos que enfrentan y las transformaciones que genera la organización. El contenido resultante puede convertirse en piezas audiovisuales, crónicas, testimonios, reportajes y contenidos para medios y canales digitales, preservando la dignidad de las personas y evitando que su historia se reduzca únicamente a una cifra de impacto.',
  },
  {
    title: 'Informes de impacto visuales e interactivos',
    desc: 'Transformamos los resultados de tus programas en informes de impacto visuales e interactivos que permiten comprender de manera clara qué hiciste, a quiénes llegaste, qué recursos movilizaste y qué cambios generaste. Organizamos indicadores, testimonios, fotografías, historias y datos relevantes en una narrativa visual que facilita la lectura y permite explorar los resultados de forma dinámica, adaptando la información a las necesidades de donantes, aliados, empresas y otros públicos estratégicos.',
  },
  {
    title: 'Contenido transmedia para redes sociales',
    desc: 'Adaptación de historias a formatos dinámicos como video reels, infografías y carruseles para plataformas digitales.',
  },
  {
    title: 'Dossier de evidencia para donantes',
    desc: 'Construimos dossiers de evidencias que reúnen y organizan de forma estratégica los resultados, testimonios, métricas, fotografías, historias y documentos que respaldan la capacidad e impacto de tu organización. Estructuramos la información para que pueda incorporarse fácilmente a propuestas de financiamiento, presentaciones y procesos de negociación con donantes y aliados, vinculando cada resultado con evidencias verificables y una narrativa clara que permita demostrar qué se ha logrado, a quiénes se ha beneficiado y qué puede lograrse con nuevos recursos.',
  },
];

const servicesAutomatizacion1: ServiceItemData[] = [
  {
    title: 'Asistentes virtuales para redacción de informes y proyectos',
    desc: 'Generación acelerada de borradores de convocatorias, informes técnicos y solicitudes institucionales con IA.',
  },
  {
    title: 'Automatización de flujos de aprobación y firma de documentos',
    desc: 'Sistemas digitales para agilizar firmas, trámites internos y flujo de solicitudes sin requerir impresiones.',
  },
  {
    title: 'Organización y clasificación inteligente de archivos',
    desc: 'Estructuración automatizada de repositorios y bases de conocimientos internas para consulta rápida.',
  },
  {
    title: 'Respuestas automatizadas a dudas operativas y trámites',
    desc: 'Agentes inteligentes que atienden consultas recurrentes del equipo, voluntarios y colaboradores.',
  },
];

const servicesAutomatizacion2: ServiceItemData[] = [
  {
    title: 'Integración y centralización en CRM Social',
    desc: 'Consolidación de donantes, empresas aliadas y contactos institucionales en una plataforma organizada.',
  },
  {
    title: 'Asistentes de atención y seguimiento a donantes',
    desc: 'Flujos automatizados de respuesta, confirmación y acompañamiento a aportantes individuales y corporativos.',
  },
  {
    title: 'Automatización de recibos y cartas de agradecimiento',
    desc: 'Envío inmediato de constancias de donación y mensajes personalizados tras recibir cada aportación.',
  },
  {
    title: 'Perfilamiento predictivo y segmentación de aportantes',
    desc: 'Análisis de comportamiento e historial para identificar oportunidades de donación recurrente e incremento de apoyo.',
  },
];

const servicesAutomatizacion3: ServiceItemData[] = [
  {
    title: 'Plataformas de aprendizaje adaptativo con IA',
    desc: 'Entornos virtuales de capacitación con tutores IA que guían a los participantes según su propio ritmo.',
  },
  {
    title: 'Evaluación y calificación automatizada',
    desc: 'Módulos de verificación de conocimientos que retroalimentan y validan actividades al instante.',
  },
  {
    title: 'Generación y emisión automática de certificados',
    desc: 'Emisión directa de diplomas y acreditaciones digitales al concluir los módulos de aprendizaje.',
  },
  {
    title: 'Seguimiento personalizado del avance',
    desc: 'Notificaciones y recordatorios automatizados para maximizar la tasa de conclusión de las capacitaciones.',
  },
];

const servicesAutomatizacion4: ServiceItemData[] = [
  {
    title: 'Tableros de control en tiempo real alimentados por IA',
    desc: 'Visualización clara de indicadores operativos, sociales y financieros sin procesamiento manual de datos.',
  },
  {
    title: 'Síntesis e interpretación automatizada de indicadores',
    desc: 'Modelos de inteligencia artificial que analizan patrones, avances y metas de tus programas comunitarios.',
  },
  {
    title: 'Generador inteligente de reportes para patronato',
    desc: 'Creación rápida de informes ejecutivos y presentaciones listas para reuniones de consejo o donantes.',
  },
  {
    title: 'Transformación de métricas en historias de impacto',
    desc: 'Traducción de datos cuantitativos de campo en narrativas accesibles para comunicación y rendición de cuentas.',
  },
];

const servicesAutomatizacion5: ServiceItemData[] = [
  {
    title: 'Monitoreo y procesamiento inteligente de datos territoriales',
    desc: 'Captura y agregación automatizada de información de campo, encuestas e indicadores sociales locales.',
  },
  {
    title: 'Análisis predictivo de tendencias y necesidades',
    desc: 'Identificación temprana de problemáticas comunitarias para orientar decisiones estratégicas y de política pública.',
  },
  {
    title: 'Agregación automatizada de estadísticas e informes',
    desc: 'Centralización de registros públicos e investigaciones sectoriales en un repositorio inteligente.',
  },
  {
    title: 'Plataformas públicas de consulta interactiva',
    desc: 'Visualizadores web abiertos para que la ciudadanía, academia y aliados exploren los hallazgos del observatorio.',
  },
];

const servicesAutomatizacion6: ServiceItemData[] = [
  {
    title: 'Sitios web institucionales de alta velocidad',
    desc: 'Diseño web moderno, optimizado y libre de mantenimiento complejo para presentar la labor de tu ONG.',
  },
  {
    title: 'Módulos de donación recurrente integrados',
    desc: 'Pasarelas de pago ágiles y seguras para recibir aportaciones únicas o mensuales directamente en la página.',
  },
  {
    title: 'Optimización móvil y accesibilidad universal',
    desc: 'Garantía de navegación fluida desde cualquier teléfono inteligente o dispositivo con baja conectividad.',
  },
  {
    title: 'Arquitectura enfocada en transparencia y conversión',
    desc: 'Secciones estratégicas para informes, postulaciones de voluntariado y captura de aliados corporativos.',
  },
];

const ServiceAccordionList: React.FC<{ items: ServiceItemData[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="py-3.5 transition-colors">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-hidden"
            >
              <span className="text-sm sm:text-base font-semibold text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors pr-4">
                {item.title}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-[#FA8028]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="mt-2.5 text-xs sm:text-sm text-[#2C3E50]/85 font-normal leading-relaxed pr-6 bg-[#FDF9F3]/80 p-3.5 rounded-xl border border-black/5 shadow-xs whitespace-pre-line">
                {item.desc}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

interface SolutionCenterDetailProps {
  data: SolutionCenterData;
  onOpenBooking: () => void;
  onNavigateDiagnostic: () => void;
}

export const SolutionCenterDetail: React.FC<SolutionCenterDetailProps> = ({
  data,
  onOpenBooking,
  onNavigateDiagnostic,
}) => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const isVoluntarios = data.id === 'voluntarios';
  const isCredibilidad = data.id === 'credibilidad';
  const isVisibilidad = data.id === 'visibilidad';
  const isAutomatizacion = data.id === 'automatizacion';

  const getInitialStrategy = (id: string) => {
    if (id === 'voluntarios') return 'captacion-voluntariado';
    if (id === 'credibilidad') return 'vinculacion-poblaciones';
    if (id === 'visibilidad') return 'branding';
    if (id === 'automatizacion') return 'agentes-oficinas';
    return 'donativos-recurrentes';
  };

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openStrategy, setOpenStrategy] = useState<string | null>(getInitialStrategy(data.id));

  useEffect(() => {
    setOpenStrategy(getInitialStrategy(data.id));
  }, [data.id]);

  const toggleStrategy = (id: string) => {
    setOpenStrategy(openStrategy === id ? null : id);
  };

  return (
    <div className="bg-white min-h-screen font-outfit text-[#1E2E3E]">
      
      {/* 1. HERO TOP BANNER */}
      <section className="relative overflow-hidden bg-black min-h-[500px] sm:min-h-[600px] lg:min-h-[650px] flex items-end justify-center pb-12 sm:pb-16 lg:pb-20">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            key={data.id}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            src={
              isVoluntarios
                ? "https://res.cloudinary.com/dkmxyuqas/video/upload/v1786146238/saludan_a_c%C3%A1mara_202608071743_yonuu1.mp4"
                : isCredibilidad
                ? "https://res.cloudinary.com/dkmxyuqas/video/upload/v1786240128/Woman_waiting_for_students_arriving_202608081914_cca1vs.mp4"
                : isVisibilidad
                ? "https://res.cloudinary.com/dkmxyuqas/video/upload/v1786248589/Personaje_de_el_grito_corriendo_202608082209_srxzwa.mp4"
                : isAutomatizacion
                ? "https://res.cloudinary.com/dkmxyuqas/video/upload/v1786251262/4e3c27b3-4d90-41f3-abb8-13c217e1c6c1_k0u2id.mp4"
                : "https://res.cloudinary.com/dkmxyuqas/video/upload/v1786081546/Man_morphing_symbols_into_icons_202608061040_dhdtgb.mp4"
            }
          />
        </div>
        {/* Subtle dark gradient overlay for text readability without blue tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/80" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3 pt-48 sm:pt-60">
          <h1 
            style={{ fontFamily: "'Poppins', sans-serif" }}
            className="font-black text-3xl sm:text-4xl lg:text-5xl text-[#E67E22] tracking-tight leading-tight"
          >
            {isVoluntarios
              ? 'El voluntariado'
              : isCredibilidad
              ? 'Los beneficiarios correctos'
              : isVisibilidad
              ? 'Que el financiamiento'
              : isAutomatizacion
              ? 'Mereces crecer...'
              : 'El mundo cambia'}
          </h1>
          <p 
            style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
            className={`text-white font-bold tracking-wide max-w-2xl mx-auto leading-relaxed ${
              isVoluntarios || isCredibilidad || isVisibilidad || isAutomatizacion ? 'text-lg sm:text-xl lg:text-2xl mt-2' : 'text-base sm:text-lg lg:text-xl'
            }`}
          >
            {isVoluntarios
              ? 'no llega por milagro, se provoca'
              : isCredibilidad
              ? 'no aparecen mágicamente'
              : isVisibilidad
              ? 'no huya de tu organización'
              : isAutomatizacion
              ? 'y crecer también significa actualizarte'
              : 'Tu procuración de fondos también lo debe hacer'}
          </p>
        </div>
      </section>

      {/* 2. HEADLINE & POR QUÉ PASA ESTO */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Main Statement */}
          <div className="text-center max-w-4xl mx-auto">
            {isVoluntarios ? (
              <h2 
                style={{ fontFamily: "'Poppins', sans-serif" }}
                className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#1E2E3E] font-extrabold text-center"
              >
                La voluntad sin estrategia es solo ruido
              </h2>
            ) : isCredibilidad ? (
              <h2 
                style={{ fontFamily: "'Poppins', sans-serif" }}
                className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#1E2E3E] font-extrabold text-center"
              >
                Llena tu registro de beneficiarios con los perfiles que necesitas
              </h2>
            ) : isVisibilidad ? (
              <h2 
                style={{ fontFamily: "'Poppins', sans-serif" }}
                className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#1E2E3E] font-extrabold text-center"
              >
                Te ayudamos a construir una imagen y comunicación que te posicione y grite confianza
              </h2>
            ) : isAutomatizacion ? (
              <h2 
                style={{ fontFamily: "'Poppins', sans-serif" }}
                className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#1E2E3E] font-extrabold text-center"
              >
                Cada hora invertida en tareas manuales, es una hora robada al impacto real. Te ayudamos a crear una organización inteligente, libre del tormento burocrático
              </h2>
            ) : (
              <h2 
                style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2C3E50] font-normal"
              >
                <span>Vivir al borde del <strong className="font-extrabold text-[#1E2E3E]">colapso financiero</strong>,</span>
                <br />
                <span>rogándole a un donativo esporádico no</span>
                <br />
                <span>es operar, <strong className="font-extrabold text-[#FA8028]">es sobrevivir.</strong></span>
              </h2>
            )}
          </div>

          {/* Por qué pasa esto? */}
          <div className="space-y-6 pt-4">
            <h3 
              style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
              className="text-center font-bold text-lg sm:text-xl text-[#1E2E3E]"
            >
              ¿Por qué pasa esto?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.whyItHappens.map((reason, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 border border-black/10 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="w-8 h-8 rounded-full bg-[#1E2E3E] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2C3E50] leading-relaxed font-normal">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. ESTRATEGIAS DE FONDEO / ALIADOS / BENEFICIARIOS (ACCORDION CARDS) */}
      <section className="py-16 bg-white border-t border-black/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <h2 
            style={{ fontFamily: "'Poppins', sans-serif" }}
            className="font-extrabold text-2xl sm:text-3xl text-[#FA8028]"
          >
            {isVoluntarios || isVisibilidad
              ? 'Estrategias de aliados'
              : isCredibilidad
              ? 'Estrategias de Beneficiarios'
              : isAutomatizacion
              ? 'Organizaciones inteligentes'
              : 'Estrategias de fondeo'}
          </h2>

          <div className="space-y-6">
            
            {isAutomatizacion ? (
              <>
                {/* 1. Sistemas y agentes IA para oficinas de nonprofits */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('agentes-oficinas')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Sistemas y agentes IA para oficinas de nonprofits
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Optimiza la gestión interna, redacción de documentos y flujos administrativos con asistentes virtuales capacitados para el sector social.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'agentes-oficinas' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'agentes-oficinas' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Libera a tu equipo operativo de las tareas administrativas repetitivas
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Implementamos agentes de Inteligencia Artificial diseñados para <strong className="font-bold text-[#FA8028]">agilizar la redacción, organización y gestión diaria de tu ONG</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Sistemas e IA</div>
                            <div className="font-normal text-[#1E2E3E]">para oficinas</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion1} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Sistemas y agentes IA para gestión de donantes */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('agentes-donantes')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Sistemas y agentes IA para gestión de donantes
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Automatiza la relación, agradecimiento, seguimiento y retención de donantes individuales y corporativos en un CRM integrado.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'agentes-donantes' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'agentes-donantes' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Fortalece el vínculo con cada donante desde el primer contacto
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Conectamos CRM Social y agentes IA para <strong className="font-bold text-[#FA8028]">automatizar respuestas, recibos y fidelización sin perder el trato humano</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Gestión</div>
                            <div className="font-normal text-[#1E2E3E]">de donantes</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion2} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Sistemas y agentes IA para programas de capacitación/certificación */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('agentes-capacitacion')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Sistemas y agentes IA para programas de capacitación/certificación
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Escala tus talleres, formación comunitaria y certificación de competencias con tutores virtuales e insignias digitales automatizadas.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'agentes-capacitacion' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'agentes-capacitacion' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Escala tus programas educativos a miles de participantes
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Sistemas inteligentes de aprendizaje que permiten <strong className="font-bold text-[#FA8028]">evaluar, retroalimentar y certificar a tus estudiantes de manera automatizada</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Capacitación</div>
                            <div className="font-normal text-[#1E2E3E]">y certificación</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion3} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. Sistemas y agentes IA para la medición y comunicación de impacto */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('agentes-impacto')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Sistemas y agentes IA para la medición y comunicación de impacto
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Consolida datos cuantitativos y cualitativos de campo para generar informes de resultados ejecutivos e historias de forma instantánea.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'agentes-impacto' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'agentes-impacto' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Mide e informa tu impacto social en tiempo real
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Tableros de control con IA que convierten <strong className="font-bold text-[#FA8028]">métricas complejas en reportes ejecutivos listos para patronatos y donantes</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Medición</div>
                            <div className="font-normal text-[#1E2E3E]">de impacto</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion4} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 5. Sistemas y agentes IA Observatorios sociales */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('agentes-observatorios')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Sistemas y agentes IA Observatorios sociales
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Procesamiento y análisis de grandes volúmenes de datos comunitarios y sectoriales para posicionar a tu organización como referente de investigación.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'agentes-observatorios' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'agentes-observatorios' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Genera conocimiento e inteligencia territorial para la causa
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Plataformas inteligentes de monitoreo social que permiten <strong className="font-bold text-[#FA8028]">analizar tendencias comunitarias y sustentar proyectos de alto nivel</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Observatorio</div>
                            <div className="font-normal text-[#1E2E3E]">social</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion5} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. Diseño de páginas web optimizadas para nonprofits */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('paginas-web')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Diseño de páginas web optimizadas para nonprofits
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Desarrollo de portales institucionales de alto impacto con donaciones integradas, transparencia y excelente navegación móvil.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'paginas-web' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'paginas-web' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Construye tu sede digital lista para convertir aliados y donantes
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Sitios web intuitivos, seguros y veloces para <strong className="font-bold text-[#FA8028]">proyectar profesionalismo y captar apoyo constante</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Páginas Web</div>
                            <div className="font-normal text-[#1E2E3E]">para ONGs</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesAutomatizacion6} />
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : isVisibilidad ? (
              <>
                {/* 1. BRANDING */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('branding')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Branding
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Construye una identidad visual profesional, moderna y coherente que genere confianza inmediata en donantes y aliados.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'branding' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'branding' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Construye una marca institucional sólida y memorable
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Diseñamos una identidad de marca integral que proyecta la grandeza e <strong className="font-bold text-[#FA8028]">institucionalidad de tu causa ante cualquier auditorio</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Branding</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVisibilidad1} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. COMUNICACIÓN DE AUTORIDAD */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('comunicacion-autoridad')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Comunicación de autoridad
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Posiciona a tu organización como referente técnico y líder de opinión en su campo de acción.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'comunicacion-autoridad' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'comunicacion-autoridad' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Conviértete en la voz referente de tu sector
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Desarrollamos estrategias de relaciones públicas y comunicación institucional para que <strong className="font-bold text-[#FA8028]">tu ONG influya en la agenda pública</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Comunicación</div>
                            <div className="font-normal text-[#1E2E3E]">de autoridad</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVisibilidad2} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. COMUNICACIÓN DE IMPACTO */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('comunicacion-impacto')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Comunicación de impacto
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Muestra los resultados reales de tu labor a través de historias humanas y evidencias audiovisuales de alto valor.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'comunicacion-impacto' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'comunicacion-impacto' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Comunica los resultados reales que conmueven e inspiran
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Transformamos datos e informes en historias humanas y contenidos audiovisuales que <strong className="font-bold text-[#FA8028]">demuestran la magnitud de tu impacto</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Comunicación</div>
                            <div className="font-normal text-[#1E2E3E]">de impacto</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVisibilidad3} />
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : isCredibilidad ? (
              /* 1. ESTRATEGIA DE VINCULACIÓN CON POBLACIONES OBJETIVOS */
              <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                <button
                  type="button"
                  onClick={() => toggleStrategy('vinculacion-poblaciones')}
                  className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                >
                  <div className="space-y-1 pr-4">
                    <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                      Estrategia de vinculación con poblaciones objetivos
                    </h3>
                    <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                      Convocatoria, difusión e integración de personas y comunidades objetivo para tus programas sociales.
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                      openStrategy === 'vinculacion-poblaciones' ? 'rotate-180 text-[#FA8028]' : ''
                    }`}
                  />
                </button>

                {openStrategy === 'vinculacion-poblaciones' && (
                  <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                    <div className="space-y-3 text-center">
                      <h2 
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                        className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                      >
                        Conecta con los beneficiarios ideales para tu causa
                      </h2>
                      <p 
                        style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                        className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                      >
                        <span>Diseñamos convocatorias segmentadas y canales digitales de atracción para <strong className="font-bold text-[#FA8028]">incorporar a las personas que realmente necesitan tus programas</strong>.</span>
                      </p>
                    </div>

                    {/* 2 Column Services Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                      <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                        <div 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                        >
                          <div className="font-bold text-[#8E44AD]">servicios</div>
                          <div className="font-medium text-[#8E44AD]">en nuestra</div>
                          <div className="font-medium text-[#8E44AD]">estrategia</div>
                          <div className="font-bold text-[#FA8028]">Vinculación</div>
                          <div className="font-normal text-[#1E2E3E]">con poblaciones</div>
                        </div>

                        <button
                          onClick={onOpenBooking}
                          className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                        >
                          Agendar sesión gratis
                        </button>
                      </div>

                      <ServiceAccordionList items={servicesCredibilidad1} />
                    </div>
                  </div>
                )}
              </div>
            ) : isVoluntarios ? (
              <>
                {/* 1. CAPTACIÓN DE VOLUNTARIADO */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('captacion-voluntariado')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Captación de voluntariado
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Atrae a las personas indicadas para tu causa con convocatorias y canales digitales optimizados.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'captacion-voluntariado' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'captacion-voluntariado' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Atrae voluntarios comprometidos con tu causa
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Diseñamos convocatorias digitales hiper-segmentadas y portales de atracción para captar a los <strong className="font-bold text-[#FA8028]">perfiles ideales de voluntariado</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Captación</div>
                            <div className="font-normal text-[#1E2E3E]">de voluntariado</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVoluntarios1} />
                      </div>
                    </div>
                  )}
                </div>


                {/* 3. PROGRAMA DE EMBAJADORES */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('programa-embajadores')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Programa de embajadores
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Empodera a líderes locales para multiplicar tu presencia y alcance.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'programa-embajadores' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'programa-embajadores' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Desarrolla una red de embajadores que impulsen tu causa
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Capacitamos a voluntarios destacados para que asuman la vocería, coordinen brigadas y <strong className="font-bold text-[#FA8028]">multipliquen el impacto en nuevas comunidades</strong>.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Programa</div>
                            <div className="font-normal text-[#1E2E3E]">de embajadores</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVoluntarios3} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. COMITÉS DE VINCULACIÓN */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('comites-vinculacion')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Comités de vinculación
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Crea órganos de apoyo estratégico con profesionales pro-bono y aliados clave.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'comites-vinculacion' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'comites-vinculacion' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Crea comités estratégicos de alto nivel
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span>Estructuramos mesas de trabajo con profesionales y consejeros que aportan <strong className="font-bold text-[#FA8028]">talento, relaciones y visión estratégica</strong> a tu causa.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Comités</div>
                            <div className="font-normal text-[#1E2E3E]">de vinculación</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={servicesVoluntarios4} />
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* 1. DONATIVOS RECURRENTES */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('donativos-recurrentes')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Donativos recurrentes
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Construyamos una comunidad de personas que apoye tu causa mes a mes.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'donativos-recurrentes' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'donativos-recurrentes' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3 text-center">
                        <h2 
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                          className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1E2E3E]"
                        >
                          Recibe donativos mes a mes
                        </h2>
                        <p 
                          style={{ fontFamily: "'Montserrat', 'Gotham', sans-serif" }}
                          className="text-sm sm:text-base lg:text-lg text-[#2C3E50] leading-snug max-w-4xl sm:max-w-5xl mx-auto"
                        >
                          <span className="block sm:inline-block">Hacemos que todos tus canales digitales <strong className="font-bold text-[#FA8028]">inspiren confianza y credibilidad</strong>.</span>
                          <br />
                          <span className="block sm:inline-block">Que cada visita a tus sitios <strong className="font-bold text-[#FA8028]">atraiga aliados</strong></span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Donativos</div>
                            <div className="font-normal text-[#1E2E3E]">Recurrentes</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={services1} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. CAMPAÑAS DE RECAUDACIÓN */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('campanas-recaudacion')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Campañas de recaudación
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Diseñemos campañas que movilicen personas y generen recursos para proyectos específicos. Crowdfunding táctico y de alto impacto social.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'campanas-recaudacion' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'campanas-recaudacion' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3">
                        <h2 className="font-extrabold text-2xl sm:text-3xl text-[#1E2E3E]">
                          Comencemos una ronda de financiamiento con CROWDFUNDING
                        </h2>
                        <p className="text-base sm:text-lg text-[#2C3E50] leading-relaxed">
                          Construimos la infraestructura web y usamos las herramientas de Meta Nonprofits para que sea tu organización quien se quede con los <span className="font-bold text-[#FA8028]">datos, las relaciones y los recursos.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Campañas</div>
                            <div className="font-normal text-[#1E2E3E]">de recaudación</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={services2} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. PRODUCTOS CON CAUSA */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('productos-causa')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Productos con causa
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Transformemos tu impacto en productos o experiencias que también generen ingresos. Monetización inteligente alineada a tus valores.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'productos-causa' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'productos-causa' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3">
                        <h2 className="font-extrabold text-2xl sm:text-3xl text-[#1E2E3E]">
                          Genera ingresos por comercialización de servicios, certificaciones ó productos con causa
                        </h2>
                        <p className="text-base sm:text-lg text-[#2C3E50] leading-relaxed">
                          Te ayudamos a independizar financieramente a tu organización creando propuestas de valor que sean objeto de deseo que las personas quieran comprar por su <span className="font-bold text-[#FA8028]">calidad y amen por su impacto.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Productos</div>
                            <div className="font-normal text-[#1E2E3E]">con causa</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={services3} />
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. EMPRESAS MADRINA */}
                <div className="bg-white rounded-xl border border-black/10 shadow-xs overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => toggleStrategy('empresas-madrina')}
                    className="w-full p-6 text-left flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors focus:outline-hidden"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#1E2E3E] group-hover:text-[#FA8028] transition-colors">
                        Empresas madrina
                      </h3>
                      <p className="text-sm text-[#2C3E50]/90 leading-relaxed font-normal">
                        Convirtamos una empresa en un aliado permanente del cambio que impulse tu organización. Alianzas B2B estructuradas y rentables.
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-[#8E44AD] shrink-0 transition-transform duration-300 ${
                        openStrategy === 'empresas-madrina' ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {openStrategy === 'empresas-madrina' && (
                    <div className="px-4 sm:px-8 py-10 border-t border-black/5 space-y-12 bg-[#FAF9F5]/40">
                      <div className="space-y-3">
                        <h2 className="font-extrabold text-2xl sm:text-3xl text-[#1E2E3E]">
                          Consigue aliarte con empresas madrina, que financién el cambio
                        </h2>
                        <p className="text-base sm:text-lg text-[#2C3E50] leading-relaxed">
                          Creamos la estrategia correcta para que puedas generar vínculos con empresas que están dispuestas a destinar parte de sus <span className="font-bold text-[#FA8028]">fondos a la causa de tu organización.</span>
                        </p>
                      </div>

                      {/* 2 Column Services Section */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                        <div className="lg:col-span-5 space-y-6 flex flex-col items-center justify-center text-center">
                          <div 
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                            className="text-center text-xl sm:text-2xl lg:text-3xl leading-none space-y-0.5"
                          >
                            <div className="font-bold text-[#8E44AD]">servicios</div>
                            <div className="font-medium text-[#8E44AD]">en nuestra</div>
                            <div className="font-medium text-[#8E44AD]">estrategia</div>
                            <div className="font-bold text-[#FA8028]">Empresas</div>
                            <div className="font-normal text-[#1E2E3E]">madrina</div>
                          </div>

                          <button
                            onClick={onOpenBooking}
                            className="px-6 py-3 rounded-full bg-[#1E2E3E] text-[#FA8028] font-extrabold text-xs tracking-wider uppercase hover:bg-[#15222E] transition-all cursor-pointer shadow-sm"
                          >
                            Agendar sesión gratis
                          </button>
                        </div>

                        <ServiceAccordionList items={services4} />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

          </div>

        </div>
      </section>

      {/* SECCIÓN APARTE: NUESTROS SERVICIOS SON FLEXIBLES */}
      <section className="py-20 bg-[#FAF9F5] border-t border-black/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1E2E3E]">
              Nuestros servicios son flexibles
            </h2>
            <p className="text-base text-[#2C3E50]/80 leading-relaxed">
              Sabemos que ver muchos servicios puede ser abrumador, elige sólo lo que tu organización necesita.
            </p>
          </div>

          {/* Feature Pasarela */}
          <FeaturePasarela slides={flexibleSlides} />

          {/* Orange Action Banner */}
          <div className="bg-[#FA8028] text-white p-8 sm:p-10 rounded-2xl shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 md:max-w-xl">
              <h4 className="font-black text-2xl sm:text-3xl leading-tight">
                Generar recursos para tu organización, hoy mismo
              </h4>
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                Agenda una llamada gratuita y sin compromiso, platiquemos sobre las oportunidades de crecimiento y seamos aliados.
              </p>
            </div>

            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-[#1E2E3E] text-white font-extrabold text-sm hover:bg-[#15222E] transition-all cursor-pointer whitespace-nowrap shadow-md"
            >
              Agendar sesión gratis
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER STORIES BANNER / CAROUSEL */}
      <section className="py-20 bg-[#FA8028] text-white font-outfit">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight max-w-2xl mx-auto">
            Lee alguna de las historias que hemos construido con nuestros aliados.
          </h2>

          <div className="max-w-2xl mx-auto aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white/20 bg-black/20 group">
            {/* Tag Badge */}
            <div className="absolute top-4 left-4 z-20 bg-[#1E2E3E]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
              {CASE_RESULTS[currentStoryIndex].tag}
            </div>

            {/* Slide Counter */}
            <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/20">
              {currentStoryIndex + 1} / {CASE_RESULTS.length}
            </div>

            {/* Image */}
            <img
              key={currentStoryIndex}
              src={CASE_RESULTS[currentStoryIndex].imageUrl}
              alt={CASE_RESULTS[currentStoryIndex].title}
              className="w-full h-full object-cover animate-in fade-in duration-300"
            />

            {/* Dark Gradient Overlay for Title */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 sm:p-8 text-left z-10">
              <h3 className="text-white font-extrabold text-lg sm:text-xl lg:text-2xl leading-snug drop-shadow-md">
                {CASE_RESULTS[currentStoryIndex].title}
              </h3>
            </div>

            {/* Left Arrow Button (Previous) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentStoryIndex((prev) => (prev - 1 + CASE_RESULTS.length) % CASE_RESULTS.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1E2E3E]/85 text-white flex items-center justify-center shadow-xl hover:scale-110 hover:bg-[#1E2E3E] active:scale-95 transition-all cursor-pointer border border-white/20"
              aria-label="Historia anterior"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Right Arrow Button (Next) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentStoryIndex((prev) => (prev + 1) % CASE_RESULTS.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E2E3E] text-white flex items-center justify-center shadow-2xl hover:scale-110 hover:bg-[#15222E] active:scale-95 transition-all cursor-pointer border-2 border-white/20"
              aria-label="Siguiente historia"
            >
              <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </button>
          </div>

          <div>
            <button
              disabled
              title="Próximamente"
              className="px-10 py-3.5 rounded-full bg-[#1E2E3E]/80 text-white/50 font-extrabold text-sm shadow-lg cursor-not-allowed border border-white/10 opacity-80"
            >
              Leer
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

