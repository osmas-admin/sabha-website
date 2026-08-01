import React, { useState, useEffect } from 'react';
import domaGuru from '../assets/home/Doma_guru-removebg-preview.webp';
import somuGuru from '../assets/home/Somu_Guru-removebg-preview.webp';
import chandruGuru from '../assets/home/Chandru_Guru-removebg-preview.webp';
import maniGuru from '../assets/home/Mani_Guru-removebg-preview.webp';
import { TranslationStructure } from '../utils/translations';

interface GuruSlide {
  id: number;
  name: string;
  association: string;
  quote: string;
  imageUrl: string;
}

interface GuruSmaranamProps {
  t: TranslationStructure['guruSmaranam'];
}

export const GuruSmaranam: React.FC<GuruSmaranamProps> = ({ t }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const gurus: GuruSlide[] = [
    {
      id: 1,
      name: "Sri Harihara Subramainan Gurunathar",
      association: "Blessings that guide our service",
      quote: "Annadhanam offered with humility reaches the Divine directly.",
      imageUrl: domaGuru
    },
    {
      id: 2,
      name: "Sri EKN Somasundaram Gurunathar",
      association: "Spiritual Inspiration and guiding light",
      quote: "When food is served with devotion, it becomes prasadam.",
      imageUrl: somuGuru
    },
    {
      id: 3,
      name: "Sri Chandrasekar Gurunathar",
      association: "Embodiment of Selfless Service",
      quote: "Serving pilgrims is serving God Himself.",
      imageUrl: chandruGuru
    },
    {
      id: 4,
      name: "Sri T Subramainan Gurunathar",
      association: "Empowering the Growth.",
      quote: "The grace of Gurus flows through every meal we serve.",
      imageUrl: maniGuru
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % gurus.length);
      }, 7000);

      return () => clearInterval(interval);
    }
  }, [isPaused, gurus.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % gurus.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + gurus.length) % gurus.length);
  };

  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <section
      id="guru-smaranam"
      aria-label="Guru Smaranam"
      className="py-16 sm:py-24 bg-cream/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cinzel font-bold text-forest mb-4">
            {t.title}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div
          className="relative max-w-4xl mx-auto"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {gurus.map((guru) => (
                <div
                  key={guru.id}
                  className="min-w-full px-3 sm:px-8 py-6 sm:py-12"
                >
                  <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
                    <div className="relative">
                      <img
                        src={guru.imageUrl}
                        alt="Spiritual Guru blessing Annadhanam seva at Sabarimala"
                        className={`${guru.id === 1
                          ? 'w-40 h-40 min-[400px]:w-48 min-[400px]:h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72'
                          : 'w-44 h-44 min-[400px]:w-52 min-[400px]:h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80'
                        } rounded-full object-cover object-center shadow-lg bg-white/5 p-2`}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 rounded-full border-2 border-saffron/20 scale-105 sm:scale-110"></div>
                    </div>

                    <h3 className="text-lg sm:text-2xl font-cinzel text-forest font-semibold px-2">
                      {guru.name}
                    </h3>

                    <p className="text-gray-600 text-xs sm:text-base italic px-2">
                      {guru.association}
                    </p>

                    <blockquote className="text-gray-700 text-sm sm:text-lg italic max-w-md px-4 leading-relaxed">
                      "{guru.quote}"
                    </blockquote>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center space-x-1 sm:space-x-2 mt-4 sm:mt-8">
            {gurus.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="p-2 focus:outline-none"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'bg-saffron w-7 sm:w-8'
                      : 'bg-saffron/30 hover:bg-saffron/50 w-2'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto italic">
            {t.footerText}
          </p>
        </div>
      </div>
    </section>
  );
};