import React from 'react';
import { Sparkles, ExternalLink, ShieldCheck, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  const profilePhotoUrl = 'https://unavatar.io/musafirone302@gmail.com';
  const fallbackPhotoUrl = 'https://api.dicebear.com/7.x/identicon/svg?seed=musafirone302';

  return (
    <footer className="mt-auto border-t border-[#E6EAD3] bg-white text-[#6D4C3D] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Identity */}
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl ring-2 ring-[#D0C9C0] p-0.5 bg-[#5F7161] overflow-hidden shadow-sm">
              <img
                src={profilePhotoUrl}
                alt="Logo MusafirONE"
                className="w-full h-full object-cover rounded-[8px]"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackPhotoUrl;
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#5F7161] text-sm">SmartQuiz MusafirONE</span>
                <span className="text-[10px] bg-[#E6EAD3] text-[#5F7161] font-semibold px-2 py-0.5 rounded-md border border-[#D0C9C0]">
                  Cloudflare Workers Ready
                </span>
              </div>
              <p className="text-xs text-[#6D4C3D]">
                Aplikasi kuis interaktif bertenaga Google Gemini 3.7 Flash AI
              </p>
            </div>
          </div>

          {/* Developer Attribution - MANDATORY */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right">
            <div className="flex items-center gap-2 bg-[#FDFBF7] border border-[#D0C9C0] rounded-xl px-4 py-2 shadow-sm">
              <span className="text-xs text-[#A68A64] font-medium">Pengembang:</span>
              <a
                href="https://instagram.com/wargaminiofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5F7161] hover:text-[#4A574C] transition hover:underline"
              >
                <span>Developer by @wargaminiofficial</span>
                <ExternalLink className="w-3 h-3 text-[#5F7161]" />
              </a>
            </div>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-6 pt-6 border-t border-[#E6EAD3] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#A68A64]">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1 text-[#6D4C3D]">
              <Zap className="w-3.5 h-3.5 text-[#5F7161]" /> Astro.js SSR & Cloudflare Workers
            </span>
            <span className="flex items-center gap-1 text-[#6D4C3D]">
              <Sparkles className="w-3.5 h-3.5 text-[#5F7161]" /> Gemini 3.7 Flash JSON Output
            </span>
            <span className="flex items-center gap-1 text-[#6D4C3D]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5F7161]" /> Standar Kurikulum Nasional
            </span>
          </div>
          <div className="text-xs text-[#A68A64] font-medium">
            © {new Date().getFullYear()} SmartQuiz MusafirONE
          </div>
        </div>
      </div>
    </footer>
  );
};
