import React, { useState } from 'react';
import { PitchDeck } from './components/PitchDeck';
import { BrandBible } from './components/BrandBible';
import { AiAdvisor } from './components/AiAdvisor';
import { ViewMode } from './types';

function App() {
  const [view, setView] = useState<ViewMode>(ViewMode.HOME);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const renderContent = () => {
    switch (view) {
      case ViewMode.DECK:
        return <PitchDeck />;
      case ViewMode.BIBLE:
        return <BrandBible />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen text-center px-6 relative z-10">
            
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-[10%] left-[10%] text-9xl text-red-900 font-gothic opacity-20 select-none">†</div>
                <div className="absolute bottom-[10%] right-[10%] text-9xl text-red-900 font-gothic opacity-20 select-none">†</div>
            </div>

            <div className="max-w-4xl w-full border-4 double border-amber-700 p-12 bg-stone-950/90 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-500"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-500"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-500"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-500"></div>

              <div className="flex justify-center mb-8">
                <span className="text-amber-600 tracking-[0.5em] text-sm uppercase border-b border-amber-900 pb-2">Est. MMXVI</span>
              </div>

              <h1 className="text-6xl md:text-8xl text-stone-200 mb-6 font-gothic leading-none drop-shadow-lg">
                The Order of<br />
                <span className="text-red-700 text-shadow-red">Streetwear</span>
              </h1>
              
              <p className="text-lg md:text-xl text-stone-400 mb-12 italic tracking-wide max-w-xl mx-auto">
                "Herein lies the sacred blueprint for the next era of draped garments and cultural dominance."
              </p>
              
              <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full max-w-lg mx-auto">
                <button 
                  onClick={() => setView(ViewMode.DECK)}
                  className="w-full relative group"
                >
                  <div className="absolute inset-0 bg-red-900 transform translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform border border-red-950"></div>
                  <div className="relative border-2 border-amber-700 bg-stone-900 px-8 py-4 text-amber-500 font-gothic text-2xl tracking-wide group-hover:bg-red-950 group-hover:text-amber-200 transition-colors">
                    The Prophecy
                  </div>
                </button>

                <button 
                  onClick={() => setView(ViewMode.BIBLE)}
                  className="w-full relative group"
                >
                   <div className="absolute inset-0 bg-stone-800 transform translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform border border-stone-950"></div>
                  <div className="relative border-2 border-stone-600 bg-stone-900 px-8 py-4 text-stone-400 font-gothic text-2xl tracking-wide group-hover:bg-stone-800 group-hover:text-stone-200 transition-colors">
                    The Codex
                  </div>
                </button>
              </div>

              <div className="mt-16 flex justify-center">
                 <button 
                   onClick={() => setIsAiOpen(true)}
                   className="text-amber-700 hover:text-amber-500 font-serif italic text-lg flex items-center gap-3 transition-colors border-b border-transparent hover:border-amber-700"
                 >
                   <span className="text-2xl">⚡︎</span>
                   Consult the Guild Elders
                   <span className="text-2xl">⚡︎</span>
                 </button>
              </div>
            </div>
            
            <footer className="absolute bottom-8 w-full text-center opacity-50">
               <p className="text-xs text-stone-600 uppercase tracking-[0.3em]">
                 Nigo &bull; Staple &bull; Heaton &bull; Zoolander
               </p>
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-screen bg-stone-950 flex flex-col overflow-hidden text-stone-300 font-serif">
      
      {/* Top Navigation Bar */}
      {view !== ViewMode.HOME && (
        <header className="h-20 border-b-4 border-double border-stone-800 flex items-center justify-between px-8 bg-stone-950 flex-shrink-0 z-30 relative shadow-lg">
          <div 
            className="font-gothic text-3xl cursor-pointer text-stone-400 hover:text-red-700 transition-colors"
            onClick={() => setView(ViewMode.HOME)}
          >
            <span className="text-red-800">S</span>W<span className="text-stone-600 text-xl align-top">2026</span>
          </div>
          
          <div className="flex items-center space-x-8 bg-stone-900 px-6 py-2 rounded-sm border border-stone-800">
            <button 
              onClick={() => setView(ViewMode.DECK)}
              className={`text-lg transition-colors italic ${view === ViewMode.DECK ? 'text-amber-500 underline decoration-red-900' : 'text-stone-500 hover:text-stone-300'}`}
            >
              Prophecy
            </button>
            <span className="text-stone-700 text-xs">♦</span>
            <button 
              onClick={() => setView(ViewMode.BIBLE)}
              className={`text-lg transition-colors italic ${view === ViewMode.BIBLE ? 'text-amber-500 underline decoration-red-900' : 'text-stone-500 hover:text-stone-300'}`}
            >
              Codex
            </button>
          </div>

           <button 
              onClick={() => setIsAiOpen(true)}
              className="hidden md:flex text-amber-700 border border-amber-900/50 px-4 py-2 hover:bg-amber-900/20 hover:text-amber-500 transition-all items-center gap-2 font-gothic text-xl"
            >
              Consult
            </button>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
        {renderContent()}
      </main>

      {/* AI Sidebar */}
      <AiAdvisor isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </div>
  );
}

export default App;