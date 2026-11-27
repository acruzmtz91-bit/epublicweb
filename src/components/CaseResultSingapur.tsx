import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Handshake,
  MapPin,
  Megaphone,
  Newspaper,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';

interface CaseResultSingapurProps {
  onBack: () => void;
  onOpenBooking: () => void;
}

interface StrategyStep {
  number: string;
  id: string;
  title: string;
  whatWasDone: string;
  whyItWorked: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HERO_IMAGE_URL =
  'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786567326/copy_of_img-20230915-wa0053_uwus0r.jpg';

const KEY_METRICS = [
  {
    value: '$1,500,000.00',
    label: 'Monto recaudado (MXN)',
    detail: 'Recaudados en patrocinios, donativos y alianzas estratégicas.',
    icon: Wallet,
  },
  {
    value: 'Singapur 2023',
    label: 'Sede Mundial',
    detail:
      '18.ª Edition of the World Finals Aramco F1 in Schools, celebrada del 10 al 13 de septiembre de 2023 en Resorts World Sentosa, Singapur.',
    icon: Award,
  },
  {
    value: '30',
    label: 'Donantes y aliados',
    detail: 'Empresas, instituciones y aliados estratégicos sumados a la causa.',
    icon: Handshake,
  },
  {
    value: '20',
    label: 'Semanas de campaña',
    detail: 'Ejecución disciplinada paso a paso desde cero hasta el cierre de meta.',
    icon: Calendar,
  },
];

const OBSTACLES = [
  {
    number: '01',
    title: 'La escuela no tenía recursos para apoyarlos',
    description:
      'No existía un fondo institucional ni partida presupuestal para financiar traslados, prototipos o inscripción internacional.',
    icon: Wallet,
  },
  {
    number: '02',
    title: 'Dzitbalché era un municipio recién creado',
    description:
      'Una comunidad joven en Campeche sin estructura consolidada de mecenazgo ni historial previo de giras mundiales.',
    icon: MapPin,
  },
  {
    number: '03',
    title: 'No había multinacionales ni patrocinadores locales',
    description:
      'Sin corporativos alrededor ni contactos previos en áreas de Responsabilidad Social Empresarial.',
    icon: Compass,
  },
  {
    number: '04',
    title: 'Sentosa (Singapur) es de los destinos más caros del mundo',
    description:
      'Vuelos transpacíficos, hospedaje y operación en uno de los complejos y países con mayor costo logístico.',
    icon: TrendingUp,
  },
];

const STRATEGY_STEPS: StrategyStep[] = [
  {
    number: '01',
    id: 'investigacion',
    title: 'Investigación',
    whatWasDone:
      'Investigamos a las personas y empresas que queríamos como madrinas, analizando los perfiles de sus gerentes, dueños y responsables de responsabilidad social.',
    whyItWorked:
      'Generamos una estrategia que englobó los intereses de todos a partir de las oportunidades concretas que detectamos antes de tocar una sola puerta.',
    icon: Search,
  },
  {
    number: '02',
    id: 'embajadores',
    title: 'Embajadores',
    whatWasDone:
      'Formamos a los integrantes de la escudería para ser los protagonistas de la campaña, figurar en los contenidos y adquirir recursos de liderazgo para intervenir en las reuniones de patrocinio.',
    whyItWorked:
      'Cuando las empresas escuchan directamente a los protagonistas con seguridad y visión, la causa deja de sonar a petición y se percibe como inversión en talento.',
    icon: Users,
  },
  {
    number: '03',
    id: 'comunicacion',
    title: 'Comunicación',
    whatWasDone:
      'Lanzamos una campaña cercana en video contando su día a día y avances, visitamos medios digitales, integramos a la comunidad en actividades y visibilizamos públicamente a cada patrocinador.',
    whyItWorked:
      'Creamos un público que se sintió parte del equipo, dimos confianza a los empresarios al mostrar marcas ya sumadas y dejamos rastro verificable en portales de noticias.',
    icon: Megaphone,
  },
  {
    number: '04',
    id: 'vinculacion',
    title: 'Vinculación',
    whatWasDone:
      'Abrimos conversación con un video que atrapaba desde el inicio, contaba una historia y contextualizaba para abrir citas, y cerramos alianzas definiendo montos, uso de imagen y retribuciones simbólicas (menciones, comerciales o eventos).',
    whyItWorked:
      'Las empresas encontraban notas periodísticas previas al investigarnos antes de la cita y recibían una propuesta clara de valor simbólico y visibilidad en lugar de caridad.',
    icon: Handshake,
  },
  {
    number: '05',
    id: 'citas',
    title: 'Citas',
    whatWasDone:
      'Formamos un equipo sólido de negociación entre los integrantes de la escudería y la agencia fungiendo como guía estratégica en cada reunión.',
    whyItWorked:
      'Combinamos la autenticidad e historia de los estudiantes con estructura ejecutiva, manejo de objeciones y claridad de acuerdos en la mesa.',
    icon: Target,
  },
  {
    number: '06',
    id: 'verificacion',
    title: 'Verificación',
    whatWasDone:
      'Robustecimos nuestra comunicación acudiendo a distintos medios para aparecer en sus portales digitales con nuestra historia, logrando que otros medios sin contacto directo la replicaran.',
    whyItWorked:
      'Sabíamos que las empresas verificarían lo que decíamos en buscadores: que terceros independientes ratificaran nuestra historia eliminó la desconfianza.',
    icon: ShieldCheck,
  },
  {
    number: '07',
    id: 'donativos',
    title: 'Donativos',
    whatWasDone:
      'Convertimos la visibilidad, la verificación externa y los acuerdos de retribución simbólica en aportaciones concretas de 30 donantes y aliados durante 20 semanas.',
    whyItWorked:
      'El financiamiento dejó de depender de la suerte o de una sola fuente local y se volvió el resultado predecible de un método completo.',
    icon: Sparkles,
  },
];

export const CaseResultSingapur: React.FC<CaseResultSingapurProps> = ({
  onBack,
  onOpenBooking,
}) => {
  const scrollToStep = (id: string) => {
    const el = document.getElementById(`step-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen font-outfit text-[#18181B]">
      {/* 1. HERO CON EL RESULTADO */}
      <section className="relative bg-[#121E2B] text-white overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-white/10">
        {/* Subtle ambient glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FA8028]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#8E44AD]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          {/* Back button */}
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FA8028] border border-white/20 hover:border-[#FA8028] text-white text-xs sm:text-sm font-bold transition-all backdrop-blur-md cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Regresar a Nosotros</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Texto a la izquierda sin tapar la fotografía */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FA8028]/15 border border-[#FA8028]/40 text-[#FA8028] text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#FA8028] animate-pulse" />
                Rumbo a Singapur · El talento no tiene código postal
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                Cómo 4 estudiantes mayahablantes recaudaron{' '}
                <span className="text-[#FA8028]">$1.5 millones de pesos</span> para representar a México en Singapur
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                De un municipio recién creado en Campeche sin patrocinadores locales hasta las Finales Mundiales Aramco F1 in Schools en Resorts World Sentosa, con método, vocería y vinculación estratégica.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-7 py-4 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-extrabold text-sm sm:text-base tracking-wide transition-all shadow-xl hover:shadow-2xl active:scale-[0.98] inline-flex items-center gap-3 cursor-pointer"
                >
                  <span>Agenda una llamada de diagnóstico</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Foto de portada a la derecha, más clara y completamente libre de texto */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#0D1620]">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Estudiantes mayahablantes rumbo al mundial F1 in Schools en Singapur"
                  className="w-full h-full object-cover object-center opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121E2B]/35 via-transparent to-[#121E2B]/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA DE 4 CIFRAS */}
      <section className="bg-[#182838] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_METRICS.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2 hover:border-[#FA8028]/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FA8028]">
                      {metric.label}
                    </span>
                    <Icon className="w-5 h-5 text-[#FA8028]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {metric.value}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. EL RETO */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5] border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#8E44AD]/10 border border-[#8E44AD]/25 text-[#8E44AD] text-xs font-extrabold uppercase tracking-widest">
              El reto
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121E2B] tracking-tight leading-tight">
              “A mí también me dicen que el financiamiento local es inviable”
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Si alguna vez te han cerrado puertas diciendo que en tu localidad no hay empresas, presupuesto ni condiciones para financiar un proyecto grande, así arrancó esta historia:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OBSTACLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl p-6 border border-black/10 shadow-xs hover:border-[#FA8028] hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#FA8028]" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-400 tracking-widest">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#121E2B] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LA ESTRATEGIA */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 text-[#FA8028] text-xs font-extrabold uppercase tracking-widest">
              La estrategia · Método, no suerte
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121E2B] tracking-tight leading-tight">
              7 pasos que transformaron la dificultad en respaldo real
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Cada paso del proceso respondió a una lógica precisa: qué se ejecutó y por qué generó confianza verificable ante donantes y empresas.
            </p>
          </div>

          {/* Flujo visual horizontal de 7 pasos */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-black/10 shadow-xs">
            {STRATEGY_STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <button
                  type="button"
                  onClick={() => scrollToStep(step.id)}
                  className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121E2B]/5 hover:bg-[#FA8028] text-[#121E2B] hover:text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
                >
                  <span className="text-[#FA8028] group-hover:text-white">
                    {step.number}.
                  </span>
                  <span>{step.title}</span>
                </button>
                {index < STRATEGY_STEPS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#FA8028] shrink-0 hidden sm:inline" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Lista detallada de los 7 pasos */}
          <div className="space-y-8">
            {STRATEGY_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.id}
                  id={`step-${step.id}`}
                  className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-black/10 shadow-xs hover:border-[#FA8028]/60 transition-all space-y-6 scroll-mt-28"
                >
                  {/* Step Header */}
                  <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#121E2B] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-6 h-6 text-[#FA8028]" />
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA8028] block">
                        Paso {step.number}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#121E2B] tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  {/* Dos líneas obligatorias: Qué se hizo y Por qué funcionó */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-black/10 space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#121E2B]">
                        <CheckCircle2 className="w-4 h-4 text-[#FA8028]" />
                        <span>Qué se hizo</span>
                      </div>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {step.whatWasDone}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#8E44AD]/5 border border-[#8E44AD]/20 space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8E44AD]">
                        <TrendingUp className="w-4 h-4 text-[#8E44AD]" />
                        <span>Por qué funcionó</span>
                      </div>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {step.whyItWorked}
                      </p>
                    </div>
                  </div>

                  {/* Evidencias y ejemplos específicos para Comunicación (Paso 03) */}
                  {step.id === 'comunicacion' && (
                    <div className="pt-4 border-t border-slate-100 space-y-6">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FA8028]">
                        <PlayCircle className="w-4 h-4" />
                        <span>Evidencias de la campaña</span>
                      </div>

                      {/* Videos de Facebook (Día a día + Avances a la comunidad) */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#121E2B] text-white flex flex-col">
                          <div className="p-4 border-b border-white/10">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FA8028]">
                              Ejemplo 1 · Narrativa cercana
                            </span>
                            <h4 className="font-bold text-sm sm:text-base mt-0.5">
                              Contando su día a día frente a cámara para construir comunidad
                            </h4>
                          </div>
                          <div className="relative w-full aspect-video bg-black">
                            <iframe
                              src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F216368788063499%2F&show_text=false&width=560&t=0"
                              title="Campaña día a día en cámara"
                              className="w-full h-full border-0"
                              scrolling="no"
                              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                              allowFullScreen
                            />
                          </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#121E2B] text-white flex flex-col">
                          <div className="p-4 border-b border-white/10">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FA8028]">
                              Ejemplo 2 · Rendición de cuentas
                            </span>
                            <h4 className="font-bold text-sm sm:text-base mt-0.5">
                              Presentación de avances directos a la comunidad
                            </h4>
                          </div>
                          <div className="relative w-full aspect-video bg-black">
                            <iframe
                              src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F288838123841558%2F&show_text=false&width=560&t=0"
                              title="Presentación de avances a la comunidad"
                              className="w-full h-full border-0"
                              scrolling="no"
                              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                              allowFullScreen
                            />
                          </div>
                        </div>
                      </div>

                      {/* Video en medios + Notas periodísticas */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-black/10 bg-[#121E2B] text-white flex flex-col">
                          <div className="p-4 border-b border-white/10">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FA8028]">
                              Ejemplo 3 · Gira en medios
                            </span>
                            <h4 className="font-bold text-sm sm:text-base mt-0.5">
                              Visitas a medios para aparecer en portales digitales y ratificar la historia
                            </h4>
                          </div>
                          <div className="relative flex-1 bg-black flex items-center justify-center min-h-[240px]">
                            <video
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full h-full max-h-[340px] object-contain"
                            >
                              <source
                                src="https://res.cloudinary.com/dkmxyuqas/video/upload/v1795811258/IMG_2657_xrbfda.mp4"
                                type="video/mp4"
                              />
                              Tu navegador no soporta reproducción de video HTML5.
                            </video>
                          </div>
                        </div>

                        <div className="lg:col-span-6">
                          <a
                            href="https://www.mexicogp.mx/noticia/telcel-aeromexico-y-el-mexico-gp-unenesfuerzos-para-impulsar-a-equipo-mexicano-en-f1-in-schools/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-2xl overflow-hidden border border-black/10 hover:border-[#FA8028] hover:shadow-lg transition-all flex flex-col group bg-white h-full"
                          >
                            {/* Preview image */}
                            <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                              <img
                                src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1795816836/gp_kxcp9z.jpg"
                                alt="Telcel, Aeroméxico y el México GP — F1 in Schools"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3 bg-[#121E2B]/90 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">
                                Mexico GP
                              </div>
                            </div>

                            {/* Card body */}
                            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                              <div className="space-y-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FA8028]">
                                  <Newspaper className="w-3.5 h-3.5" />
                                  Mexico GP · Visibilización de aliados
                                </span>
                                <h4 className="font-extrabold text-base sm:text-lg text-[#121E2B] group-hover:text-[#FA8028] transition-colors leading-snug">
                                  Telcel, Aeroméxico y el México GP unen esfuerzos para impulsar a equipo mexicano en F1 in Schools
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  Visibilizar públicamente a los patrocinadores fortaleció la confianza de nuevas empresas aliadas.
                                </p>
                              </div>
                              <span className="text-xs font-bold text-[#8E44AD] inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                Leer nota completa <ExternalLink className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Evidencias para Verificación (Paso 06) — notas periodísticas con previsualización */}
                  {step.id === 'verificacion' && (
                    <div className="pt-4 border-t border-slate-100 space-y-6">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FA8028]">
                        <Newspaper className="w-4 h-4" />
                        <span>Notas periodísticas que ratificaron la historia</span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* El Debate — con previsualización de imagen */}
                        <a
                          href="https://www.debate.com.mx/cultura/Encendiendo-suenos.-Alumnos-de-Conalep-representaran-a-Mexico-en-mundial-de-Singapur-con-prototipo-de-F1--20230714-0093.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-2xl overflow-hidden border border-black/10 hover:border-[#FA8028] hover:shadow-lg transition-all flex flex-col group bg-white"
                        >
                          {/* Preview image */}
                          <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                            <img
                              src="https://www.debate.com.mx/export/sites/debate/img/2023/07/14/encendiendo_suexos_alumnos_de_conalep_representarxn_a_mxxico_en_mundial_de_singapur_con_prototipo_de_f1_1.jpg_423682103.jpg"
                              alt="Encendiendo sueños — Alumnos de Conalep en El Debate"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786567326/copy_of_img-20230915-wa0053_uwus0r.jpg';
                              }}
                            />
                            <div className="absolute top-3 left-3 bg-[#121E2B]/90 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">
                              El Debate
                            </div>
                          </div>

                          {/* Card body */}
                          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                            <div className="space-y-2">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FA8028]">
                                <Newspaper className="w-3.5 h-3.5" />
                                Vinculación comunitaria · Terceros ratifican la historia
                              </span>
                              <h4 className="font-extrabold text-base sm:text-lg text-[#121E2B] group-hover:text-[#FA8028] transition-colors leading-snug">
                                Encendiendo sueños: alumnos de Conalep representarán a México en mundial de Singapur con prototipo de F1
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Nota periodística publicada por un medio independiente que verificó y amplificó la historia, dando respaldo externo ante empresas y posibles donantes.
                              </p>
                            </div>
                            <span className="text-xs font-bold text-[#8E44AD] inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                              Leer nota completa <ExternalLink className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </a>

                      </div>
                    </div>
                  )}

                  {/* Evidencias y ejemplos específicos para Vinculación (Paso 04) */}
                  {step.id === 'vinculacion' && (
                    <div className="pt-4 border-t border-slate-100 space-y-6">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FA8028]">
                        <PlayCircle className="w-4 h-4" />
                        <span>Evidencias de vinculación y alianzas</span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                        {/* Video YouTube de apertura para citas */}
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#121E2B] text-white flex flex-col">
                          <div className="p-4 border-b border-white/10 flex items-center justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FA8028]">
                                Video de apertura · Contexto e historia
                              </span>
                              <h4 className="font-bold text-sm sm:text-base mt-0.5">
                                Pieza audiovisual diseñada para atrapar desde el inicio y abrir la cita
                              </h4>
                            </div>
                            <a
                              href="https://www.youtube.com/watch?v=MMYBGBoZ_ow"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 p-2 rounded-lg bg-white/10 hover:bg-[#FA8028] transition-colors"
                              title="Ver en YouTube"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                          <div className="relative w-full aspect-video bg-black">
                            <iframe
                              src="https://www.youtube.com/embed/MMYBGBoZ_ow"
                              title="Video de vinculación e historia del equipo"
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            />
                          </div>
                        </div>

                        {/* Imagen de alianza y retribución simbólica */}
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-white flex flex-col">
                          <div className="p-4 border-b border-slate-100">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FA8028]">
                              Ejemplo de alianza · Retribuciones simbólicas
                            </span>
                            <h4 className="font-bold text-sm sm:text-base text-[#121E2B] mt-0.5">
                              Acuerdos con marcas: montos, uso de imagen, menciones, comerciales y eventos
                            </h4>
                          </div>
                          <div className="relative flex-1 bg-slate-100 min-h-[240px]">
                            <img
                              src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1795811513/IMG_2918_xdjauf.jpg"
                              alt="Ejemplo de alianza comercial y retribución simbólica con patrocinadores"
                              className="w-full h-full object-cover max-h-[340px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-gradient-to-r from-[#FA8028] via-[#F39C12] to-[#E67E22] text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold uppercase tracking-widest text-white">
            Tu proyecto también puede lograrlo
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            ¿Listo para financiar tu proyecto con método y no con suerte?
          </h2>

          <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto font-medium leading-relaxed">
            Agenda una cita de diagnóstico y diseñemos la ruta de investigación, vocería, visibilidad y vinculación para tu causa.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-9 py-4 rounded-full bg-[#8E44AD] hover:bg-[#7D3C98] text-white font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all shadow-xl hover:shadow-2xl active:scale-[0.98] inline-flex items-center gap-3 cursor-pointer"
            >
              <span>Quiero financiar mi proyecto</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onBack}
              className="px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ver más resultados</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
