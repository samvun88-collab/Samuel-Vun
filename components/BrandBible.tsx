import React from 'react';
import { BRAND_BIBLE } from '../constants';

export const BrandBible: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-full bg-stone-950 text-stone-300 overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-80 flex-shrink-0 border-r-4 border-double border-stone-800 bg-[#151311] md:h-full overflow-y-auto p-8 hidden md:block">
        <div className="mb-10 text-center">
            <h2 className="text-3xl font-gothic text-amber-600 mb-2">
                Index Librorum
            </h2>
            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-red-900 to-transparent"></div>
        </div>
        
        <nav className="space-y-6">
          {BRAND_BIBLE.map((section, idx) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="block w-full text-left group"
            >
              <span className="block text-xs font-serif text-stone-600 uppercase tracking-widest mb-1 group-hover:text-red-700 transition-colors">Chapter {idx + 1}</span>
              <span className="block text-lg font-serif italic text-stone-400 group-hover:text-amber-500 transition-colors">
                 {section.title.split('—')[1]}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-20 scroll-smooth bg-[#0c0a09] relative">
        <div className="max-w-3xl mx-auto space-y-32 pb-32">
          
          <header className="mb-24 text-center border-b border-stone-800 pb-16">
             <div className="text-6xl text-stone-800 mb-4 font-gothic opacity-50">†</div>
             <h1 className="text-7xl md:text-9xl font-gothic text-stone-200 mb-6 drop-shadow-lg">
               The Codex
             </h1>
             <p className="text-2xl text-amber-700/80 font-serif italic">
               The Sacred Texts of the 2026 Uprising
             </p>
          </header>

          {BRAND_BIBLE.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-12 relative">
              
              <div className="flex flex-col items-center mb-12 text-center">
                <span className="font-gothic text-stone-700 text-4xl mb-4 opacity-50">§</span>
                <h2 className="text-4xl md:text-5xl font-gothic text-amber-500 border-b-2 border-red-900/50 pb-4 px-8">
                  {section.title.split('—')[1]}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 gap-12 bg-[#171513] p-8 md:p-12 border border-stone-800 shadow-2xl relative">
                {/* Decorative borders for the card */}
                <div className="absolute top-2 left-2 w-full h-full border border-stone-800 pointer-events-none"></div>

                {section.content.subsections.map((sub, idx) => (
                  <div key={idx} className="group">
                    {sub.heading && (
                      <h3 className="text-stone-300 font-bold mb-4 uppercase text-sm tracking-[0.2em] font-serif border-l-4 border-amber-800 pl-4">
                        {sub.heading}
                      </h3>
                    )}
                    <div className="text-stone-400 leading-loose font-serif text-lg pl-5">
                      {Array.isArray(sub.body) ? (
                        <ul className="space-y-4">
                          {sub.body.map((line, i) => (
                            <li key={i} className="flex items-start">
                                <span className="text-amber-700 mr-3 text-sm mt-1">✦</span>
                                {line}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="first-letter:text-5xl first-letter:font-gothic first-letter:text-red-800 first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
                            {sub.body}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <div className="text-center pt-20 pb-10 text-stone-700 font-gothic text-2xl">
            Here ends the reading.
          </div>
        </div>
      </div>
    </div>
  );
};