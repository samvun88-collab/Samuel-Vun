import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES } from '../constants';
import { Slide } from '../types';

export const PitchDeck: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const currentSlide: Slide = SLIDES[currentIndex];

  const nextSlide = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="flex flex-col h-full bg-stone-950 text-stone-200 overflow-hidden relative">
      
      {/* Decorative Background */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-5">
        <div className="w-[80%] h-[80%] border-[20px] border-stone-800 rounded-full"></div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-6 md:px-20 py-12 relative z-10">
        <div key={currentIndex} className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          <div className="flex flex-col md:flex-row gap-0 shadow-2xl">
            {/* Left Page (Title) */}
            <div className="md:w-1/3 bg-[#1c1917] p-8 border-y-4 border-l-4 border-double border-amber-900/50 flex flex-col justify-center relative min-h-[400px]">
                <div className="absolute top-4 left-4 text-amber-800/20 text-6xl font-gothic">I</div>
                
                <h4 className="text-red-800 text-lg font-bold tracking-widest mb-4 font-serif italic border-b border-red-900/30 pb-2">
                 Chapter {currentSlide.idToRoman ? currentSlide.idToRoman : currentSlide.id}
                </h4>
                <h1 className="text-4xl md:text-5xl text-amber-500 font-gothic leading-tight mb-6 drop-shadow-md">
                {currentSlide.title}
                </h1>
                {currentSlide.subtitle && (
                <p className="text-lg text-stone-400 font-serif leading-relaxed italic">
                    "{currentSlide.subtitle}"
                </p>
                )}
            </div>

            {/* Right Page (Content) */}
            <div className="md:w-2/3 bg-[#292524] p-8 border-4 border-double border-amber-700/30 flex flex-col justify-center relative min-h-[400px]">
                {/* Corner Accents */}
                <div className="absolute top-0 right-0 border-t-[20px] border-r-[20px] border-t-amber-900 border-r-transparent"></div>
                
                <div className="relative z-10">
                    {currentSlide.content.type === 'text' && (
                    <p className="text-2xl md:text-3xl font-gothic text-stone-300 text-center">
                        {currentSlide.content.text}
                    </p>
                    )}

                    {currentSlide.content.type === 'list' && (
                    <ul className="space-y-4 font-serif text-lg">
                        {currentSlide.content.items?.map((item, idx) => (
                        <li key={idx} className="flex items-start text-stone-300 border-b border-stone-800 pb-2 last:border-0">
                            <span className="text-red-700 mr-3 text-xl">❧</span>
                            {item}
                        </li>
                        ))}
                    </ul>
                    )}

                    {(currentSlide.content.type === 'key-value' || currentSlide.content.type === 'roadmap') && (
                    <div className="grid grid-cols-1 gap-6">
                        {currentSlide.content.pairs?.map((pair, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-baseline">
                            <h3 className="text-amber-600 font-gothic text-2xl w-48 shrink-0">{pair.key}</h3>
                            <p className="text-stone-400 font-serif text-lg italic">{pair.value}</p>
                        </div>
                        ))}
                    </div>
                    )}

                    {currentSlide.content.type === 'quote' && (
                    <div className="text-center py-8 px-4 border-t border-b border-stone-700">
                        <blockquote className="text-3xl md:text-4xl font-gothic text-stone-200 mb-6 leading-tight">
                        "{currentSlide.content.text}"
                        </blockquote>
                        <cite className="text-red-500 not-italic font-serif text-sm tracking-widest uppercase">
                        — {currentSlide.content.author}
                        </cite>
                    </div>
                    )}
                </div>
            </div>
          </div>

        </div>
      </div>

      {/* Navigation Controls */}
      <div className="h-20 border-t-4 border-double border-stone-800 flex items-center justify-between px-12 bg-stone-950 z-20">
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className={`font-gothic text-xl transition-colors ${
            currentIndex === 0 ? 'text-stone-800 cursor-not-allowed' : 'text-stone-500 hover:text-amber-500'
          }`}
        >
          ← Previous Scroll
        </button>

        <div className="flex gap-2">
            {SLIDES.map((_, idx) => (
                 <div key={idx} className={`w-2 h-2 rotate-45 border border-stone-700 ${idx === currentIndex ? 'bg-amber-600' : 'bg-transparent'}`}></div>
            ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentIndex === SLIDES.length - 1}
          className={`font-gothic text-xl transition-colors ${
            currentIndex === SLIDES.length - 1 ? 'text-stone-800 cursor-not-allowed' : 'text-stone-500 hover:text-amber-500'
          }`}
        >
          Next Scroll →
        </button>
      </div>
    </div>
  );
};