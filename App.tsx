import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GuruSmaranam } from './components/GuruSmaranam';
import { Impact } from './components/Impact';
import { SevaDetails } from './components/SevaDetails';
import { EventsSchedule } from './components/EventsSchedule';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { VolunteerForm } from './components/VolunteerForm';
import { Footer } from './components/Footer';
import { Language, translations } from './utils/translations';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  return (
    <div className="min-h-screen font-poppins text-gray-800 overflow-x-hidden bg-cream relative">
      {/* Header Navigation with Language Selector */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
      />

      <main>
        {/* Section 1: Hero */}
        <section id="home">
          <Hero t={t.hero} />
        </section>

        {/* Section 2: Our Roots */}
        <section id="about" className="py-20 bg-white">
          <About t={t.about} />
        </section>

        {/* Section 3: Guru Smaranam */}
        <section id="guru-smaranam">
          <GuruSmaranam t={t.guruSmaranam} />
        </section>

        {/* Section 4: Impact Counters */}
        <section className="bg-gradient-to-r from-saffron via-amber-600 to-saffron py-14 shadow-inner">
          <Impact t={t.impact} />
        </section>

        {/* Section 5: Annadhana Seva Details */}
        <section id="seva" className="py-20 bg-cream/60">
          <SevaDetails t={t.sevaDetails} />
        </section>

        {/* Section 6: Events Schedule */}
        <section id="events" className="py-20 bg-white">
          <EventsSchedule t={t.eventsSchedule} />
        </section>

        {/* Section 7: Photo Gallery */}
        <section id="gallery" className="py-20 bg-cream">
          <Gallery t={t.gallery} />
        </section>

        {/* Section 8: Volunteer Application Form */}
        <section id="volunteer" className="py-20 bg-white border-t border-gold/20">
          <VolunteerForm t={t.volunteer} />
        </section>

        {/* Section 9: Testimonials */}
        <section className="py-20 bg-forest text-white">
          <Testimonials t={t.testimonials} />
        </section>
      </main>

      {/* Section 10: Footer */}
      <Footer t={t.footer} />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
};

export default App;
