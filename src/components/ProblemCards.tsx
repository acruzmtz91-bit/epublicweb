import React from 'react';

interface ProblemCardsProps {
  onSelectCenter: (centerId: string) => void;
  onOpenBooking?: () => void;
}

export const ProblemCards: React.FC<ProblemCardsProps> = ({ onSelectCenter }) => {
  const cards = [
    {
      id: 'recursos',
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785972636/Plant_in_dry_cracked_earth_202608051337_vmguhy.jpg',
      line1: 'NO TENEMOS RECURSOS...',
      line2: 'Y CONTINUAR DEPENDIENDO DE CONVOCATORIAS NOS VA A MATAR.',
      line1Class: 'text-base sm:text-lg font-extrabold text-[#F9A825]',
      line2Class: 'text-sm sm:text-base font-bold text-white',
    },
    {
      id: 'voluntarios',
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785973041/copy_of_woman_stands_still_in_crowd_202608051349_bxb4ct.jpg',
      line1: 'NUESTRA CAUSA ES INCREIBLE... PERO',
      line2: 'SEGUIR OPERANDO EN SOLEDAD NOS VA A HUNDIR.',
      line1Class: 'text-xs sm:text-sm font-bold text-white/90',
      line2Class: 'text-lg sm:text-xl font-extrabold text-[#F9A825]',
    },
    {
      id: 'credibilidad',
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785972847/Abandoned_empty_classroom_dusty_202608051400_acokud.jpg',
      line1: 'TENEMOS LOS LUGARES, EL PRESUPUESTO PERO',
      line2: 'LOS BENEFICIARIOS BRILLAN POR SU AUSENCIA.',
      line1Class: 'text-xs sm:text-sm font-bold text-white/90',
      line2Class: 'text-lg sm:text-xl font-extrabold text-[#F9A825]',
    },
    {
      id: 'visibilidad',
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785973861/copy_of_metal_fishing_hook_emerges_from_202608051406_gabqv9.jpg',
      line1: 'SE NOS ESCAPAN FONDOS DE 6 CIFRAS,',
      line2: 'AUNQUE NUESTRO IMPACTO ES ENORME.',
      line1Class: 'text-base sm:text-lg font-extrabold text-[#F9A825]',
      line2Class: 'text-sm sm:text-base font-bold text-white',
    },
    {
      id: 'automatizacion',
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785972846/Man_sitting_in_paper_piles_202608051409_qkmupl.jpg',
      line1: 'PROMETIMOS TRANSFORMAR REALIDADES, PERO',
      line2: 'ESTAMOS ATRAPADOS EN NUESTRA PROPIA BUROCRACIA.',
      line1Class: 'text-xs sm:text-sm font-bold text-white/90',
      line2Class: 'text-lg sm:text-xl font-extrabold text-[#F9A825]',
    },
  ];

  return (
    <section id="desafios" className="py-20 lg:py-24 bg-gradient-to-b from-[#ffffff] to-[#2c3e50] font-outfit">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#283848] font-normal leading-tight">
            Qué está frenado el <span className="text-[#FA8028] font-extrabold">crecimiento</span> de tu organización?
          </h2>

          <p className="text-[#9b59b6] font-normal text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            El primer paso para escalar tu impacto es identificar una grieta en el sistema. Selecciona del desafío que mejor describe tu situación actual.
          </p>
        </div>

        {/* Grid of 5 Problem Cards (2 in row 1, 2 in row 2, 1 centered row 3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.slice(0, 4).map((card) => (
            <div
              key={card.id}
              onClick={() => onSelectCenter(card.id)}
              className="group relative h-[340px] rounded-sm overflow-hidden shadow-lg cursor-pointer flex flex-col justify-end p-6 border border-gray-200 transition-transform hover:-translate-y-1"
            >
              {/* Background Photo */}
              <img
                src={card.img}
                alt={card.line1}
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

              {/* Text content inside overlay */}
              <div className="relative z-10 space-y-4 text-white">
                <div>
                  <h3 className={card.line1Class || "font-extrabold text-base sm:text-lg tracking-wide leading-tight text-white drop-shadow-md"}>
                    {card.line1}
                  </h3>
                  <p className={card.line2Class || "font-extrabold text-[#F9A825] text-sm sm:text-base leading-tight mt-1 drop-shadow-md"}>
                    {card.line2}
                  </p>
                </div>

                {/* Orange Button */}
                <div>
                  <span className="inline-block px-5 py-2 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-[#283848] text-xs font-extrabold transition-colors shadow-md">
                    Conoce nuestras soluciones
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 5th Card centered below */}
        <div className="mt-8 max-w-5xl mx-auto">
          <div
            onClick={() => onSelectCenter(cards[4].id)}
            className="group relative h-[340px] rounded-sm overflow-hidden shadow-lg cursor-pointer flex flex-col justify-end p-6 border border-gray-200 transition-transform hover:-translate-y-1"
          >
            {/* Background Photo */}
            <img
              src={cards[4].img}
              alt={cards[4].line1}
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] group-hover:scale-105 transition-transform duration-500"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

            {/* Text content */}
            <div className="relative z-10 space-y-4 text-white">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg tracking-wide leading-tight text-white drop-shadow-md">
                  {cards[4].line1}
                </h3>
                <p className="font-extrabold text-[#F9A825] text-sm sm:text-base leading-tight mt-1 drop-shadow-md">
                  {cards[4].line2}
                </p>
              </div>

              {/* Orange Button */}
              <div>
                <span className="inline-block px-5 py-2 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-[#283848] text-xs font-extrabold transition-colors shadow-md">
                  Conoce nuestras soluciones
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};



