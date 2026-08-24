import React, { useState } from 'react';
import { ASTRO_FRAMEWORK_FILES } from '../data/astroFrameworkCode';
import {
  Cloud,
  FileCode,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';

export const AstroFrameworkViewer: React.FC = () => {
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const currentFile = ASTRO_FRAMEWORK_FILES[selectedFileIndex];

  const handleCopy = (text: string, filename: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(filename);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Framework Overview */}
      <div className="bg-white border border-[#D0C9C0] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6EAD3] border border-[#D0C9C0] text-[#5F7161] text-xs font-bold mb-2">
              <Cloud className="w-3.5 h-3.5" />
              <span>Astro.js SSR + Cloudflare Workers Edge Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5F7161] tracking-tight">
              Kerangka Kerja Proyek Astro.js
            </h2>
            <p className="text-[#6D4C3D] text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              Arsitektur aplikasi lengkap <strong>SmartQuiz MusafirONE</strong> untuk target runtime <strong>Cloudflare Workers</strong>, lengkap dengan SSR API Endpoint Gemini AI dan antarmuka interaktif.
            </p>
          </div>

          {/* Quick Stats / Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-3.5 shadow-inner">
              <div className="text-[10px] text-[#A68A64] font-bold uppercase tracking-wider">Adapter</div>
              <div className="text-xs sm:text-sm font-bold text-[#5F7161] mt-0.5">@astrojs/cloudflare</div>
            </div>
            <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-3.5 shadow-inner">
              <div className="text-[10px] text-[#A68A64] font-bold uppercase tracking-wider">API Engine</div>
              <div className="text-xs sm:text-sm font-bold text-[#5F7161] mt-0.5">Gemini 3.7 Flash</div>
            </div>
            <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-3.5 shadow-inner col-span-2 sm:col-span-1">
              <div className="text-[10px] text-[#A68A64] font-bold uppercase tracking-wider">Developer</div>
              <div className="text-xs sm:text-sm font-bold text-[#A68A64] mt-0.5">@wargaminiofficial</div>
            </div>
          </div>
        </div>

        {/* Step by step deployment banner */}
        <div className="mt-6 pt-6 border-t border-[#E6EAD3] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-4 flex items-start gap-3">
            <div className="w-6 h-6 rounded-lg bg-[#5F7161] text-white font-bold flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
              1
            </div>
            <div>
              <span className="font-bold text-[#2D2A26] block">Install Dependencies</span>
              <span className="text-[#6D4C3D] text-[11px] font-mono mt-0.5 block bg-white px-2 py-0.5 rounded border border-[#D0C9C0]">npm install</span>
            </div>
          </div>

          <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-4 flex items-start gap-3">
            <div className="w-6 h-6 rounded-lg bg-[#5F7161] text-white font-bold flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
              2
            </div>
            <div>
              <span className="font-bold text-[#2D2A26] block">Set Secret Gemini API</span>
              <span className="text-[#6D4C3D] text-[11px] font-mono mt-0.5 block bg-white px-2 py-0.5 rounded border border-[#D0C9C0]">wrangler secret put GEMINI_API_KEY</span>
            </div>
          </div>

          <div className="bg-[#FDFBF7] border border-[#D0C9C0] rounded-2xl p-4 flex items-start gap-3">
            <div className="w-6 h-6 rounded-lg bg-[#A68A64] text-white font-bold flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
              3
            </div>
            <div>
              <span className="font-bold text-[#2D2A26] block">Deploy ke Cloudflare</span>
              <span className="text-[#6D4C3D] text-[11px] font-mono mt-0.5 block bg-white px-2 py-0.5 rounded border border-[#D0C9C0]">npm run deploy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Code Browser */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File Navigator Sidebar */}
        <div className="lg:col-span-4 bg-white border border-[#D0C9C0] rounded-3xl p-4 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A68A64] px-3 py-1 flex items-center justify-between">
            <span>Berkas Proyek Astro</span>
            <span className="text-[10px] bg-[#E6EAD3] text-[#5F7161] font-bold px-2 py-0.5 rounded-full border border-[#D0C9C0]">
              {ASTRO_FRAMEWORK_FILES.length} Files
            </span>
          </div>

          <div className="space-y-1">
            {ASTRO_FRAMEWORK_FILES.map((file, idx) => {
              const isSelected = selectedFileIndex === idx;
              return (
                <button
                  key={file.filename}
                  onClick={() => setSelectedFileIndex(idx)}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#5F7161] text-white font-bold shadow-sm'
                      : 'text-[#6D4C3D] hover:bg-[#FDFBF7] hover:text-[#5F7161]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileCode className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-white' : 'text-[#5F7161]'}`} />
                    <div className="truncate">
                      <div className="truncate text-xs font-semibold">{file.filename}</div>
                      <div className={`text-[10px] truncate ${isSelected ? 'text-[#E6EAD3]' : 'text-[#A68A64]'}`}>
                        {file.path}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 ${isSelected ? 'text-white' : 'text-[#D0C9C0]'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Content Viewer */}
        <div className="lg:col-span-8 bg-[#23201D] border border-[#4A574C]/60 rounded-3xl overflow-hidden shadow-lg">
          {/* Top Bar of Viewer */}
          <div className="bg-[#1C1A17] px-5 py-3.5 border-b border-[#3D3833] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono font-semibold text-[#E6EAD3] truncate">
                {currentFile.path}
              </span>
            </div>

            <button
              onClick={() => handleCopy(currentFile.content, currentFile.filename)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2D2A26] hover:bg-[#3D3833] text-[#FDFBF7] text-xs font-medium border border-[#4A574C] transition shadow-sm"
            >
              {copiedFile === currentFile.filename ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#E6EAD3]" />
                  <span className="text-[#E6EAD3] font-bold">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#A68A64]" />
                  <span>Salin Kode</span>
                </>
              )}
            </button>
          </div>

          {/* Description banner */}
          <div className="bg-[#2D2A26]/80 px-5 py-2.5 border-b border-[#3D3833] text-[11px] text-[#D0C9C0]">
            {currentFile.description}
          </div>

          {/* Code Viewer Container */}
          <div className="p-5 overflow-x-auto max-h-[580px] bg-[#1C1A17] font-mono text-xs text-[#E6EAD3] leading-relaxed select-text">
            <pre>
              <code>{currentFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
