import React from 'react';
import { Utensils, Calendar, Droplets, Flame } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface ImpactProps {
  t: TranslationStructure['impact'];
}

export const Impact: React.FC<ImpactProps> = ({ t }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {/* Card 1: Hot Meals */}
        <div className="text-center group bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex flex-col justify-center items-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3 bg-white/20 rounded-full flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Utensils size={22} className="sm:w-6 sm:h-6" />
          </div>
          <div className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-cinzel font-bold mb-1 sm:mb-2 tracking-tight drop-shadow">
            {t.mealsValue}
          </div>
          <div className="text-cream/90 text-[11px] sm:text-sm uppercase tracking-wider font-semibold">
            {t.mealsLabel}
          </div>
        </div>

        {/* Card 2: Years of Seva */}
        <div className="text-center group bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex flex-col justify-center items-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3 bg-white/20 rounded-full flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Calendar size={22} className="sm:w-6 sm:h-6" />
          </div>
          <div className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-cinzel font-bold mb-1 sm:mb-2 tracking-tight drop-shadow">
            {t.yearsValue}
          </div>
          <div className="text-cream/90 text-[11px] sm:text-sm uppercase tracking-wider font-semibold">
            {t.yearsLabel}
          </div>
        </div>

        {/* Card 3: Statement Card for Drinking Water */}
        <div className="text-center group bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-gold/40 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex flex-col justify-center items-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3 bg-white/20 rounded-full flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Droplets size={22} className="sm:w-6 sm:h-6" />
          </div>
          <div className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-cinzel font-bold mb-1 sm:mb-2 tracking-tight drop-shadow">
            50,000+ L
          </div>
          <div className="text-cream/90 text-[11px] sm:text-sm uppercase tracking-wider font-semibold">
            {t.waterStatement}
          </div>
        </div>

        {/* Card 4: Devotees Nourished */}
        <div className="text-center group bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex flex-col justify-center items-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3 bg-white/20 rounded-full flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Flame size={22} className="sm:w-6 sm:h-6" />
          </div>
          <div className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-cinzel font-bold mb-1 sm:mb-2 tracking-tight drop-shadow">
            {t.devoteesValue}
          </div>
          <div className="text-cream/90 text-[11px] sm:text-sm uppercase tracking-wider font-semibold">
            {t.devoteesLabel}
          </div>
        </div>
      </div>
    </div>
  );
};
