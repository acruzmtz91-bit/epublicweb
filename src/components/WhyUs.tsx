import React from 'react';

interface WhyUsProps {
  onOpenBooking?: () => void;
}

export const WhyUs: React.FC<WhyUsProps> = () => {
  const cards = [
    {
      title: 'Entendemos como funcionan las organizaciones sociales',
      desc: 'No aplicamos fórmulas tradicionales del marketing comercial.',
    },
    {
      title: 'Diseñamos estrategias, no campañas.',
      desc: 'Una campaña termina. Una estrategia sigue generando resultados.',
    },
    {
      title: 'Integramos MKT, tecnología y desarrollo institucional.',
      desc: 'La mayoría de las consultoras domina solo una parte del problema.',
    },
    {
      title: 'Medimos el impacto de nuestro trabajo.',
      desc: 'No trabajamos con métricas de vanidad, diseñamos KPIs estratégicos.',
    },
    {
      title: 'Creamos capacidades que permanecen.',
      desc: 'Nuestro objetivo no es generar, únicamente, resultados a corto plazo.',
    },
  ];

  return (
    <section className="pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28 bg-[#283848] text-white font-outfit">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top 3 Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="font-extrabold text-5xl sm:text-6xl text-[#FA8028]">10+</div>
            <div className="text-lg sm:text-xl font-bold mt-2 text-gray-200">Años de experiencia</div>
          </div>
          <div>
            <div className="font-extrabold text-5xl sm:text-6xl text-[#FA8028]">7MDP+</div>
            <div className="text-lg sm:text-xl font-bold mt-2 text-gray-200">en retorno de inversión</div>
          </div>
          <div>
            <div className="font-extrabold text-5xl sm:text-6xl text-[#FA8028]">10+</div>
            <div className="text-lg sm:text-xl font-bold mt-2 text-gray-200">Sectores sociales</div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-5xl">
            <span className="text-[#FA8028] font-normal">Por qué </span>
            <span className="text-[#FA8028] font-extrabold">ESPACIO PÚBLICO</span>
          </h2>
        </div>

        {/* 3 Main Positioning Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start py-2">
          <div className="text-[#ffffff] font-bold text-sm sm:text-base leading-relaxed">
            No somos una agencia.
          </div>
          <div className="text-[#ffffff] font-bold text-sm sm:text-base leading-relaxed">
            Somos un socio estratégico para organizaciones que quieren crecer.
          </div>
          <div className="text-[#ffffff] text-xs sm:text-sm leading-relaxed">
            Mientras muchas agencias se enfocan en generar publicaciones, campañas o sitios web, nosotros diseñamos sistemas completos que ayudan a las organizaciones a conseguir recursos, fortalecer su reputación, atraer aliados y aumentar su impacto.
          </div>
        </div>

        {/* 5 Vertical Blocks in a single horizontal row on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 max-w-6xl mx-auto pt-4">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#ffffff] rounded-sm aspect-[1/1.12] flex flex-col justify-start p-4 sm:px-4 sm:pt-7 sm:pb-5 text-center shadow-sm border border-black/5"
            >
              {/* Text Content in dark blue / slate centered */}
              <div className="flex flex-col items-center justify-start h-full space-y-3.5">
                <h3 className="font-extrabold text-xs sm:text-sm lg:text-[13px] xl:text-sm text-[#1E2E3E] leading-snug">
                  {card.title}
                </h3>
                <p className="text-[11px] sm:text-xs lg:text-[11px] xl:text-xs text-[#283848] leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};



