import React from 'react';
import { Phone, Mail, MapPin, Youtube, MessageCircle, ExternalLink, Tent } from 'lucide-react';
import pillayarLogo from '../assets/home/NicePng_pillayar-png_2515059.png';
import { TranslationStructure } from '../utils/translations';

interface FooterProps {
  t: TranslationStructure['footer'];
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const chennaiAddressMapUrl = "https://www.google.com/maps/search/?api=1&query=28th+Street+C+Sector+Sivasakthi+Nagar+Annanur+Chennai+600062";
  const chennaiEmbedMapUrl = "https://maps.google.com/maps?q=No%20-%202G%2C%20Pearl%20Paradise%20apartment%2C%2028th%20Street%2C%20C%20Sector%2C%20Sivasakthi%20Nagar%2C%20Annanur%2C%20Chennai%20-%20600062&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <footer id="footer" className="bg-gradient-to-b from-cream/40 to-cream/90 border-t border-gold/30 pt-12 sm:pt-16 pb-10">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Devotional Banner Callout */}
        <div className="bg-forest text-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl mb-10 sm:mb-16 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-saffron/20 p-1 flex items-center justify-center shrink-0 shadow-lg border-2 border-gold backdrop-blur-md">
              <img src={pillayarLogo} alt="Pillayar Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg sm:text-2xl font-bold text-gold">
                {t.bannerTitle}
              </h3>
              <p className="text-cream/80 text-xs sm:text-sm mt-0.5">
                {t.bannerSub}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href="https://wa.me/919445675105?text=Swamiye%20Saranam%20Ayyappa!%20I%20would%20like%20to%20know%20more%20about%20Annadhana%20Seva."
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md transition-transform hover:scale-105"
            >
              <MessageCircle size={16} className="sm:w-5 sm:h-5" />
              <span>{t.waBtn}</span>
            </a>
            <a
              href="tel:+919445675105"
              className="bg-saffron hover:bg-saffron/90 text-white px-5 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md transition-transform hover:scale-105"
            >
              <Phone size={16} className="sm:w-5 sm:h-5" />
              <span>{t.callBtn}</span>
            </a>
          </div>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={pillayarLogo} alt="Pillayar Logo" className="w-9 h-9 object-contain" />
              <h2 className="font-cinzel text-lg font-bold text-forest">OSMAS</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t.description}
            </p>
            <div className="pt-2 flex space-x-3">
              <a 
                href="https://wa.me/919445675105" 
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-forest/10 text-forest flex items-center justify-center rounded-full hover:bg-forest hover:text-white transition-all shadow-sm"
                title="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 bg-forest/10 text-forest flex items-center justify-center rounded-full hover:bg-forest hover:text-white transition-all shadow-sm"
                title="YouTube Seva Channel"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-forest font-bold mb-5 font-cinzel tracking-widest text-sm uppercase border-b border-gold/20 pb-2">
              {t.navHeader}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Roots', href: '#about' },
                { label: 'Guru Smaranam', href: '#guru-smaranam' },
                { label: 'Annadhanam Seva', href: '#seva' },
                { label: 'Events Schedule', href: '#events' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Volunteer', href: '#volunteer' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-600 hover:text-saffron transition-colors flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-saffron rounded-full"></span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Address & Camp Details */}
          <div>
            <h3 className="text-forest font-bold mb-5 font-cinzel tracking-widest text-sm uppercase border-b border-gold/20 pb-2">
              {t.locationHeader}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3 text-gray-600">
                <MapPin className="text-saffron shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-semibold text-gray-800 text-xs uppercase tracking-wide">Sabha Registered Address</p>
                  <p className="mt-0.5 text-xs sm:text-sm">{t.locationText}</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-gray-600">
                <Tent className="text-saffron shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-semibold text-gray-800 text-xs uppercase tracking-wide">Sabarimala Seva Camp</p>
                  <p className="mt-0.5 text-xs sm:text-sm">{t.campText}</p>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-gray-600 pt-1">
                <Phone className="text-saffron shrink-0" size={18} />
                <a href="tel:+919445675105" className="hover:text-saffron font-bold text-gray-800">+91 9445675105</a>
              </li>
            </ul>
          </div>

          {/* Embedded Google Map Cut-out for Chennai Address */}
          <div>
            <h3 className="text-forest font-bold mb-5 font-cinzel tracking-widest text-sm uppercase border-b border-gold/20 pb-2">
              {t.mapHeader}
            </h3>
            <div className="rounded-2xl overflow-hidden border border-gold/30 bg-white shadow-md flex flex-col">
              <div className="p-2.5 bg-cream/50 border-b border-gold/20 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                  <MapPin size={14} className="text-saffron shrink-0" />
                  Chennai Registered Office
                </span>
                <span className="text-[10px] text-gray-500 font-medium">Annanur, Chennai</span>
              </div>
              
              {/* Embedded Google Map Cut-out */}
              <div className="relative w-full h-44 bg-gray-100 overflow-hidden">
                <iframe
                  title="Chennai Sabha Address Map Cutout"
                  src={chennaiEmbedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              <div className="p-3 bg-white border-t border-gold/20 flex flex-col gap-2">
                <p className="text-[11px] text-gray-600 leading-snug">
                  No - 2G, Pearl Paradise, 28th St, C Sector, Annanur, Chennai-62
                </p>
                <a 
                  href={chennaiAddressMapUrl}
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full bg-forest hover:bg-forest/90 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-sm flex items-center justify-center space-x-1.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <ExternalLink size={14} />
                  <span>{t.mapBtn || 'Open in Google Maps'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights & Copyright */}
        <div className="border-t border-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>{t.copyright}</p>
          <p className="font-cinzel text-forest italic font-semibold">{t.motto}</p>
        </div>
      </div>
    </footer>
  );
};
