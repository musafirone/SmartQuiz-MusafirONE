import React from 'react';
import { Sparkles, Code2, Layers, BookOpenCheck } from 'lucide-react';

interface NavbarProps {
  activeTab: 'quiz' | 'framework';
  onTabChange: (tab: 'quiz' | 'framework') => void;
  hasActiveQuiz?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, hasActiveQuiz }) => {
  const profilePhotoUrl = 'https://unavatar.io/musafirone302@gmail.com';
  const fallbackPhotoUrl = 'https://api.dicebear.com/7.x/identicon/svg?seed=musafirone302';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E6EAD3] shadow-sm transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer" onClick={() => onTabChange('quiz')}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl ring-2 ring-[#D0C9C0] p-0.5 bg-[#5F7161] overflow-hidden shadow-sm transition group-hover:scale-105">
              <img
                src={profilePhotoUrl}
                alt="Logo MusafirONE"
                className="w-full h-full object-cover rounded-[9px]"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackPhotoUrl;
                }}
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#5F7161] rounded-full border-2 border-white ring-1 ring-[#D0C9C0]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-[#5F7161] tracking-tight">
                SmartQuiz <span className="text-[#A68A64]">MusafirONE</span>
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E6EAD3] text-[#5F7161] border border-[#D0C9C0]">
                <Sparkles className="w-3 h-3 text-[#5F7161]" />
                Gemini AI
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-[#6D4C3D] flex items-center gap-1.5">
              <span>Target: Cloudflare Workers</span>
              <span className="text-[#D0C9C0]">•</span>
              <span className="text-[#5F7161] font-semibold">Astro.js Framework</span>
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2">
          <nav className="flex items-center p-1 bg-[#FDFBF7] rounded-xl border border-[#D0C9C0]">
            <button
              id="tab-quiz"
              onClick={() => onTabChange('quiz')}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'quiz'
                  ? 'bg-[#5F7161] text-white shadow-sm font-bold'
                  : 'text-[#6D4C3D] hover:text-[#5F7161] hover:bg-white'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Kuis Interaktif</span>
              {hasActiveQuiz && activeTab !== 'quiz' && (
                <span className="w-2 h-2 rounded-full bg-[#5F7161] animate-pulse" />
              )}
            </button>

            <button
              id="tab-framework"
              onClick={() => onTabChange('framework')}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'framework'
                  ? 'bg-[#5F7161] text-white shadow-sm font-bold'
                  : 'text-[#6D4C3D] hover:text-[#5F7161] hover:bg-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">File Astro.js & CF Worker</span>
              <span className="sm:hidden">Kode Astro</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
