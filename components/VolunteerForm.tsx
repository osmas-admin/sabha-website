import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface VolunteerFormProps {
  t: TranslationStructure['volunteer'];
}

export const VolunteerForm: React.FC<VolunteerFormProps> = ({ t }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', dates: '', msg: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12">
        {/* Info Box */}
        <div className="lg:w-1/3 bg-forest rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 text-white flex flex-col justify-between shadow-2xl">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-cinzel font-bold mb-3 sm:mb-6">{t.cardTitle}</h2>
            <p className="text-white/80 text-sm sm:text-lg mb-5 sm:mb-8 leading-relaxed">
              {t.cardDesc}
            </p>
            <ul className="space-y-2.5 sm:space-y-4">
              {['Kitchen Assistance', 'Food Serving', 'Crowd Management', 'Cleanliness Drive'].map((item) => (
                <li key={item} className="flex items-center space-x-2.5 sm:space-x-3 text-gold">
                  <CheckCircle size={16} className="shrink-0 sm:w-5 sm:h-5" />
                  <span className="text-white font-medium text-xs sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 sm:mt-12 pt-4 sm:pt-8 border-t border-white/10">
            <p className="text-[10px] sm:text-sm text-white/60 uppercase tracking-widest font-bold mb-1 sm:mb-2">Required</p>
            <p className="text-xs text-white/70">Willingness to serve in forest conditions & basic discipline.</p>
          </div>
        </div>

        {/* Form Box */}
        <div className="lg:w-2/3 bg-cream p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl border border-gold/20 shadow-xl">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-forest text-white rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle size={40} className="sm:w-12 sm:h-12" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-forest">{t.successTitle}</h3>
              <p className="text-gray-600 text-sm max-w-sm">{t.successDesc}</p>
              <button onClick={() => setSubmitted(false)} className="text-saffron font-bold underline text-xs sm:text-sm">{t.submitAnother}</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-widest mb-1.5 sm:mb-2">{t.nameLabel}</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder={t.namePlaceholder}
                    className="w-full bg-white border border-gray-200 p-3 sm:p-4 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-saffron focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-widest mb-1.5 sm:mb-2">{t.phoneLabel}</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder={t.phonePlaceholder}
                    className="w-full bg-white border border-gray-200 p-3 sm:p-4 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-saffron focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-forest uppercase tracking-widest mb-1.5 sm:mb-2">{t.datesLabel}</label>
                <input
                  required
                  type="text"
                  value={formData.dates}
                  onChange={(e) => setFormData({...formData, dates: e.target.value})}
                  placeholder={t.datesPlaceholder}
                  className="w-full bg-white border border-gray-200 p-3 sm:p-4 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-saffron focus:border-transparent transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-forest uppercase tracking-widest mb-1.5 sm:mb-2">{t.msgLabel}</label>
                <textarea
                  rows={3}
                  value={formData.msg}
                  onChange={(e) => setFormData({...formData, msg: e.target.value})}
                  placeholder={t.msgPlaceholder}
                  className="w-full bg-white border border-gray-200 p-3 sm:p-4 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-saffron focus:border-transparent transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-saffron hover:bg-saffron/90 text-white p-3.5 sm:p-5 rounded-xl font-bold flex items-center justify-center space-x-3 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg text-xs sm:text-base"
              >
                <span>{t.submitBtn}</span>
                <Send size={16} className="sm:w-5 sm:h-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
