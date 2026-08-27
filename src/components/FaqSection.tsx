import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqSectionProps {
  onNavigateProjects?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigateProjects }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: 'No tenemos presupuesto',
      a: 'Diseñamos estrategias adaptadas a distintas capacidades institucionales. Muchas organizaciones comienzan con proyectos piloto o modelos de co-financiamiento y donaciones estratégicas.',
    },
    {
      q: 'Somos una organización pequeña',
      a: 'El tamaño no limita el potencial de crecimiento. De hecho, las organizaciones pequeñas se benefician enormemente al estructurar sus sistemas desde el inicio.',
    },
    {
      q: 'Ya tenemos redes sociales',
      a: 'Tener presencia digital no es suficiente. Transformamos seguidores pasivos en donantes recurrentes, voluntarios y aliados institucionales activos.',
    },
    {
      q: 'Ya trabajamos con una agencia de marketing',
      a: 'A diferencia de las agencias tradicionales centradas únicamente en campañas visuales, nosotros construimos la infraestructura estratégica y financiera que tu causa necesita para escalar.',
    },
    {
      q: 'No sabemos por donde empezar',
      a: 'Por eso comenzamos siempre con una sesión de diagnóstico inicial para priorizar las intervenciones de mayor retorno social e institucional.',
    },
    {
      q: '¿Y si nuestra organización es diferente?',
      a: 'Cada causa tiene retos únicos. Todas nuestras metodologías se personalizan acorde a la misión, beneficiarios y contexto de cada proyecto.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F9FA] font-outfit border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6 text-center flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight">
              <span className="text-[#9B59B6] font-normal">¿Todavía tienes </span>
              <span className="text-[#9B59B6] font-extrabold">dudas?</span>
            </h2>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-normal max-w-md">
              Es normal. Construir una estrategia para una organización{' '}
              <span className="text-[#283848] font-bold">implica tomar</span>{' '}
              <span className="text-[#FA8028] font-bold">decisiones</span>{' '}
              <span className="text-[#283848] font-bold">importantes</span>. Estas son algunas de las{' '}
              <span className="text-[#FA8028] font-bold">preguntas</span> que más recibimos{' '}
              <span className="text-[#283848] font-bold">antes de iniciar un</span>{' '}
              <span className="text-[#FA8028] font-bold">proyecto</span>.
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  if (onNavigateProjects) {
                    onNavigateProjects();
                  } else {
                    const section = document.getElementById('resultados-aliados');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }
                }}
                className="px-8 py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-bold text-base shadow-md transition-all cursor-pointer inline-flex items-center justify-center"
              >
                Ver proyectos realizados
              </button>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7 divide-y divide-gray-300">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left py-2 text-xl sm:text-2xl font-bold text-[#283848] hover:text-[#FA8028] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-6 h-6 text-[#283848] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FA8028]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pt-3 pb-2 text-gray-700 text-base leading-relaxed animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
