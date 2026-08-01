import React from 'react';
import { MapPin, Clock, Utensils, Sparkles } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface SevaDetailsProps {
  t: TranslationStructure['sevaDetails'];
}

export const SevaDetails: React.FC<SevaDetailsProps> = ({ t }) => {
  const steps = [
    {
      icon: <MapPin className="text-forest" size={32} />,
      title: t.locationTitle,
      desc: t.locationDesc,
      detail: t.locationBadge
    },
    {
      icon: <Clock className="text-forest" size={32} />,
      title: t.timingsTitle,
      desc: t.timingsDesc,
      detail: t.timingsBadge
    },
    {
      icon: <Utensils className="text-forest" size={32} />,
      title: t.foodTitle,
      desc: t.foodDesc,
      detail: t.foodBadge
    },
    {
      icon: <Sparkles className="text-forest" size={32} />,
      title: t.hygieneTitle,
      desc: t.hygieneDesc,
      detail: t.hygieneBadge
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-cinzel font-bold text-forest mb-3 sm:mb-4">{t.title}</h2>
        <div className="w-20 sm:w-24 h-1 bg-saffron mx-auto mb-4 sm:mb-6"></div>
        <p className="text-gray-600 text-xs sm:text-base px-2">{t.subtitle}</p>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gold/20 -translate-y-1/2"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border-b-4 border-forest group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-cream rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto group-hover:bg-saffron group-hover:text-white transition-colors">
                {step.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-forest text-center mb-2 sm:mb-4">{step.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm text-center mb-4 leading-relaxed">{step.desc}</p>
              <div className="bg-forest/5 p-2.5 sm:p-3 rounded-lg text-forest text-xs font-bold text-center">
                {step.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
