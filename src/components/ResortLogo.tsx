import React from 'react';
import logoImg from '../assets/images/hotel_logo_1786638640384.jpg';

interface ResortLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

export const ResortLogo: React.FC<ResortLogoProps> = ({
  size = 'md',
  className = '',
  showGlow = true
}) => {
  const sizeMap = {
    xs: 'w-8 h-8',
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
    xl: 'w-28 h-28 sm:w-32 sm:h-32'
  };

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}>
      {/* Outer Golden Aura Glow */}
      {showGlow && (
        <div className="absolute -inset-1 rounded-full bg-amber-500/25 blur-md animate-pulse pointer-events-none" />
      )}

      {/* Circular Emblem Frame with Royal Gold Border */}
      <div className={`${sizeMap[size]} relative rounded-full p-[2px] bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 shadow-xl shadow-amber-950/70 overflow-hidden border border-amber-300/60 transition-transform duration-300 hover:scale-105`}>
        <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center p-0.5 shadow-inner">
          <img
            src={logoImg}
            alt="The Sagar Resort Logo"
            className="w-full h-full object-contain rounded-full"
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
};

