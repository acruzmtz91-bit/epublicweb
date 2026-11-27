import React from 'react';
import { ArrowRight, Target, Sparkles, RefreshCw, BarChart2, Zap, Search } from 'lucide-react';
import { CASE_RESULTS } from '../data/caseResults';

interface AboutUsProps {
  onOpenBooking: () => void;
  onOpenTraining: () => void;
  onSelectCaseResult?: (caseId: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onOpenBooking, onOpenTraining, onSelectCaseResult }) => {
  const caseResults = CASE_RESULTS;

  return (
    <div className="bg-[#FAF9F5] min-h-screen font-outfit text-[#18181B]">
      
      {/* 1. HERO SECTION (DARK NAVY WITH FEATURED VIDEO) */}
      <section className="bg-[#121E2B] text-white relative overflow-hidden py-16 sm:py-24 lg:py-28 border-b border-white/10 min-h-[480px] flex items-center">
        {/* Background Video with scale & crop to hide the watermark/star logo at the bottom right */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-[1.25] translate-y-[-5%] origin-center opacity-80"
          >
            <source
              src="https://res.cloudinary.com/dkmxyuqas/video/upload/v1786483373/Floating_city_blueprint_animation_202608101957_qrimxq.mp4"
              type="video/mp4"
            />
          </video>
          {/* Gradient Overlay: Solid Navy on the left for crisp text contrast, transparent on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121E2B] via-[#121E2B]/85 sm:via-[#121E2B]/70 to-transparent z-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121E2B]/60 via-transparent to-[#121E2B] z-0" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FA8028]/15 border border-[#FA8028]/30 text-[#FA8028] text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#FA8028] animate-pulse" />
                Firma Especializada
              </div>

              {/* Main Title */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
                <span className="text-white block">Sobre </span>
                <span className="text-[#FA8028] block">nosotros</span>
              </h1>

              {/* Accent Line */}
              <div className="w-20 h-1.5 bg-[#FA8028] rounded-full" />

              {/* Subtitle */}
              <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white/95 leading-snug max-w-2xl pt-1">
                Una firma de marketing y fundraising especializada en Nonprofits.
              </p>
            </div>

            {/* Right Column Spacer (Leaves space for the blueprint video on larger screens) */}
            <div className="hidden lg:block lg:col-span-5" />

          </div>
        </div>
      </section>

      {/* 2. MANIFESTO SECTION WITH FIREFLIES VIDEO BACKGROUND */}
      <section className="bg-[#121E2B] text-white py-20 sm:py-28 border-b border-white/10 relative overflow-hidden min-h-[480px] flex items-center">
        {/* Full Background Video: Luciferas iluminan el campo nocturno */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#121E2B]">
          <video
            key="luciferas-bg-video-v1786569886"
            src="https://res.cloudinary.com/dkmxyuqas/video/upload/v1786569886/Luciferas_iluminan_el_campo_noct__202608121524_daukrj.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-100 scale-105"
          />
          {/* Overlay Gradient for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121E2B]/90 via-[#121E2B]/75 to-[#121E2B]/50 z-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121E2B]/60 via-transparent to-[#121E2B]/80 z-0" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-8">
            <p className="text-xl sm:text-2xl font-semibold text-white/95 leading-relaxed">
              Cuando las causas dejan de estar aisladas y comienzan a conectarse, el impacto deja de ser individual y se convierte en colectivo.
            </p>

            <div className="space-y-4">
              <h2 className="text-xs sm:text-sm font-extrabold tracking-widest text-[#FA8028] uppercase">
                HEMOS PASADO POR LO MISMO QUE TÚ
              </h2>

              <div className="space-y-4 text-slate-200 text-base sm:text-lg lg:text-xl font-normal leading-relaxed">
                <p>
                  Espacio Público es una firma integrada por miembros y ex presidentes de Organizaciones Sin Fines de Lucro de distintas partes de México.
                </p>
                <p>
                  Cansados de un discurso victimizante y que las agencias tradicionales no lograran entender nuestras necesidades, integramos una agencia que más que un proveedor de servicios, queremos ser aliados estratégicos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 2. NUESTRA METODOLOGÍA SECTION */}
      <section id="nuestra-metodologia" className="py-20 sm:py-28 bg-[#FAF9F5] border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#FA8028] tracking-tight">
              nuestra metodología
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Un enfoque iterativo y orientado a la consecución de objetivos institucionales.
            </p>
          </div>

          {/* Circular Methodology Diagram Container */}
          <div className="relative max-w-5xl mx-auto">
            
            {/* Desktop Orbital Diagram */}
            <div className="hidden md:block relative min-h-[580px] w-full flex items-center justify-center">
              
              {/* Outer SVG Ring Connections */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 580" fill="none">
                <circle cx="400" cy="290" r="190" stroke="#FA8028" strokeWidth="2" strokeDasharray="6 6" className="opacity-40" />
                
                {/* Connecting lines to center */}
                <line x1="400" y1="290" x2="220" y2="150" stroke="#8E44AD" strokeWidth="1.5" className="opacity-40" />
                <line x1="400" y1="290" x2="190" y2="390" stroke="#8E44AD" strokeWidth="1.5" className="opacity-40" />
                <line x1="400" y1="290" x2="400" y2="480" stroke="#8E44AD" strokeWidth="1.5" className="opacity-40" />
                <line x1="400" y1="290" x2="610" y2="390" stroke="#8E44AD" strokeWidth="1.5" className="opacity-40" />
                <line x1="400" y1="290" x2="580" y2="150" stroke="#8E44AD" strokeWidth="1.5" className="opacity-40" />
              </svg>

              {/* Central Circle: OBJETIVO */}
              <div className="absolute inset-0 m-auto z-20 w-36 h-36 rounded-full bg-[#121E2B] text-white flex flex-col items-center justify-center p-4 shadow-xl border-4 border-[#FA8028]">
                <Target className="w-8 h-8 text-[#FA8028] mb-1" />
                <span className="font-extrabold text-base tracking-wide uppercase">Objetivo</span>
              </div>

              {/* Node 1: Top Left */}
              <div className="absolute top-[40px] left-[50px] w-72 bg-white rounded-2xl p-5 shadow-lg border border-black/10 hover:border-[#FA8028] transition-all group z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center shrink-0">
                    <Search className="w-4 h-4 text-[#FA8028]" />
                  </div>
                  <span className="font-extrabold text-xs text-[#FA8028] uppercase tracking-wider">1. Investigación</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  Investigamos a la organización, sus competidores y posibles perfiles de clientes, para establecer estrategias diferenciales y efectivas.
                </p>
              </div>

              {/* Node 2: Bottom Left */}
              <div className="absolute bottom-[40px] left-[30px] w-72 bg-white rounded-2xl p-5 shadow-lg border border-black/10 hover:border-[#FA8028] transition-all group z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#FA8028]" />
                  </div>
                  <span className="font-extrabold text-xs text-[#FA8028] uppercase tracking-wider">2. Planificación</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  Creamos una estrategia que cumpla con los objetivos planteados y los recursos disponibles, establecemos indicadores que nos permitan conocer los avances.
                </p>
              </div>

              {/* Node 3: Bottom Center */}
              <div className="absolute -bottom-[20px] left-1/2 -translate-x-1/2 w-72 bg-white rounded-2xl p-5 shadow-lg border border-black/10 hover:border-[#FA8028] transition-all group z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4 text-[#FA8028]" />
                  </div>
                  <span className="font-extrabold text-xs text-[#FA8028] uppercase tracking-wider">3. Activación</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  Activamos y ponemos en marcha la estrategia a través de nuestros sistemas agénticos.
                </p>
              </div>

              {/* Node 4: Bottom Right */}
              <div className="absolute bottom-[40px] right-[30px] w-72 bg-white rounded-2xl p-5 shadow-lg border border-black/10 hover:border-[#FA8028] transition-all group z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center shrink-0">
                    <BarChart2 className="w-4 h-4 text-[#FA8028]" />
                  </div>
                  <span className="font-extrabold text-xs text-[#FA8028] uppercase tracking-wider">4. Medición</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  Medimos los resultados a través de los indicadores que se han diseñado y se genera un plan de fortalecimiento de estrategia.
                </p>
              </div>

              {/* Node 5: Top Right */}
              <div className="absolute top-[40px] right-[50px] w-72 bg-white rounded-2xl p-5 shadow-lg border border-black/10 hover:border-[#FA8028] transition-all group z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-[#FA8028]/10 border border-[#FA8028]/30 flex items-center justify-center shrink-0">
                    <RefreshCw className="w-4 h-4 text-[#FA8028]" />
                  </div>
                  <span className="font-extrabold text-xs text-[#FA8028] uppercase tracking-wider">5. Ajuste Continuo</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  Ajustamos las estrategias con los aprendizajes de nuestra implementación de manera contínua, así que los resultados mejoran constantemente.
                </p>
              </div>

            </div>

            {/* Mobile Stacked Methodology List */}
            <div className="md:hidden space-y-4">
              <div className="bg-[#121E2B] text-white p-6 rounded-2xl text-center space-y-2 border-2 border-[#FA8028]">
                <Target className="w-8 h-8 text-[#FA8028] mx-auto" />
                <div className="font-extrabold text-lg uppercase tracking-wider">Objetivo</div>
                <p className="text-xs text-slate-300">Todas nuestras acciones orbitan alrededor de los objetivos de tu organización.</p>
              </div>

              {[
                {
                  step: '1. Investigación',
                  text: 'Investigamos a la organización, sus competidores y posibles perfiles de clientes, para establecer estrategias diferenciales y efectivas.',
                },
                {
                  step: '2. Planificación',
                  text: 'Creamos una estrategia que cumpla con los objetivos planteados y los recursos disponibles, establecemos indicadores que nos permitan conocer los avances.',
                },
                {
                  step: '3. Activación',
                  text: 'Activamos y ponemos en marcha la estrategia a través de nuestros sistemas agénticos.',
                },
                {
                  step: '4. Medición',
                  text: 'Medimos los resultados a través de los indicadores que se han diseñado y se genera un plan de fortalecimiento de estrategia.',
                },
                {
                  step: '5. Ajuste Continuo',
                  text: 'Ajustamos las estrategias con los aprendizajes de nuestra implementación de manera contínua, así que los resultados mejoran constantemente.',
                },
              ].map((m, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-black/10 shadow-xs space-y-1.5">
                  <div className="text-xs font-extrabold text-[#FA8028] uppercase tracking-wider">{m.step}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>


      {/* 3. DESCUBRE NUESTROS RESULTADOS CON NUESTROS ALIADOS */}
      <section id="resultados-aliados" className="py-20 sm:py-28 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121E2B] tracking-tight">
              Descubre nuestros resultados con nuestros aliados
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Casos reales de transformación, visibilidad e impacto en el tercer sector.
            </p>
          </div>

          {/* 3x3 Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseResults.map((item) => {
              const isSingapurCase = item.id === '5' && Boolean(onSelectCaseResult);
              return (
                <div
                  key={item.id}
                  role={isSingapurCase ? 'button' : undefined}
                  tabIndex={isSingapurCase ? 0 : undefined}
                  onClick={isSingapurCase ? () => onSelectCaseResult?.(item.id) : undefined}
                  onKeyDown={
                    isSingapurCase
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectCaseResult?.(item.id);
                          }
                        }
                      : undefined
                  }
                  className={`bg-white rounded-2xl overflow-hidden border border-black/10 shadow-xs hover:shadow-md hover:border-[#FA8028] transition-all group flex flex-col ${
                    isSingapurCase ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FA8028]' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#121E2B]/90 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">
                      {item.tag}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <h3 className="font-extrabold text-base sm:text-lg text-[#121E2B] group-hover:text-[#FA8028] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    {isSingapurCase && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FA8028]">
                        <span>Ver caso completo</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* 4. BOTTOM BANNER / CTA */}
      <section className="bg-gradient-to-r from-[#FA8028] via-[#F39C12] to-[#E67E22] text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Tenemos muchos temas que queremos compartir
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto font-medium leading-relaxed">
            Descubre como llevarnos a tu evento de fortalecimiento de organizaciones sin fines de lucro
          </p>

          <div className="pt-4">
            <button
              onClick={onOpenTraining}
              className="px-8 py-4 rounded-full bg-[#8E44AD] hover:bg-[#7D3C98] text-white font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all shadow-lg hover:shadow-xl active:scale-[0.98] inline-flex items-center gap-3 cursor-pointer"
            >
              <span>Más información</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

