import React, { useState } from 'react';
import { Calendar, Clock, Filter, Sparkles, Utensils } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface EventItem {
  id: string;
  month: string;
  pooja: string;
  openDate: string;
  closeDate: string;
  category: 'osmas' | 'mandala' | 'monthly';
  isOsmas?: boolean;
  highlight?: boolean;
}

interface EventsScheduleProps {
  t: TranslationStructure['eventsSchedule'];
}

export const EventsSchedule: React.FC<EventsScheduleProps> = ({ t }) => {
  const [filter, setFilter] = useState<'all' | 'osmas' | 'mandala' | 'monthly'>('all');

  const events: EventItem[] = [
    { id: '1', month: 'December 2025', pooja: 'Thirunadai Thirappu - Makaravilakku Mahotsavam', openDate: '30/12/2025', closeDate: '20/01/2026', category: 'mandala', highlight: true },
    { id: '2', month: 'January 2026', pooja: 'Sabha annadhanam service', openDate: '10/01/2026', closeDate: '14/01/2026', category: 'osmas', isOsmas: true, highlight: true },
    { id: '3', month: 'January 2026', pooja: 'Makaravilakku Day', openDate: '14/01/2026', closeDate: '-', category: 'mandala', highlight: true },
    { id: '4', month: 'February 2026', pooja: 'Monthly Pooja – Kumbham', openDate: '12/02/2026 5:00 PM', closeDate: '17/02/2026 10:00 PM', category: 'monthly' },
    { id: '5', month: 'March 2026', pooja: 'Monthly Pooja – Meenam', openDate: '14/03/2026 5:00 PM', closeDate: '19/03/2026 10:00 PM', category: 'monthly' },
    { id: '6', month: 'March 2026', pooja: 'Sabarimala Utsavam', openDate: '22/03/2026 5:00 PM', closeDate: '01/04/2026 10:00 PM', category: 'monthly' },
    { id: '7', month: 'March 2026', pooja: 'Kodiyettu', openDate: '23/03/2026', closeDate: '-', category: 'monthly' },
    { id: '8', month: 'April 2026', pooja: 'Pankuni Uthram & Arattu', openDate: '01/04/2026', closeDate: '-', category: 'monthly' },
    { id: '9', month: 'April 2026', pooja: 'Meda Vishu Festival', openDate: '11/04/2026 5:00 PM', closeDate: '18/04/2026 10:00 PM', category: 'monthly', highlight: true },
    { id: '10', month: 'April 2026', pooja: 'Vishu Day', openDate: '15/04/2026', closeDate: '-', category: 'monthly', highlight: true },
    { id: '11', month: 'May 2026', pooja: 'Monthly Pooja – Edavam', openDate: '14/05/2026 5:00 PM', closeDate: '19/05/2026 10:00 PM', category: 'monthly' },
    { id: '12', month: 'May 2026', pooja: 'Idol Installation Pooja', openDate: '25/05/2026 5:00 PM', closeDate: '26/05/2026 10:00 PM', category: 'monthly' },
    { id: '13', month: 'June 2026', pooja: 'Monthly Pooja – Midhunam', openDate: '14/06/2026 5:00 PM', closeDate: '19/06/2026 10:00 PM', category: 'monthly' },
    { id: '14', month: 'July 2026', pooja: 'Monthly Pooja – Karkkidakam', openDate: '16/07/2026 5:00 PM', closeDate: '21/07/2026 10:00 PM', category: 'monthly' },
    { id: '15', month: 'August 2026', pooja: 'Monthly Pooja – Chingam', openDate: '16/08/2026 5:00 PM', closeDate: '21/08/2026 10:00 PM', category: 'monthly' },
    { id: '16', month: 'August 2026', pooja: 'Onam Pooja', openDate: '24/08/2026 5:00 PM', closeDate: '28/08/2026 10:00 PM', category: 'monthly', highlight: true },
    { id: '17', month: 'August 2026', pooja: 'Onam Day', openDate: '26/08/2026', closeDate: '-', category: 'monthly', highlight: true },
    { id: '18', month: 'September 2026', pooja: 'Monthly Pooja – Kanni', openDate: '16/09/2026 5:00 PM', closeDate: '21/09/2026 10:00 PM', category: 'monthly' },
    { id: '19', month: 'October 2026', pooja: 'Monthly Pooja – Thulam', openDate: '17/10/2026 5:00 PM', closeDate: '22/10/2026 10:00 PM', category: 'monthly' },
    { id: '20', month: 'November 2026', pooja: 'Sree Chithra Atta Thirunal', openDate: '06/11/2026 5:00 PM', closeDate: '07/11/2026 10:00 PM', category: 'monthly' },
    { id: '21', month: 'November 2026', pooja: 'Mandala Pooja Mahotsavam', openDate: '16/11/2026 5:00 PM', closeDate: '27/12/2026 10:00 PM', category: 'mandala', highlight: true },
    { id: '22', month: 'December 2026', pooja: 'Mandala Pooja Day', openDate: '27/12/2026', closeDate: '-', category: 'mandala', highlight: true },
    { id: '23', month: 'December 2026', pooja: 'Thirunadai Thirappu - Makaravilakku Mahotsavam', openDate: '30/12/2026', closeDate: '20/01/2027', category: 'mandala', highlight: true },
    { id: '24', month: 'January 2027', pooja: 'Sabha annadhanam service', openDate: '10/01/2027', closeDate: '14/01/2027', category: 'osmas', isOsmas: true, highlight: true },
    { id: '25', month: 'January 2027', pooja: 'Makaravilakku Day', openDate: '14/01/2027', closeDate: '-', category: 'mandala', highlight: true },
  ];

  const filteredEvents = events.filter(e => {
    if (filter === 'all') return true;
    return e.category === filter;
  });

  return (
    <div className="container mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h4 className="text-saffron font-bold tracking-widest uppercase mb-2 text-xs sm:text-sm">{t.tagline}</h4>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-cinzel font-bold text-forest mb-4">
          {t.title}
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          {t.subtitle}
        </p>
      </div>

      {/* OSMAS Featured Banner Highlight (No CTA) */}
      <div className="bg-gradient-to-r from-forest via-emerald-800 to-forest text-white p-6 sm:p-8 rounded-3xl shadow-2xl border-2 border-gold/40 mb-10 relative overflow-hidden group">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
          <Utensils size={240} className="text-gold" />
        </div>
        
        <div className="flex items-start space-x-4 text-left relative z-10">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-saffron to-amber-600 p-3 flex items-center justify-center shrink-0 shadow-lg border border-gold/60">
            <Sparkles size={28} className="text-white animate-pulse" />
          </div>
          <div>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-gold">
              {t.osmasBannerTitle}
            </h3>
            <p className="text-amber-200 font-bold text-sm sm:text-base mt-1">
              {t.osmasBannerDates}
            </p>
            <p className="text-cream/80 text-xs sm:text-sm mt-1.5 max-w-3xl leading-relaxed">
              {t.osmasBannerDesc}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between mb-6 sm:mb-8 gap-3">
        <div className="flex items-center space-x-2 text-forest text-sm font-semibold">
          <Filter size={18} className="text-saffron" />
          <span>Filter:</span>
        </div>

        <div className="flex max-w-full overflow-x-auto scrollbar-none bg-cream p-1 rounded-2xl sm:rounded-full border border-gold/30">
          <button
            onClick={() => setFilter('all')}
            className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === 'all' ? 'bg-saffron text-white shadow' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            onClick={() => setFilter('osmas')}
            className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === 'osmas' ? 'bg-forest text-gold shadow border border-gold/40' : 'text-gray-600 hover:text-forest'
            }`}
          >
            ⭐ {t.filterOsmas}
          </button>
          <button
            onClick={() => setFilter('mandala')}
            className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === 'mandala' ? 'bg-saffron text-white shadow' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.filterMandala}
          </button>
          <button
            onClick={() => setFilter('monthly')}
            className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === 'monthly' ? 'bg-saffron text-white shadow' : 'text-gray-600 hover:text-forest'
            }`}
          >
            {t.filterMonthly}
          </button>
        </div>
      </div>

      {/* Table Container (Pure Informational Display - No CTAs) */}
      <div className="overflow-x-auto rounded-2xl shadow-xl border border-gold/30 bg-white scrollbar-none">
        <table className="w-full text-left border-collapse min-w-[500px] sm:min-w-0">
          <thead>
            <tr className="bg-forest text-white font-cinzel text-[11px] sm:text-sm">
              <th className="px-3 sm:px-5 py-3 sm:py-4 uppercase tracking-wider">{t.thMonth}</th>
              <th className="px-3 sm:px-5 py-3 sm:py-4 uppercase tracking-wider">{t.thPooja}</th>
              <th className="px-3 sm:px-5 py-3 sm:py-4 uppercase tracking-wider">{t.thOpening}</th>
              <th className="px-3 sm:px-5 py-3 sm:py-4 uppercase tracking-wider">{t.thClosing}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/10 text-[11px] sm:text-sm">
            {filteredEvents.map((event, idx) => (
              <tr 
                key={event.id} 
                className={`${
                  event.isOsmas 
                    ? 'bg-gradient-to-r from-saffron/15 via-amber-50 to-saffron/10 border-l-4 border-saffron font-semibold'
                    : event.highlight 
                    ? 'bg-saffron/5 font-medium' 
                    : idx % 2 === 0 ? 'bg-white' : 'bg-cream/20'
                } hover:bg-gold/10 transition-colors`}
              >
                <td className="px-3 sm:px-5 py-3 sm:py-4 font-bold text-forest whitespace-nowrap">
                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    <Calendar size={14} className={event.isOsmas ? 'text-saffron animate-bounce' : 'text-saffron shrink-0'} />
                    <span>{event.month}</span>
                  </div>
                </td>

                <td className="px-3 sm:px-5 py-3 sm:py-4">
                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    {event.isOsmas && <Sparkles size={15} className="text-saffron shrink-0" />}
                    <span className={`font-bold text-xs sm:text-sm ${event.isOsmas ? 'text-forest' : 'text-gray-800'}`}>
                      {event.pooja}
                    </span>
                  </div>
                  {event.isOsmas && (
                    <span className="inline-block text-[9px] sm:text-[10px] bg-saffron text-white font-bold px-2 py-0.5 rounded-full mt-1">
                      Periyanavattam Base Camp
                    </span>
                  )}
                </td>

                <td className="px-3 sm:px-5 py-3 sm:py-4 whitespace-nowrap text-gray-700">
                  <div className="flex items-center space-x-1 sm:space-x-1.5 font-bold">
                    <Clock size={13} className="text-saffron shrink-0" />
                    <span>{event.openDate}</span>
                  </div>
                </td>

                <td className="px-3 sm:px-5 py-3 sm:py-4 whitespace-nowrap text-gray-600">
                  <span>{event.closeDate}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p className="mt-6 text-center text-xs text-gray-500 italic">
        {t.disclaimer}
      </p>
    </div>
  );
};
