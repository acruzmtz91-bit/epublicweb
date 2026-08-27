import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigateDiagnostic?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[85vh] bg-[#283848] font-outfit overflow-hidden flex items-center justify-start pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://res.cloudinary.com/dkmxyuqas/video/upload/v1785903124/Finger_touches_screen__plant_grows_202608042207_1_vq3lvd.mp4"
          type="video/mp4"
        />
      </video>

      {/* Video element - no darkening blue overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none z-0" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl space-y-6 sm:space-y-8"
        >
          {/* Main Orange Headline - Exactly 3 Lines */}
          <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-[#FA8028] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            El impacto<br />
            no crece por<br />
            sí solo
          </h1>

          {/* Subtitle in Crisp White */}
          <p className="text-white font-bold text-base sm:text-xl lg:text-2xl tracking-wide pt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
            Una organización fuerte se hace, ya es hora.
          </p>

          {/* Primary CTA Orange Pill Button */}
          <div className="pt-2">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-[#283848] font-bold text-sm sm:text-base shadow-lg hover:shadow-xl active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Agenda una cita gratis
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};




