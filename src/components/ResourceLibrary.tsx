import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ArrowLeft, MessageCircle, Headphones, BookOpen, FileText, X, CheckCircle2 } from 'lucide-react';

interface ResourceLibraryProps {
  onOpenBooking: () => void;
  onNavigateResource?: (id: string) => void;
}

// Vector illustration for the card headers matching the PDF's sky and green hills style
const LandscapeGraphic: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg
    viewBox="0 0 600 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#CBE8FA" />
        <stop offset="100%" stopColor="#EBF5FD" />
      </linearGradient>
      <linearGradient id="hillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#9AC327" />
        <stop offset="100%" stopColor="#7E9F1D" />
      </linearGradient>
      <linearGradient id="hillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7DA21F" />
        <stop offset="100%" stopColor="#628114" />
      </linearGradient>
    </defs>

    {/* Sky Background */}
    <rect width="600" height="300" fill="url(#skyGrad)" />

    {/* Fluffy Clouds */}
    <g fill="#FFFFFF" opacity="0.9">
      <path d="M 400 110 Q 420 80 460 90 Q 490 70 520 95 Q 550 90 560 120 Q 570 140 540 140 L 390 140 Q 380 120 400 110 Z" />
      <path d="M 80 120 Q 100 95 130 100 Q 150 85 180 105 Q 200 95 220 120 Q 230 140 200 145 L 70 145 Q 60 130 80 120 Z" opacity="0.8" />
      <path d="M 270 70 Q 285 55 310 60 Q 325 50 345 65 Q 360 60 365 80 L 260 80 Z" opacity="0.75" />
    </g>

    {/* Back Hill */}
    <path
      d="M 0 210 Q 180 140 380 200 Q 500 230 600 185 L 600 300 L 0 300 Z"
      fill="url(#hillGrad1)"
    />

    {/* Front Hill */}
    <path
      d="M 0 240 Q 220 180 450 240 Q 530 260 600 220 L 600 300 L 0 300 Z"
      fill="url(#hillGrad2)"
    />
  </svg>
);

export const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ onOpenBooking, onNavigateResource }) => {
  const [selectedItem, setSelectedItem] = useState<{
    title: string;
    category: string;
    body: string;
    type: 'article' | 'playbook' | 'podcast';
  } | null>(null);

  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const CAROUSEL_TOTAL = 3;

  const carouselNext = useCallback(() => {
    setCarouselIndex(i => (i + 1) % CAROUSEL_TOTAL);
  }, []);

  const carouselPrev = useCallback(() => {
    setCarouselIndex(i => (i - 1 + CAROUSEL_TOTAL) % CAROUSEL_TOTAL);
  }, []);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % CAROUSEL_TOTAL);
    }, 4000);
    return () => clearInterval(timer);
  }, [carouselPaused]);

  // Informes del 3er Sector Data
  const publicaciones = [
    {
      id: 'pub-1',
      title: 'El financiamiento de las Organizaciones Civiles.',
      body: 'La organización civil promedio en México está a una decisión política de distancia del cierre. En 2025, el retiro de USAID dejó a cientos de OSC sin operación de la noche a la mañana. ¿Cómo se ve realmente el mapa —frágil y desigual— del financiamiento del sector civil mexicano, y quién sigue expuesto?',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/Hammer_breaking_clay_piggy_bank_202608201511_s7rvqz.jpg',
    },
    {
      id: 'pub-2',
      title: 'Ley de Donatarias Autorizadas.',
      body: 'Cumplir con tus estatutos ya no te salva de perder tu autorización como donataria. El SAT revocó 270 en 2025 y endureció las reglas para 2026. ¿Qué cambió exactamente, y cómo saber si tu organización está en la lista de riesgo?',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/DD3LD547ZFB3TAKSOD6EQATGSQ_hiiwp5.png',
    },
    {
      id: 'pub-3',
      title: 'El voluntariado en México.',
      body: 'El voluntariado en México genera más valor económico que fabricar las autopartes que exporta el país, y nadie factura ni un peso de eso. Así es como 1.6 millones de personas sostienen al tercer sector mexicano sin cobrar, según la Cuenta Satélite del INEGI.',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352046/Man_posing_with_arms_crossed_202608201711_xnsibo.jpg',
    },
    {
      id: 'pub-4',
      title: 'La credibilidad del tercer sector.',
      body: 'Ser transparente ya no es suficiente para que te crean. Mientras la confianza institucional se desplomó en México entre 2023 y 2025, el tercer sector —que se supone trabaja por el bien público— tampoco se salvó. ¿Por qué las OSC están perdiendo credibilidad justo cuando más la necesitan?',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1787352146/Inspector_following_footprints_c__202608211642_pak4vo.jpg',
    },
  ];

  // Playbooks y Guías Data (Informes del 3er Sector)
  const playbooks = [
    {
      id: 'pb-1',
      title: 'Playbook: Cómo Conceptualizar la Identidad de Marca de tu Nonprofit',
      body: 'Guía conceptual para que cualquier organización defina propósito, personalidad, voz y posicionamiento antes de sentarse a armar un brief creativo.',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786744817/EcoTerra_brand_kit_displayed_202608132051_qhphak.jpg',
    },
    {
      id: 'pb-2',
      title: 'Primeros Auxilios de RR.PP.: Plan de Incentivos y Detalles para Aliados',
      body: 'Guía práctica de stewardship de bajo costo: qué momentos vale la pena reconocer con un aliado, qué tipo de gesto corresponde según el tamaño y nivel del aliado. Pensado para equipos sin presupuesto de relaciones públicas dedicado.',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786746072/Paramedic_performing_CPR_on_patient_202608141620_gim19x.jpg',
    },
    {
      id: 'pb-3',
      title: 'Plan de Involucramiento: Cómo Llevar a tus Aliados a Participar en tus Proyectos',
      body: 'Marco con niveles de involucramiento —de donante pasivo a embajador activo— con actividades concretas para cada nivel y guía de cómo hacer la invitación a participar sin que se sienta como una petición más de dinero o tiempo.',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786747332/People_sharing_meal_at_soup_202608141641_lzzzo7.jpg',
    },
    {
      id: 'pb-4',
      title: 'Los Días CONALEP y el Voluntariado en tu Organización',
      body: 'Mapeo de las fechas y semanas que CONALEP dedica a distintas causas como espacio de oportunidad para que las nonprofits se acerquen a sus planteles con propuestas de voluntariado. Cierra con una carta de intención lista para usar y un machote de convenio de colaboración.',
      image: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1786747951/Students_planting_a_sapling_tree_202608141652_jz1ene.jpg',
    },
  ];

  return (
    <div className="bg-[#FAF9F5] text-[#121E2B] font-outfit min-h-screen pb-20">
      
      {/* HEADER / HERO SECTION */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FA8028]">
          El Espacio Público <br className="hidden sm:inline" />
          es de tod@s
        </h1>

        <p className="text-lg sm:text-xl text-[#121E2B]/80 font-normal max-w-2xl mx-auto leading-relaxed">
          Descarga Playbooks, recursos y accede a contenido educativo
        </p>

        <div>
          <button
            onClick={() => setWhatsappModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base shadow-lg hover:shadow-xl active:scale-95 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
            <span>Únete a nuestro grupo de WhatsApp</span>
          </button>
        </div>
      </section>

      {/* TOP 3 FEATURED MEDIA CARDS — Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div
          className="relative"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
        >
          {/* Slides viewport */}
          <div className="overflow-hidden rounded-3xl shadow-xl border border-black/10">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
            >

              {/* ── SLIDE 1: Podcast ── */}
              <div className="min-w-full grid grid-cols-1 md:grid-cols-12 min-h-[240px] bg-[#FA8028]">
                <div className="text-white p-8 sm:p-10 md:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs font-black uppercase tracking-widest text-white/90">Podcast</div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Entre Grants y Nonprofits</h2>
                    <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal">
                      Descubre lo que empresas y organizaciones toman en cuenta para dar financiamiento a una organización de primer piso.
                    </p>
                  </div>
                  <div>
                    <a
                      href="https://open.spotify.com/episode/7xRGIPoyPoiSPnWM5MyoXf?si=3BAz-_NLRtORyqsOrl9DCA"
                      target="_blank" rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-full bg-[#8E44AD] hover:bg-[#7D3C98] text-white font-bold text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-2 w-fit"
                    >
                      <Headphones className="w-4 h-4" />
                      <span>Escuchar</span>
                    </a>
                  </div>
                </div>
                <div className="md:col-span-5 flex items-center justify-center p-6 bg-[#E8731C] md:bg-transparent">
                  <a
                    href="https://open.spotify.com/episode/7xRGIPoyPoiSPnWM5MyoXf?si=3BAz-_NLRtORyqsOrl9DCA"
                    target="_blank" rel="noopener noreferrer"
                    className="w-40 h-40 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 block group relative shrink-0 transition-transform duration-300 hover:scale-105"
                  >
                    <img src="https://i.scdn.co/image/ab6765630000ba8a3e034693d528269c1cd38146" alt="Portada de Entre Grants y Nonprofits" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-[#8E44AD] px-3 py-1.5 rounded-full">Escuchar</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* ── SLIDE 2: Recursos ── */}
              <div className="min-w-full grid grid-cols-1 md:grid-cols-12 min-h-[240px]">
                <div className="bg-[#8E44AD] text-white p-8 sm:p-10 md:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs font-black uppercase tracking-widest text-white/90">Recursos</div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Biblioteca de recursos</h2>
                    <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal">
                      Descarga plantillas, playbooks y tutoriales que pueden fortalecer las comunicaciones y acceso a recursos de tu organización.
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => { document.getElementById('seccion-recursos')?.scrollIntoView({ behavior: 'smooth' }); }}
                      className="px-6 py-2.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-bold text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Accede</span>
                    </button>
                  </div>
                </div>
                <div className="md:col-span-5 relative bg-[#6c3483] min-h-[160px] md:min-h-auto overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                  {(() => {
                    const latest = playbooks[playbooks.length - 1];
                    return (
                      <div className="relative w-full max-w-[280px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white group cursor-pointer transition-transform duration-300 hover:scale-[1.02]" onClick={() => onNavigateResource ? onNavigateResource(latest.id) : undefined}>
                        <div className="h-36 w-full relative overflow-hidden">
                          <img src={latest.image} alt={latest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                          <span className="absolute top-2.5 left-2.5 bg-[#FA8028] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">Nuevo</span>
                          <span className="absolute top-2.5 right-2.5 bg-black/50 text-white/90 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full backdrop-blur-sm">Playbook</span>
                        </div>
                        <div className="p-4 space-y-2">
                          <p className="text-[#121E2B] font-extrabold text-sm leading-snug line-clamp-2">{latest.title}</p>
                          <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-normal">{latest.body}</p>
                          <div className="pt-1 flex items-center gap-1.5 text-[#8E44AD] font-bold text-xs"><ArrowRight className="w-3.5 h-3.5" /><span>Ver recurso</span></div>
                        </div>
                      </div>
                    );
                  })()}
                  <div className="absolute bottom-3 right-4 text-white/30 text-[10px] font-bold uppercase tracking-widest">Último recurso</div>
                </div>
              </div>

              {/* ── SLIDE 3: Publicaciones ── */}
              <div className="min-w-full grid grid-cols-1 md:grid-cols-12 min-h-[240px]">
                <div className="bg-[#121E2B] text-white p-8 sm:p-10 md:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs font-black uppercase tracking-widest text-white/90">Publicaciones</div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Informes del 3er sector</h2>
                    <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal">
                      Inscríbete a nuestras publicaciones mensuales e infórmate con análisis hechos para aumentar el impacto de tu organización
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => { document.getElementById('seccion-informes')?.scrollIntoView({ behavior: 'smooth' }); }}
                      className="px-6 py-2.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-bold text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Accede</span>
                    </button>
                  </div>
                </div>
                <div className="md:col-span-5 relative bg-[#0d1520] min-h-[160px] md:min-h-auto overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #FA8028 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                  {(() => {
                    const latest = publicaciones[publicaciones.length - 1];
                    return (
                      <div className="relative w-full max-w-[280px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white group cursor-pointer transition-transform duration-300 hover:scale-[1.02]" onClick={() => onNavigateResource ? onNavigateResource(latest.id) : undefined}>
                        <div className="h-36 w-full relative overflow-hidden">
                          <img src={latest.image} alt={latest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                          <span className="absolute top-2.5 left-2.5 bg-[#FA8028] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">Nuevo</span>
                          <span className="absolute top-2.5 right-2.5 bg-black/50 text-white/90 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full backdrop-blur-sm">Informe</span>
                        </div>
                        <div className="p-4 space-y-2">
                          <p className="text-[#121E2B] font-extrabold text-sm leading-snug line-clamp-2">{latest.title}</p>
                          <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-normal">{latest.body}</p>
                          <div className="pt-1 flex items-center gap-1.5 text-[#121E2B] font-bold text-xs"><ArrowRight className="w-3.5 h-3.5" /><span>Leer informe</span></div>
                        </div>
                      </div>
                    );
                  })()}
                  <div className="absolute bottom-3 right-4 text-white/20 text-[10px] font-bold uppercase tracking-widest">Último informe</div>
                </div>
              </div>

            </div>
          </div>

          {/* Arrow buttons */}
          <button
            onClick={carouselPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition-all shadow-lg cursor-pointer"
            aria-label="Anterior"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={carouselNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition-all shadow-lg cursor-pointer"
            aria-label="Siguiente"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {Array.from({ length: CAROUSEL_TOTAL }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCarouselIndex(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${i === carouselIndex ? 'w-6 h-2.5 bg-[#FA8028]' : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'}`}
                aria-label={`Ir a slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>


      {/* INFORMES DEL 3ER SECTOR (4 COLUMNS GRID) */}
      <section id="seccion-informes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-8">
        {/* Header Banner Image */}
        <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-black/5">
          <img
            src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1786743183/Informes_lucnbi.png"
            alt="Informes del 3er sector"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {publicaciones.map((pub) => (
            <div
              key={pub.id}
              onClick={() => onNavigateResource ? onNavigateResource(pub.id) : setSelectedItem({
                title: pub.title,
                category: 'Informes del 3er Sector',
                body: pub.body,
                type: 'article'
              })}
              className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Header Image */}
                <div className="h-40 w-full relative overflow-hidden bg-slate-200">
                  <img
                    src={pub.image}
                    alt={pub.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-base sm:text-lg text-[#121E2B] leading-snug group-hover:text-[#FA8028] transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-6">
                    {pub.body}
                  </p>
                </div>
              </div>

              {/* Arrow Icon at bottom */}
              <div className="px-6 pb-6 pt-2">
                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#FA8028] group-hover:text-white text-[#121E2B] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BIBLIOTECA DE RECURSOS (4 COLUMNS GRID) */}
      <section id="seccion-recursos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-8">
        {/* Header Banner Image */}
        <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-black/5">
          <img
            src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1786743183/recursos_ny7xx7.png"
            alt="Biblioteca de recursos"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {playbooks.map((pb) => (
            <div
              key={pb.id}
              onClick={() => onNavigateResource ? onNavigateResource(pb.id) : setSelectedItem({
                title: pb.title,
                category: 'Biblioteca de Recursos',
                body: pb.body,
                type: 'playbook'
              })}
              className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Header Image Thumbnail */}
                <div className="h-36 w-full relative overflow-hidden bg-slate-100">
                  <img
                    src={pb.image}
                    alt={pb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-base sm:text-lg text-[#121E2B] leading-snug group-hover:text-[#FA8028] transition-colors">
                    {pb.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-6">
                    {pb.body}
                  </p>
                </div>
              </div>

              {/* Arrow Icon at bottom */}
              <div className="px-6 pb-6 pt-2">
                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#FA8028] group-hover:text-white text-[#121E2B] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER (Generar recursos para tu organización, hoy mismo) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="rounded-3xl bg-[#FA8028] text-white p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 lg:max-w-2xl text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Generar recursos para tu organización, hoy mismo
            </h2>
            <p className="text-sm sm:text-base text-white/95 font-normal leading-relaxed">
              Agenda una llamada gratuita y sin compromiso, platiquemos sobre las oportunidades de crecimiento y seamos aliados.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-[#121E2B] hover:bg-[#1E293B] text-white font-extrabold text-base shadow-xl active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Agendar sesión gratis</span>
              <ArrowRight className="w-5 h-5 text-[#FA8028]" />
            </button>
          </div>
        </div>
      </section>

      {/* ITEM DETAIL MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-black/10">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-extrabold tracking-widest text-[#FA8028] uppercase">
                {selectedItem.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#121E2B]">
                {selectedItem.title}
              </h3>
            </div>

            <p className="text-base text-slate-700 leading-relaxed font-normal">
              {selectedItem.body}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-bold uppercase text-[#121E2B]">
                Puntos Clave del Documento:
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 font-normal">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                  <span>Análisis estratégico contextualizado al sector civil mexicano.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                  <span>Modelos accionables y plantillas de trabajo para tu equipo.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                  <span>Estrategias probadas en procuración de fondos y aliados.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedItem(null);
                  onOpenBooking();
                }}
                className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>Agendar consultoría sobre este tema</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedItem(null)}
                className="w-full sm:w-auto py-3.5 px-6 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-sm transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP GROUP MODAL */}
      {whatsappModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-black/10 text-center">
            <button
              onClick={() => setWhatsappModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mx-auto">
              <MessageCircle className="w-8 h-8 fill-[#25D366] text-white" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-[#121E2B]">
                Comunidad Espacio Público en WhatsApp
              </h3>
              <p className="text-sm text-slate-600 font-normal leading-relaxed">
                Recibe noticias exclusivas, nuevos playbooks, alertas sobre convocatorias de donativos y espacios de networking para líderes del tercer sector en México.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#25D366]/5 border border-[#25D366]/20 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-[#121E2B]">Grupo exclusivo sin spam</div>
              <div>Solo compartimos recursos de alto valor 2 veces por semana.</div>
            </div>

            <a
              href="https://chat.whatsapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setWhatsappModalOpen(false)}
              className="w-full py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>Unirme al Grupo de WhatsApp</span>
            </a>
          </div>
        </div>
      )}

    </div>
  );
};

