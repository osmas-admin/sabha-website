import React from 'react';
import { Quote } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface TestimonialsProps {
  t: TranslationStructure['testimonials'];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ t }) => {
  const reviews = [
    { text: "After a long trek of 40km, this meal felt like prasadam from Lord Ayyappa himself. The kindness of the volunteers is unmatched.", author: "Rajesh Kumar", role: "Pilgrim from Chennai" },
    { text: "Being a volunteer here has changed my perspective on life. Seeing the joy on a tired devotee's face when they receive hot food is the ultimate reward.", author: "Santhosh Nair", role: "Volunteer (5 Years)" },
    { text: "Extremely hygienic and well-organized. Even in the middle of the forest, they maintain such high standards. Swami Saranam!", author: "Suresh Menon", role: "Pilgrim from Hyderabad" },
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-cinzel font-bold text-white mb-4">{t.title}</h2>
        <div className="w-24 h-1 bg-saffron mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {reviews.map((rev, idx) => (
          <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 relative group hover:bg-white/20 transition-all">
            <Quote className="text-saffron mb-6 opacity-40 group-hover:opacity-100 transition-opacity" size={40} />
            <p className="text-lg italic text-white/90 leading-relaxed mb-8">"{rev.text}"</p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-saffron rounded-full flex items-center justify-center font-bold text-white text-xl">
                {rev.author[0]}
              </div>
              <div>
                <h4 className="font-bold text-white">{rev.author}</h4>
                <p className="text-xs text-gold uppercase tracking-widest">{rev.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
