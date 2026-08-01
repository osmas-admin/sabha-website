import React from 'react';
import heroImage from '../assets/home/hero.jpg';
import { TranslationStructure } from '../utils/translations';

interface HeroProps {
  t: TranslationStructure['hero'];
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] h-screen w-full overflow-hidden flex items-center bg-black">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={heroImage}
          alt="Sabarimala Golden Temple Night View"
          className="w-full h-full object-cover object-[center_48%] scale-100 animate-slow-zoom transition-transform duration-1000"
        />
        {/* Lighter overlays for better text visibility while keeping image bright */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent hidden md:block"></div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-24 min-[380px]:pt-28 sm:pt-36 md:pt-40 lg:pt-48 pb-10 sm:pb-16">
        <div className="max-w-4xl text-white">
          <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-6">
            <span className="w-6 sm:w-12 h-[2px] bg-saffron"></span>
            <span className="text-white font-bold tracking-widest uppercase text-[11px] sm:text-sm drop-shadow-md">
              {t.badge}
            </span>
          </div>

          <h1 className="text-xl min-[380px]:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-cinzel font-bold mb-4 sm:mb-8 leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
            {t.titleLine1} <br className="hidden sm:block" />
            <span className="text-gold">{t.titleLine2}</span>
          </h1>

          <p className="text-xs min-[380px]:text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 mb-6 sm:mb-12 leading-relaxed font-light max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {t.description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <a
              href="#events"
              className="border-2 border-gold/70 bg-black/30 hover:bg-gold/20 text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full font-bold transition-all backdrop-blur-md text-xs sm:text-base text-center shadow-lg active:scale-95"
            >
              {t.scheduleBtn}
            </a>
            <a
              href="#about"
              className="border-2 border-white/40 hover:border-white text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full font-bold transition-all backdrop-blur-md hover:bg-white/10 text-xs sm:text-base text-center shadow-lg active:scale-95"
            >
              {t.rootsBtn}
            </a>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-out forwards;
        }
        @keyframes floating-lamp-slow {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          25% { transform: translateY(-10px) rotate(1deg); }
          50% { transform: translateY(-5px) rotate(-1deg); }
          75% { transform: translateY(-15px) rotate(2deg); }
        }
        .floating-lamp-slow {
          animation: floating-lamp-slow 8s ease-in-out infinite;
        }
      `}} />

      {/* Floating Lamp SVG */}
      <div className="absolute bottom-96 right-12 w-48 h-48 pointer-events-none opacity-60 floating-lamp-slow hidden lg:block">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 fill-saffron opacity-60" style={{ filter: 'blur(2px)' }}>
          <path d="M100 20C100 20 55 85 55 120C55 143.196 75.8035 164 100 164C124.196 164 145 143.196 145 120C145 85 100 20 100 20Z" />
        </svg>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 fill-gold" style={{ transform: 'scale(0.85)' }}>
          <path d="M100 20C100 20 60 80 60 120C60 142.091 77.9086 160 100 160C122.091 160 140 142.091 140 120C140 80 100 20 100 20Z" />
        </svg>
      </div>
    </div>
  );
};
