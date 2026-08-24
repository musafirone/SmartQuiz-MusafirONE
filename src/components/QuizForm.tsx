import React, { useState } from 'react';
import { Level } from '../types';
import { SUBJECTS } from '../data/subjects';
import { Sparkles, GraduationCap, BookOpen, Lightbulb, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

interface QuizFormProps {
  onGenerate: (data: { level: Level; subject: string; topic: string; difficulty: 'Mudah' | 'Sedang' | 'Sulit' }) => Promise<void>;
  isLoading: boolean;
}

export const QuizForm: React.FC<QuizFormProps> = ({ onGenerate, isLoading }) => {
  const [level, setLevel] = useState<Level>('SMP');
  const [subject, setSubject] = useState<string>('Ilmu Pengetahuan Alam (IPA)');
  const [customSubject, setCustomSubject] = useState<string>('');
  const [isCustomSubject, setIsCustomSubject] = useState<boolean>(false);
  const [topic, setTopic] = useState<string>('Tata Surya & Karakteristik Planet');
  const [difficulty, setDifficulty] = useState<'Mudah' | 'Sedang' | 'Sulit'>('Sedang');
  const [loadingStep, setLoadingStep] = useState<number>(0);

  // Filter subjects for current level
  const availableSubjects = SUBJECTS.filter((s) => s.levels.includes(level));

  // Suggested topics based on chosen subject
  const currentSubjectObj = SUBJECTS.find((s) => s.name === subject);
  const suggestedTopics = currentSubjectObj ? currentSubjectObj.suggestedTopics : [];

  const handleLevelChange = (newLevel: Level) => {
    setLevel(newLevel);
    const validSubjects = SUBJECTS.filter((s) => s.levels.includes(newLevel));
    if (validSubjects.length > 0 && !isCustomSubject) {
      setSubject(validSubjects[0].name);
      if (validSubjects[0].suggestedTopics.length > 0) {
        setTopic(validSubjects[0].suggestedTopics[0]);
      }
    }
  };

  const handleSubjectChange = (val: string) => {
    if (val === '__custom__') {
      setIsCustomSubject(true);
      setSubject('');
    } else {
      setIsCustomSubject(false);
      setSubject(val);
      const sub = SUBJECTS.find((s) => s.name === val);
      if (sub && sub.suggestedTopics.length > 0) {
        setTopic(sub.suggestedTopics[0]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = isCustomSubject ? customSubject.trim() : subject.trim();
    if (!finalSubject || !topic.trim()) return;

    setLoadingStep(1);
    const stepTimer1 = setTimeout(() => setLoadingStep(2), 1200);
    const stepTimer2 = setTimeout(() => setLoadingStep(3), 2600);

    try {
      await onGenerate({
        level,
        subject: finalSubject,
        topic: topic.trim(),
        difficulty,
      });
    } finally {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      setLoadingStep(0);
    }
  };

  return (
    <div className="bg-white border border-[#D0C9C0] rounded-3xl p-6 sm:p-8 shadow-sm backdrop-blur-md transition-all">
      {/* Header Form */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6EAD3] mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6EAD3] border border-[#D0C9C0] text-[#5F7161] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#5F7161]" />
            AI Quiz Generation Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5F7161] tracking-tight">
            Konfigurasi & Pembuatan Kuis
          </h2>
          <p className="text-[#6D4C3D] text-xs sm:text-sm mt-1">
            Pilih jenjang, mata pelajaran, dan topik materi untuk menghasilkan 5 butir soal pilihan ganda berstandar kurikulum nasional.
          </p>
        </div>

        {/* Level Badges Selector */}
        <div className="flex items-center gap-2 bg-[#FDFBF7] p-1.5 rounded-xl border border-[#D0C9C0] self-start md:self-auto">
          {(['SD', 'SMP', 'SMA'] as Level[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              id={`level-btn-${lvl}`}
              onClick={() => handleLevelChange(lvl)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                level === lvl
                  ? 'bg-[#5F7161] text-white shadow-sm font-bold'
                  : 'text-[#6D4C3D] hover:text-[#5F7161] hover:bg-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{lvl}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Jenjang Dropdown */}
          <div>
            <label htmlFor="select-jenjang" className="block text-xs font-bold uppercase tracking-wider text-[#A68A64] mb-2">
              1. Jenjang Pendidikan <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                id="select-jenjang"
                value={level}
                onChange={(e) => handleLevelChange(e.target.value as Level)}
                className="w-full bg-[#FDFBF7] border border-[#D0C9C0] rounded-xl px-4 py-3.5 text-sm text-[#2D2A26] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F7161] focus:border-[#5F7161] transition appearance-none cursor-pointer"
              >
                <option value="SD">SD (Sekolah Dasar - Kelas 1-6)</option>
                <option value="SMP">SMP (Sekolah Menengah Pertama - Kelas 7-9)</option>
                <option value="SMA">SMA / SMK (Sekolah Menengah Atas - Kelas 10-12)</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-[#A68A64]">
                <GraduationCap className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Mata Pelajaran Dropdown */}
          <div>
            <label htmlFor="select-mapel" className="block text-xs font-bold uppercase tracking-wider text-[#A68A64] mb-2">
              2. Mata Pelajaran <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                id="select-mapel"
                value={isCustomSubject ? '__custom__' : subject}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="w-full bg-[#FDFBF7] border border-[#D0C9C0] rounded-xl px-4 py-3.5 text-sm text-[#2D2A26] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F7161] focus:border-[#5F7161] transition appearance-none cursor-pointer"
              >
                {availableSubjects.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="__custom__">+ Mata Pelajaran Lainnya (Ketik Sendiri)</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-[#A68A64]">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Custom Subject Input if selected */}
        {isCustomSubject && (
          <div>
            <label htmlFor="input-custom-subject" className="block text-xs font-bold uppercase tracking-wider text-[#5F7161] mb-2">
              Ketik Nama Mata Pelajaran Kustom:
            </label>
            <input
              id="input-custom-subject"
              type="text"
              required
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              placeholder="Misal: Seni Budaya, Prakarya, Bahasa Daerah..."
              className="w-full bg-[#FDFBF7] border-2 border-[#5F7161] rounded-xl px-4 py-3.5 text-sm text-[#2D2A26] font-medium placeholder-[#A68A64]/60 focus:outline-none focus:ring-2 focus:ring-[#5F7161] transition"
            />
          </div>
        )}

        {/* Topik Materi Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="input-topik" className="block text-xs font-bold uppercase tracking-wider text-[#A68A64]">
              3. Topik Materi Spesifik <span className="text-rose-500">*</span>
            </label>
            <span className="text-[11px] text-[#A68A64]">Contoh topik umum atau sub-bab pelajaran</span>
          </div>
          <div className="relative">
            <input
              id="input-topik"
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Fotosintesis pada Tumbuhan, Hukum Gravitasi Newton, Sistem Peredaran Darah..."
              className="w-full bg-[#FDFBF7] border border-[#D0C9C0] rounded-xl px-4 py-3.5 text-sm text-[#2D2A26] font-medium placeholder-[#A68A64]/60 focus:outline-none focus:ring-2 focus:ring-[#5F7161] focus:border-[#5F7161] transition"
            />
          </div>

          {/* Quick Topic Suggestions */}
          {suggestedTopics.length > 0 && (
            <div className="mt-3">
              <span className="text-[11px] font-semibold text-[#6D4C3D] flex items-center gap-1 mb-2">
                <Lightbulb className="w-3.5 h-3.5 text-[#A68A64]" /> Contoh Topik Cepat:
              </span>
              <div className="flex flex-wrap gap-2">
                {suggestedTopics.map((sug, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTopic(sug)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition ${
                      topic === sug
                        ? 'bg-[#E6EAD3] border-[#5F7161] text-[#5F7161] font-bold shadow-sm'
                        : 'bg-[#FDFBF7] border-[#D0C9C0] text-[#6D4C3D] hover:bg-white hover:border-[#5F7161]'
                    }`}
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tingkat Kesulitan */}
        <div className="pt-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#A68A64] mb-2.5">
            4. Tingkat Kesulitan Soal
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'Mudah', label: 'Mudah', desc: 'Pemahaman Dasar & Fakta' },
              { id: 'Sedang', label: 'Sedang', desc: 'Aplikasi & Analisis Sedang' },
              { id: 'Sulit', label: 'HOTS / Sulit', desc: 'Penalaran Tinggi & Logika' },
            ].map((diff) => (
              <button
                key={diff.id}
                type="button"
                id={`difficulty-${diff.id}`}
                onClick={() => setDifficulty(diff.id as any)}
                className={`p-3 rounded-xl border text-left transition ${
                  difficulty === diff.id
                    ? 'bg-[#E6EAD3] border-2 border-[#5F7161] ring-1 ring-[#5F7161] text-[#2D2A26]'
                    : 'bg-[#FDFBF7] border border-[#D0C9C0] text-[#6D4C3D] hover:bg-white hover:border-[#5F7161]'
                }`}
              >
                <div className="text-xs sm:text-sm font-bold text-[#5F7161]">{diff.label}</div>
                <div className="text-[10px] text-[#6D4C3D] mt-0.5">{diff.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button & Live Progress Steps */}
        <div className="pt-4 border-t border-[#E6EAD3]">
          <button
            type="submit"
            id="btn-generate-quiz"
            disabled={isLoading}
            className={`w-full py-3.5 sm:py-4 px-6 rounded-xl font-bold text-sm sm:text-base text-white shadow-md flex items-center justify-center gap-3 transition-all ${
              isLoading
                ? 'bg-[#4A574C] cursor-not-allowed opacity-90'
                : 'bg-[#5F7161] hover:bg-[#4A574C] shadow-[#5F7161]/25 hover:shadow-lg hover:scale-[1.005]'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white" />
                <span>
                  {loadingStep === 1 && '1/3: Menghubungi Gemini AI...'}
                  {loadingStep === 2 && '2/3: Menyusun 5 Soal Pilihan Ganda & Pembahasan...'}
                  {loadingStep === 3 && '3/3: Memvalidasi Struktur JSON...'}
                  {loadingStep === 0 && 'Sedang Memproses Soal Kuis...'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#E6EAD3]" />
                <span>Generate 5 Soal (Gemini AI)</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {isLoading && (
            <div className="mt-4 p-4 rounded-2xl bg-[#E6EAD3] border border-[#D0C9C0] text-xs text-[#4A574C] flex items-center justify-between animate-pulse">
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#5F7161]" />
                Gemini 3.7 Flash sedang memformulasikan soal kurikulum jenjang {level}...
              </span>
              <span className="font-mono text-[#5F7161] font-bold">Format: JSON murni</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
