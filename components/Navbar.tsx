import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import pillayarLogo from '../assets/home/NicePng_pillayar-png_2515059.png';
import { Language, translations } from '../utils/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section scrollspy detection
      const sections = ['home', 'about', 'guru-smaranam', 'seva', 'events', 'gallery', 'volunteer', 'footer'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);

            // Dynamic SEO Page Title Switching
            const titles: Record<string, string> = {
              'home': 'Om Shri Maha Ganapathi Sabha | Annadhanam & Spiritual Activities',
              'about': 'Our Roots & 20+ Years History | Om Shri Maha Ganapathi Sabha',
              'guru-smaranam': 'Guru Smaranam & Blessings | Om Shri Maha Ganapathi Sabha',
              'seva': 'Annadhanam Seva & Water Distribution | Om Shri Maha Ganapathi Sabha',
              'events': 'Events | Om Shri Maha Ganapathi Sabha',
              'gallery': 'Gallery | Om Shri Maha Ganapathi Sabha',
              'volunteer': 'Volunteer Registration | Om Shri Maha Ganapathi Sabha',
              'footer': 'Contact Us & Sabha Location | Om Shri Maha Ganapathi Sabha',
            };
            if (titles[section]) {
              document.title = titles[section];
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const headerOffset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: t.home, href: '#home', id: 'home' },
    { name: t.about, href: '#about', id: 'about' },
    { name: t.guruSmaranam, href: '#guru-smaranam', id: 'guru-smaranam' },
    { name: t.seva, href: '#seva', id: 'seva' },
    { name: t.events, href: '#events', id: 'events' },
    { name: t.gallery, href: '#gallery', id: 'gallery' },
    { name: t.volunteer, href: '#volunteer', id: 'volunteer' },
    { name: t.contact, href: '#footer', id: 'footer' },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Main Glass Navbar */}
      <nav className={`transition-all duration-300 ${
        (isScrolled || isOpen)
          ? 'glass-nav shadow-lg border-b border-gold/30 bg-cream/98 backdrop-blur-xl' 
          : 'bg-gradient-to-b from-black/95 via-black/85 to-transparent backdrop-blur-md'
      }`}>
        <div className="container mx-auto px-3 sm:px-6 lg:px-8">
          
          {/* ROW 1: Full Trust Title (Left) + Multi-Language Controls (Right) */}
          <div className={`flex justify-between items-center py-2 transition-all duration-300 border-b ${
            (isScrolled || isOpen) ? 'border-gold/20' : 'border-white/15'
          }`}>
            
            {/* Left Side: Pillayar Emblem & Full Title */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="flex items-center space-x-2 sm:space-x-3 shrink min-w-0 pr-1 group"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-br from-amber-500/30 via-saffron/40 to-gold/30 p-1 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform border border-gold/50 backdrop-blur-md">
                <img
                  src={pillayarLogo}
                  alt="Lord Ganesha Pillayar Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <h1 className={`font-cinzel font-bold text-[10px] min-[370px]:text-xs sm:text-sm md:text-base lg:text-lg tracking-tight leading-tight transition-colors duration-300 line-clamp-2 ${
                  (isScrolled || isOpen) ? 'text-forest' : 'text-white'
                }`}>
                  {t.title}
                </h1>
              </div>
            </a>

            {/* Right Side Controls (Desktop lg+): Multi-Language Dropdown */}
            <div className="hidden lg:flex items-center space-x-3 shrink-0 ml-4">
              {/* Multi-Language Select Dropdown */}
              <div className={`relative flex items-center space-x-1.5 px-3 py-1.5 rounded-full border shadow-sm transition-all ${
                (isScrolled || isOpen) 
                  ? 'bg-white/80 border-gold/40 backdrop-blur-md' 
                  : 'bg-black/40 border-gold/30 backdrop-blur-md'
              }`}>
                <Globe size={14} className={(isScrolled || isOpen) ? 'text-forest' : 'text-gold'} />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as Language)}
                  className={`bg-transparent text-xs font-bold outline-none cursor-pointer pr-1 ${
                    (isScrolled || isOpen) ? 'text-forest' : 'text-white'
                  }`}
                  aria-label="Select Language"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code} className="text-gray-900 bg-white">
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right Controls for Mobile/Tablet (< lg) */}
            <div className="flex items-center space-x-1.5 lg:hidden shrink-0 ml-1">
              {/* Language Selector Mobile */}
              <div className={`flex items-center space-x-0.5 px-1.5 py-1 rounded-full border max-w-[105px] min-[370px]:max-w-none ${
                (isScrolled || isOpen) ? 'bg-white/80 border-gold/40' : 'bg-black/40 border-gold/30'
              }`}>
                <Globe size={11} className={(isScrolled || isOpen) ? 'text-forest' : 'text-gold'} />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as Language)}
                  className={`bg-transparent text-[10px] min-[370px]:text-[11px] font-bold outline-none cursor-pointer max-w-[80px] min-[370px]:max-w-none truncate ${
                    (isScrolled || isOpen) ? 'text-forest' : 'text-white'
                  }`}
                  aria-label="Select Language"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code} className="text-gray-900 bg-white">
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Hamburger Button */}
              <button
                className="p-1.5 rounded-lg focus:outline-none shrink-0"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
              >
                {isOpen ? (
                  <X size={22} className={(isScrolled || isOpen) ? 'text-forest' : 'text-white'} />
                ) : (
                  <Menu size={22} className={isScrolled ? 'text-forest' : 'text-white'} />
                )}
              </button>
            </div>
          </div>

          {/* ROW 2: Desktop Navigation Links (Right Aligned & Fully Responsive for All Languages) */}
          <div className="hidden lg:flex items-center justify-end py-1.5 space-x-1 xl:space-x-2 overflow-x-auto scrollbar-none max-w-full">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`text-xs xl:text-sm font-semibold transition-all relative px-2.5 py-1 rounded-md whitespace-nowrap ${
                  activeSection === link.id 
                    ? 'text-saffron font-bold bg-saffron/10' 
                    : (isScrolled || isOpen) ? 'text-gray-800 hover:text-saffron hover:bg-forest/5' : 'text-cream/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-saffron rounded-full animate-fade-in shadow-[0_0_8px_#FF9933]" />
                )}
              </a>
            ))}
          </div>

        </div>

        {/* Mobile Navigation Dropdown Menu (Extends directly below header bar) */}
        {isOpen && (
          <div className="lg:hidden w-full bg-cream/98 backdrop-blur-2xl border-t border-gold/20 border-b-2 border-gold/40 shadow-2xl animate-fade-in transition-all">
            <div className="container mx-auto px-4 py-3 space-y-1 max-h-[calc(100vh-80px)] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`flex items-center justify-between text-xs sm:text-sm font-cinzel font-bold py-2.5 px-3.5 rounded-xl transition-all ${
                    activeSection === link.id 
                      ? 'text-saffron bg-saffron/15 border-l-4 border-saffron shadow-sm' 
                      : 'text-forest hover:text-saffron hover:bg-forest/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {activeSection === link.id && (
                    <span className="w-2 h-2 rounded-full bg-saffron animate-pulse"></span>
                  )}
                </a>
              ))}
              <div className="pt-2 border-t border-gold/20 text-center">
                <p className="text-[11px] text-forest/80 italic font-semibold">"Swamiye Saranam Ayyappa"</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );

};
