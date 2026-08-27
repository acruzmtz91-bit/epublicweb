import React from 'react';

interface MethodologyProps {
  onOpenBooking: () => void;
  onNavigateAboutMethodology?: () => void;
}

const MovingBanner: React.FC<{
  text: string;
  bgColor: string;
  textColor: string;
}> = ({ text, bgColor, textColor }) => {
  return (
    <div className={`${bgColor} py-3.5 overflow-hidden whitespace-nowrap relative select-none flex items-center`}>
      <div className="animate-marquee-slow flex items-center">
        <span className={`font-extrabold text-sm sm:text-base ${textColor} tracking-wider uppercase pr-8`}>
          {text} &bull; {text} &bull; {text} &bull; {text} &bull;
        </span>
        <span className={`font-extrabold text-sm sm:text-base ${textColor} tracking-wider uppercase pr-8`}>
          {text} &bull; {text} &bull; {text} &bull; {text} &bull;
        </span>
      </div>
    </div>
  );
};

export const Methodology: React.FC<MethodologyProps> = ({ onOpenBooking, onNavigateAboutMethodology }) => {
  return (
    <section id="metodologia" className="py-16 sm:py-24 bg-[#283848]/5 font-outfit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Continuous Mosaic Grid */}
        <div className="flex flex-col lg:flex-row w-full gap-0 overflow-hidden shadow-2xl border border-gray-200/80 bg-white">
          
          {/* Columna Izquierda (40% de ancho) */}
          <div className="w-full lg:w-[40%] flex flex-col justify-between bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
            {/* Parte superior: Texto & CTA */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center items-center text-center space-y-6 flex-1 bg-white">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-[#FA8028]">
                <span className="font-normal">Nuestra </span><span className="font-extrabold">metodología</span>
              </h2>

              <div className="space-y-3">
                <h3 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#9B59B6] leading-tight">
                  Un proceso estructurado para la disrupción.
                </h3>
                <p className="text-slate-600 font-normal text-sm sm:text-base leading-relaxed">
                  Construimos sistemas de impacto escalables.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={onNavigateAboutMethodology || onOpenBooking}
                  className="px-8 py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-bold text-base shadow-md transition-all cursor-pointer inline-flex items-center justify-center"
                >
                  Más información
                </button>
              </div>
            </div>

            {/* Parte inferior: Franja azul + Bote en el mar */}
            <div className="w-full flex flex-col">
              <MovingBanner
                text="IMPLEMENTACIÓN"
                bgColor="bg-[#283848]"
                textColor="text-[#FA8028]"
              />
              <div className="w-full h-52 sm:h-64 lg:h-72 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785974498/Ship_sailing_on_turquoise_sea_202608051315_kxovki.jpg"
                  alt="Ship sailing on turquoise sea"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Columna Central (30% de ancho) */}
          <div className="w-full lg:w-[30%] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-gray-200">
            {/* Bloque superior: Explorador + Franja azul */}
            <div className="w-full flex flex-col">
              <div className="w-full h-52 sm:h-60 lg:h-64 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785974770/copy_of_environmentalist_pointing_on_canoe_202608051122_l8klb4.jpg"
                  alt="Auditoría Digital 360"
                  className="w-full h-full object-cover block"
                />
              </div>
              <MovingBanner
                text="AUDITORÍA DIGITAL 360"
                bgColor="bg-[#283848]"
                textColor="text-[#FA8028]"
              />
            </div>

            {/* Bloque inferior: Investigador muestra agua + Franja naranja */}
            <div className="w-full flex flex-col flex-1 justify-end">
              <div className="w-full h-64 sm:h-72 lg:h-80 overflow-hidden flex-1">
                <img
                  src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785974498/Biologist_inspecting_water_sample_202608051321_irzddm.jpg"
                  alt="Biologist inspecting water sample"
                  className="w-full h-full object-cover block"
                />
              </div>
              <MovingBanner
                text="EVALUACIÓN Y RETROALIMENTACIÓN"
                bgColor="bg-[#FA8028]"
                textColor="text-[#283848]"
              />
            </div>
          </div>

          {/* Columna Derecha (30% de ancho) */}
          <div className="w-full lg:w-[30%] flex flex-col justify-between">
            {/* Parte superior: Franja naranja + Mujer con brújula */}
            <div className="w-full flex flex-col flex-1">
              <MovingBanner
                text="CREACIÓN DE ESTRATEGIA"
                bgColor="bg-[#FA8028]"
                textColor="text-[#283848]"
              />
              <div className="w-full h-64 sm:h-72 lg:h-80 overflow-hidden flex-1">
                <img
                  src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785974688/copy_of_person_inspecting_brass_compass_202608051307_gobzvt.jpg"
                  alt="Creación de Estrategia"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>

            {/* Parte inferior: Franja azul + Planta regada */}
            <div className="w-full flex flex-col">
              <MovingBanner
                text="FORTALECIMIENTO CONSTANTE"
                bgColor="bg-[#283848]"
                textColor="text-[#FA8028]"
              />
              <div className="w-full h-52 sm:h-60 lg:h-64 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785974577/copy_of_hands_watering_seedling_in_soil_202608051326_gs7hoj.jpg"
                  alt="Fortalecimiento Constante"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};



