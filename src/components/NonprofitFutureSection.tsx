import React, { useState } from 'react';
import { ObservatoryModal } from './ObservatoryModal';
import { TrainingHostModal } from './TrainingHostModal';
import { CongressRegisterModal } from './CongressRegisterModal';

interface NonprofitFutureSectionProps {
  onOpenBooking?: () => void;
}

export const NonprofitFutureSection: React.FC<NonprofitFutureSectionProps> = ({ onOpenBooking }) => {
  const [observatoryOpen, setObservatoryOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const [congressOpen, setCongressOpen] = useState(false);

  const cards = [
    {
      img: 'https://res.cloudinary.com/dkmxyuqas/image/upload/v1785999600/copy_of_latino_male_volunteer_smiling_202608051550_pknx7i.jpg',
      title: 'Observatorio solidario',
      desc: 'Queremos crear el primer observatorio dedicado a estudiar el comportamiento de quienes donan tiempo, dinero, conocimientos y recursos a las organizaciones sociales.',
    },
    {
      img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      title: 'Capacitaciones gratuitas',
      desc: 'Podrán ser solicitadas por redes de organizaciones, universidades, gobiernos que deseen fortalecer el ecosistema social de su región. ¿quieres ser organizador?',
    },
    {
      img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
      title: 'Congreso Nonprofits Inteligentes 2027',
      desc: 'Espacio donde las organizaciones descubran nuevas herramientas, construyan alianzas estratégicas y conozcan casos reales de innovación social.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F9FA] font-outfit border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Top Header Row with Title and Registrarse button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="text-[#FA8028] text-xl sm:text-2xl lg:text-3xl text-left max-w-2xl mx-0 leading-tight">
            <span className="font-normal block">Impulsemos el futuro de las</span>
            <span className="font-extrabold block">Organizaciones sin fines de Lucro</span>
          </h2>

          <div className="flex justify-center">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3 rounded-full bg-[#283848] hover:bg-[#1C2834] text-[#FA8028] font-extrabold text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              Registrarse
            </button>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-gray-700 font-semibold text-center text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Creemos que las organizaciones generan un mayor impacto cuando comparten conocimiento, colaboran entre sí y cuentan con mejores herramientas para crecer.
        </p>

        {/* 3 Initiative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#EBEBEB] rounded-sm overflow-hidden shadow-sm flex flex-col justify-between p-6 space-y-6"
            >
              <div className="space-y-4">
                {/* Photo */}
                <div className="h-44 rounded-sm overflow-hidden shadow-xs">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover filter brightness-[0.9]"
                  />
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-xl sm:text-2xl text-[#283848] leading-tight text-center">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed text-center font-normal">
                  {card.desc}
                </p>
              </div>

              {/* Purple Pill Button */}
              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    if (idx === 0) {
                      setObservatoryOpen(true);
                    } else if (idx === 1) {
                      setTrainingOpen(true);
                    } else if (idx === 2) {
                      setCongressOpen(true);
                    } else if (onOpenBooking) {
                      onOpenBooking();
                    }
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white font-extrabold text-xs tracking-wide transition-all shadow-xs cursor-pointer"
                >
                  Quiero información
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Observatory Modal */}
        <ObservatoryModal
          isOpen={observatoryOpen}
          onClose={() => setObservatoryOpen(false)}
        />

        {/* Training Host Modal */}
        <TrainingHostModal
          isOpen={trainingOpen}
          onClose={() => setTrainingOpen(false)}
        />

        {/* Congress Register Modal */}
        <CongressRegisterModal
          isOpen={congressOpen}
          onClose={() => setCongressOpen(false)}
        />

      </div>
    </section>
  );
};
