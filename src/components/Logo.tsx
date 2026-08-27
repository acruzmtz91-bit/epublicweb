import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'color';
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = 'h-10 sm:h-12',
}) => {
  return (
    <div className="inline-flex items-center gap-3">
      <img
        src="https://res.cloudinary.com/dkmxyuqas/image/upload/v1785971991/Black_and_Gray_Minimalist_Creative_Portfolio_Presentation-removebg-preview_auoqea.png"
        alt="Espacio Público Logo"
        className={`${className} w-auto object-contain`}
      />
    </div>
  );
};

