import React, { useState } from 'react';
import { Heart, ShieldCheck, Users, Sparkles, ChevronRight, Flame } from 'lucide-react';
import aboutImage from '../assets/home/0104a820c832256dab6263f38efb44bb.jpg';
import { TranslationStructure } from '../utils/translations';

interface AboutProps {
  t: TranslationStructure['about'];
}

export const About: React.FC<AboutProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'story' | 'timeline' | 'pillars'>('story');

  const milestones = [
    { year: '2004', title: 'Humble Inception', desc: 'Started by a handful of devoted sevadars offering homemade meals to Sabarimala pilgrims.' },
    { year: '2010', title: 'Periyanavattam Base', desc: 'Established permanent seasonal kitchen base camp at Periyanavattam along the traditional forest path.' },
    { year: '2016', title: 'Mass Kitchen & RO Water', desc: 'Upgraded to large-scale steam cooking and installed 24/7 purified herbal drinking water plants.' },
    { year: '2025+', title: '12,000+ Daily Meals', desc: 'Serving over 12,000 hot sattvic meals daily with over 150 active volunteers during peak season.' },
  ];

  const pillars = [
    { icon: <Heart className="text-saffron" size={24} />, title: 'Pure Seva Bhava', desc: 'Selfless service offered with total humility at the feet of Lord Ayyappa.' },
    { icon: <ShieldCheck className="text-saffron" size={24} />, title: 'Uncompromising Purity', desc: 'Strict hygiene, fresh sattvic ingredients, and purified herbal water in every meal.' },
    { icon: <Users className="text-saffron" size={24} />, title: 'Equality & Respect', desc: 'Welcoming all pilgrims regardless of background with warmth and dignity.' },
    { icon: <Sparkles className="text-saffron" size={24} />, title: 'Forest Trek Support', desc: 'Serving weary pilgrims at Periyanavattam before they enter the arduous forest ascent.' },
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h4 className="text-saffron font-bold tracking-widest uppercase mb-2 text-sm">{t.tagline}</h4>
        <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-forest leading-tight">
          {t.titlePrefix}<span className="text-saffron">{t.titleHighlight}</span>{t.titleSuffix}
        </h2>
        <div className="w-20 h-1 bg-saffron mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Interactive View Navigation Tabs */}
      <div className="flex justify-center mb-8 sm:mb-12">
        <div className="inline-flex max-w-full overflow-x-auto scrollbar-none bg-cream p-1 sm:p-1.5 rounded-2xl sm:rounded-full border border-gold/30 shadow-sm">
          <button
            onClick={() => setActiveTab('story')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'story' ? 'bg-forest text-white shadow-md' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.tabStory}
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'timeline' ? 'bg-forest text-white shadow-md' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.tabTimeline}
          </button>
          <button
            onClick={() => setActiveTab('pillars')}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'pillars' ? 'bg-forest text-white shadow-md' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.tabPillars}
          </button>
        </div>
      </div>

      {/* Tab 1: Sacred Story */}
      {activeTab === 'story' && (
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 animate-fade-in">
          <div className="lg:w-1/2">
            <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-forest mb-6">
              {t.storyTitle}
            </h3>
            <div className="space-y-5 text-gray-700 leading-relaxed text-base">
              <p>{t.storyP1}</p>
              <p>{t.storyP2}</p>
              <p className="border-l-4 border-saffron pl-4 italic text-forest font-medium bg-saffron/5 py-2">
                {t.storyQuote}
              </p>
            </div>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
              {pillars.slice(0, 2).map((v, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-cream/60 p-3.5 sm:p-4 rounded-xl border border-gold/20">
                  <div className="p-2 bg-white rounded-lg shadow-sm shrink-0">{v.icon}</div>
                  <div>
                    <h5 className="font-bold text-forest text-xs sm:text-sm">{v.title}</h5>
                    <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-snug">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={aboutImage}
                alt="Temple Annadhanam Seva"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-gold/40 rounded-2xl -z-10"></div>
            <div className="absolute -bottom-8 -left-8 bg-forest text-gold p-6 rounded-2xl shadow-xl z-20 hidden sm:block border border-gold/30">
              <p className="font-cinzel text-xl font-bold italic">"Swamiye Saranam Ayyappa"</p>
              <p className="text-xs text-white/80 mt-1">Periyanavattam Base Camp</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Interactive Milestone Timeline */}
      {activeTab === 'timeline' && (
        <div className="max-w-4xl mx-auto py-4 animate-fade-in">
          <div className="relative border-l-2 border-saffron/40 ml-4 sm:ml-32 space-y-10">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-8 sm:pl-10 group">
                <div className="absolute -left-[17px] top-0.5 w-8 h-8 rounded-full bg-saffron text-white font-bold flex items-center justify-center text-xs shadow-lg group-hover:scale-125 transition-transform">
                  <Flame size={14} />
                </div>
                <div className="hidden sm:block absolute -left-32 top-1 w-24 text-right font-cinzel font-bold text-forest text-lg">
                  {m.year}
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-md border border-gold/20 hover:shadow-xl transition-all">
                  <span className="sm:hidden inline-block bg-saffron/10 text-saffron font-bold text-xs px-3 py-1 rounded-full mb-2">
                    {m.year}
                  </span>
                  <h4 className="text-xl font-cinzel font-bold text-forest mb-2">{m.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Pillars of Seva */}
      {activeTab === 'pillars' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
          {pillars.map((p, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-gold/20 hover:border-saffron hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-gold/20">
                  {p.icon}
                </div>
                <h4 className="text-xl font-cinzel font-bold text-forest mb-3">{p.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-xs text-saffron font-semibold">
                <span>Learn More</span>
                <ChevronRight size={14} className="ml-1" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
