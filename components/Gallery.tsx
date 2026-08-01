import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { TranslationStructure } from '../utils/translations';

interface GalleryItem {
  id: number;
  path: string;
  fallback: string;
  title: string;
  caption: string;
}

interface GalleryProps {
  t: TranslationStructure['gallery'];
}

export const Gallery: React.FC<GalleryProps> = ({ t }) => {
  const years = ['2024', '2023', '2022', '2021'];
  const [activeYear, setActiveYear] = useState('2024');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const generateImages = (year: string): GalleryItem[] => {
    const titles = [
      'Mass Kitchen Preparation',
      'Hot Meals Serving Seva',
      'Fresh Sattvic Rice & Sambar',
      'Pilgrims Receiving Prasadam',
      'Purified Herbal Water Station',
      'Devotee Smiles & Gratitude',
      'Volunteer Team Gathering',
      'Night Seva Service',
      'Periyanavattam Base Atmosphere'
    ];

    return Array.from({ length: 9 }).map((_, i) => ({
      id: i,
      path: `assets/gallery/${year}/${i + 1}.jpg`,
      fallback: `https://picsum.photos/seed/osmas-sabarimala-${year}-${i + 1}/800/600`,
      title: `${titles[i % titles.length]} (${year})`,
      caption: `Devotional Annadhanam Seva at Periyanavattam, Sabarimala Season ${year}`
    }));
  };

  const images = generateImages(activeYear);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="container mx-auto px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <div className="flex items-center space-x-2 text-saffron font-bold text-xs uppercase tracking-widest mb-2">
            <Sparkles size={14} />
            <span>{t.tagline}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-forest mb-2">
            {t.titlePrefix}<span className="text-saffron">{t.titleHighlight}</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>
        
        {/* Year Filter Tabs */}
        <div className="flex max-w-full overflow-x-auto scrollbar-none bg-white p-1.5 rounded-2xl sm:rounded-full shadow-inner border border-gold/30">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`px-4 sm:px-7 py-1.5 sm:py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeYear === year 
                  ? 'bg-gradient-to-r from-saffron to-amber-500 text-white shadow-md' 
                  : 'text-gray-600 hover:text-forest'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div 
            key={idx} 
            onClick={() => openLightbox(idx)}
            className="group relative overflow-hidden rounded-2xl shadow-md aspect-video bg-gray-100 cursor-pointer border border-gold/20 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
          >
            <img
              src={img.path}
              onError={(e) => { (e.target as HTMLImageElement).src = img.fallback }}
              alt={img.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Hover Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
              <div className="flex items-center justify-between text-white">
                <div>
                  <h4 className="font-cinzel font-bold text-sm sm:text-base drop-shadow">{img.title}</h4>
                  <p className="text-[11px] text-gold/90">{img.caption}</p>
                </div>
                <div className="w-9 h-9 bg-saffron rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Maximize2 size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-10 text-center">
        <p className="text-gray-500 text-xs sm:text-sm italic">
          {t.closeHint}
        </p>
      </div>

      {/* Lightbox Modal Viewer */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-8 animate-fade-in">
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/90 hover:text-white bg-white/20 hover:bg-white/30 p-2 sm:p-2.5 rounded-full transition-colors z-20 shadow-lg border border-white/20"
            aria-label="Close Preview"
          >
            <X size={22} className="sm:w-7 sm:h-7" />
          </button>

          <button 
            onClick={prevImage}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white/90 hover:text-white bg-black/60 sm:bg-white/10 hover:bg-white/20 p-2 sm:p-3 rounded-full transition-colors z-20 shadow-lg border border-white/20 backdrop-blur-sm"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} className="sm:w-8 sm:h-8" />
          </button>

          <button 
            onClick={nextImage}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white/90 hover:text-white bg-black/60 sm:bg-white/10 hover:bg-white/20 p-2 sm:p-3 rounded-full transition-colors z-20 shadow-lg border border-white/20 backdrop-blur-sm"
            aria-label="Next Image"
          >
            <ChevronRight size={24} className="sm:w-8 sm:h-8" />
          </button>

          <div className="max-w-4xl max-h-[90vh] flex flex-col items-center px-4 overflow-y-auto scrollbar-none">
            <img
              src={images[selectedImageIndex].path}
              onError={(e) => { (e.target as HTMLImageElement).src = images[selectedImageIndex].fallback }}
              alt={images[selectedImageIndex].title}
              className="max-h-[55vh] sm:max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/20"
            />
            <div className="mt-3 sm:mt-4 text-center text-white max-w-xl">
              <h3 className="font-cinzel font-bold text-base sm:text-2xl text-gold mb-1">
                {images[selectedImageIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-cream/80 leading-relaxed">
                {images[selectedImageIndex].caption}
              </p>
              <span className="inline-block mt-2 sm:mt-3 text-[11px] sm:text-xs text-saffron bg-saffron/10 px-3 py-1 rounded-full border border-saffron/30">
                Image {selectedImageIndex + 1} of {images.length} • {activeYear} Collection
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
