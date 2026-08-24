import { AstroFrameworkFile } from '../types';

export const ASTRO_FRAMEWORK_FILES: AstroFrameworkFile[] = [
  {
    filename: 'index.astro',
    path: 'src/pages/index.astro',
    language: 'astro',
    description: 'Halaman utama kuis interaktif Astro.js dengan reactive state (Vanilla JS), navbar, logo profil, dan footer @wargaminiofficial.',
    content: `---
// SmartQuiz MusafirONE - Astro.js Page
// Target: Cloudflare Workers
const pageTitle = "SmartQuiz MusafirONE - Kuis Interaktif AI";
const profilePhotoUrl = "https://unavatar.io/musafirone302@gmail.com";
const developerHandle = "@wargaminiofficial";
---

<html lang="id">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{pageTitle}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
      body { font-family: 'Plus Jakarta Sans', sans-serif; }
    </style>
  </head>
  <body class="bg-slate-900 text-slate-100 min-h-screen flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
    <!-- Navbar -->
    <header class="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <!-- Logo Foto Profil MusafirONE -->
          <div class="relative w-10 h-10 rounded-xl ring-2 ring-indigo-500/40 p-0.5 bg-gradient-to-tr from-indigo-600 to-cyan-400 overflow-hidden shadow-lg shadow-indigo-500/20">
            <img 
              src={profilePhotoUrl} 
              alt="Logo MusafirONE" 
              class="w-full h-full object-cover rounded-[10px]"
              onerror="this.src='https://api.dicebear.com/7.x/identicon/svg?seed=musafirone302'"
            />
          </div>
          <div>
            <span class="text-lg font-bold bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
              SmartQuiz MusafirONE
            </span>
            <span class="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Cloudflare Worker + Gemini AI
            </span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-slate-400 hidden sm:inline">Pengembang:</span>
          <span class="text-xs font-medium text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2.5 py-1 rounded-lg">
            {developerHandle}
          </span>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
      <!-- Section Form Pembuatan Kuis -->
      <section id="quiz-setup" class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm mb-8">
        <div class="mb-6">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Generator Kuis Pintar Otomatis
          </h1>
          <p class="text-slate-400 text-sm mt-1">
            Pilih jenjang sekolah, mata pelajaran, dan topik materi untuk menghasilkan 5 soal pilihan ganda interaktif berstandar nasional.
          </p>
        </div>

        <form id="quiz-form" class="space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Dropdown Jenjang -->
            <div>
              <label for="jenjang" class="block text-sm font-semibold text-slate-300 mb-2">
                Jenjang Pendidikan <span class="text-rose-400">*</span>
              </label>
              <select 
                id="jenjang" 
                name="jenjang" 
                required 
                class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                <option value="SD">SD (Sekolah Dasar)</option>
                <option value="SMP" selected>SMP (Sekolah Menengah Pertama)</option>
                <option value="SMA">SMA (Sekolah Menengah Atas)</option>
              </select>
            </div>

            <!-- Dropdown Mata Pelajaran -->
            <div>
              <label for="mapel" class="block text-sm font-semibold text-slate-300 mb-2">
                Mata Pelajaran <span class="text-rose-400">*</span>
              </label>
              <select 
                id="mapel" 
                name="mapel" 
                required 
                class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                <option value="Ilmu Pengetahuan Alam (IPA)">Ilmu Pengetahuan Alam (IPA)</option>
                <option value="Matematika">Matematika</option>
                <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                <option value="Bahasa Inggris">Bahasa Inggris</option>
                <option value="Ilmu Pengetahuan Sosial (IPS)">Ilmu Pengetahuan Sosial (IPS)</option>
                <option value="Pendidikan Pancasila & Kewarganegaraan (PPKn)">PPKn</option>
                <option value="Informatika">Informatika</option>
                <option value="Pendidikan Agama Islam">Pendidikan Agama Islam</option>
                <option value="Fisika">Fisika (SMA)</option>
                <option value="Kimia">Kimia (SMA)</option>
                <option value="Biologi">Biologi (SMA)</option>
                <option value="Geografi">Geografi (SMA)</option>
                <option value="Ekonomi">Ekonomi (SMA)</option>
                <option value="Sosiologi">Sosiologi (SMA)</option>
              </select>
            </div>
          </div>

          <!-- Input Topik Materi -->
          <div>
            <label for="topik" class="block text-sm font-semibold text-slate-300 mb-2">
              Topik Materi Spesifik <span class="text-rose-400">*</span>
            </label>
            <input 
              type="text" 
              id="topik" 
              name="topik" 
              required 
              placeholder="Contoh: Tata Surya dan Planet, Hukum Newton, Fotosintesis Tumbuhan..." 
              class="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <!-- Tombol Submit -->
          <button 
            type="submit" 
            id="btn-generate" 
            class="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition duration-200 flex items-center justify-center gap-2"
          >
            <span id="btn-text">Generate 5 Soal dengan Gemini AI</span>
            <span id="btn-loader" class="hidden animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
          </button>
        </form>
      </section>

      <!-- Section Interactive Quiz Player (Hidden by default) -->
      <section id="quiz-player" class="hidden space-y-6">
        <!-- Quiz Header Banner -->
        <div class="bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-800/50 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span id="badge-jenjang" class="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">SD</span>
            <h2 id="quiz-title" class="text-xl font-bold text-white mt-1">Kuis IPA</h2>
            <p id="quiz-subtitle" class="text-xs text-slate-400">Topik: Tata Surya</p>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-right">
              <span class="text-xs text-slate-400">Skor Saat Ini</span>
              <p id="live-score" class="text-lg font-extrabold text-emerald-400">0 / 5 (0%)</p>
            </div>
            <button id="btn-reset-quiz" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl border border-slate-700 transition">
              Buat Kuis Baru
            </button>
          </div>
        </div>

        <!-- Questions Container -->
        <div id="questions-container" class="space-y-6"></div>

        <!-- Result Card (Shown when all answered) -->
        <div id="result-summary" class="hidden bg-slate-800/90 border border-slate-700 rounded-2xl p-6 text-center space-y-4">
          <h3 class="text-2xl font-bold text-white">🎉 Kuis Selesai!</h3>
          <p id="result-text" class="text-slate-300 text-base font-medium">Anda berhasil menjawab 5 dari 5 soal.</p>
          <div class="flex justify-center gap-3">
            <button id="btn-retry" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition">
              Ulangi Kuis Ini
            </button>
            <button id="btn-create-another" class="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-xl text-sm transition">
              Buat Topik Lain
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="mt-auto border-t border-slate-800 bg-slate-950/80 py-6">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg ring-1 ring-indigo-500/40 p-0.5 bg-gradient-to-tr from-indigo-600 to-cyan-400 overflow-hidden">
            <img 
              src={profilePhotoUrl} 
              alt="Logo MusafirONE" 
              class="w-full h-full object-cover rounded-[6px]"
              onerror="this.src='https://api.dicebear.com/7.x/identicon/svg?seed=musafirone302'"
            />
          </div>
          <span class="text-sm font-semibold text-slate-300">SmartQuiz MusafirONE</span>
        </div>
        <p class="text-xs text-slate-400">
          Developer by <a href="https://instagram.com/wargaminiofficial" target="_blank" rel="noopener noreferrer" class="text-indigo-400 hover:underline font-semibold">{developerHandle}</a>
        </p>
      </div>
    </footer>

    <!-- Client-side Interactive Script (Vanilla JS / Astro Script) -->
    <script>
      let currentQuizData = null;
      let userAnswers = {};

      const form = document.getElementById('quiz-form');
      const btnGenerate = document.getElementById('btn-generate');
      const btnText = document.getElementById('btn-text');
      const btnLoader = document.getElementById('btn-loader');
      const quizSetup = document.getElementById('quiz-setup');
      const quizPlayer = document.getElementById('quiz-player');
      const questionsContainer = document.getElementById('questions-container');
      const quizTitle = document.getElementById('quiz-title');
      const quizSubtitle = document.getElementById('quiz-subtitle');
      const badgeJenjang = document.getElementById('badge-jenjang');
      const liveScore = document.getElementById('live-score');
      const resultSummary = document.getElementById('result-summary');
      const resultText = document.getElementById('result-text');
      const btnResetQuiz = document.getElementById('btn-reset-quiz');
      const btnRetry = document.getElementById('btn-retry');
      const btnCreateAnother = document.getElementById('btn-create-another');

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const jenjang = document.getElementById('jenjang').value;
        const mapel = document.getElementById('mapel').value;
        const topik = document.getElementById('topik').value.trim();

        if (!topik) return;

        btnText.textContent = "Sedang Membuat 5 Soal...";
        btnLoader.classList.remove('hidden');
        btnGenerate.disabled = true;

        try {
          const res = await fetch('/api/generate-quiz', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ level: jenjang, subject: mapel, topic: topik })
          });

          const json = await res.json();
          if (!res.ok || !json.success) {
            throw new Error(json.error || 'Gagal membuat kuis.');
          }

          currentQuizData = json.data;
          userAnswers = {};
          renderQuiz(currentQuizData);
          quizSetup.classList.add('hidden');
          quizPlayer.classList.remove('hidden');
        } catch (err) {
          alert('Error: ' + err.message);
        } finally {
          btnText.textContent = "Generate 5 Soal dengan Gemini AI";
          btnLoader.classList.add('hidden');
          btnGenerate.disabled = false;
        }
      });

      function renderQuiz(data) {
        quizTitle.textContent = data.title || \`Kuis \${data.subject}\`;
        quizSubtitle.textContent = \`Mata Pelajaran: \${data.subject} | Topik: \${data.topic}\`;
        badgeJenjang.textContent = data.level;
        questionsContainer.innerHTML = '';
        resultSummary.classList.add('hidden');
        updateScore();

        data.questions.forEach((q, idx) => {
          const card = document.createElement('div');
          card.className = "bg-slate-800/80 border border-slate-700/70 rounded-2xl p-5 sm:p-6 shadow-md transition";
          card.id = \`q-card-\${idx}\`;

          card.innerHTML = \`
            <div class="flex items-start justify-between gap-3 mb-4">
              <span class="px-2.5 py-1 rounded-md bg-slate-700 text-slate-300 font-bold text-xs">
                Soal #\${idx + 1}
              </span>
              <span id="status-badge-\${idx}" class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-700/50 text-slate-400">
                Belum Dijawab
              </span>
            </div>
            <p class="text-base font-semibold text-slate-100 mb-5 leading-relaxed">
              \${q.question}
            </p>
            <div class="grid grid-cols-1 gap-2.5" id="options-grid-\${idx}">
              \${['A', 'B', 'C', 'D'].map(optKey => \`
                <button 
                  type="button" 
                  data-qidx="\${idx}" 
                  data-opt="\${optKey}"
                  class="option-btn w-full text-left p-3.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-700/50 hover:border-slate-600 transition flex items-start gap-3 text-slate-200"
                >
                  <span class="w-6 h-6 flex items-center justify-center rounded-md font-bold text-xs bg-slate-800 border border-slate-700 text-indigo-300 flex-shrink-0 mt-0.5">
                    \${optKey}
                  </span>
                  <span class="text-sm flex-1 leading-snug">\${q.options[optKey]}</span>
                </button>
              \`).join('')}
            </div>
            <div id="explanation-\${idx}" class="hidden mt-4 p-4 rounded-xl border text-sm leading-relaxed transition"></div>
          \`;

          questionsContainer.appendChild(card);
        });

        // Add click listeners to option buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const targetBtn = e.currentTarget;
            const qIdx = parseInt(targetBtn.getAttribute('data-qidx'), 10);
            const chosen = targetBtn.getAttribute('data-opt');
            handleAnswer(qIdx, chosen);
          });
        });
      }

      function handleAnswer(qIdx, chosen) {
        if (userAnswers[qIdx]) return; // Already answered
        userAnswers[qIdx] = chosen;

        const q = currentQuizData.questions[qIdx];
        const isCorrect = chosen === q.correctAnswer;
        const statusBadge = document.getElementById(\`status-badge-\${qIdx}\`);
        const explanationEl = document.getElementById(\`explanation-\${qIdx}\`);
        const grid = document.getElementById(\`options-grid-\${qIdx}\`);
        const buttons = grid.querySelectorAll('.option-btn');

        buttons.forEach(btn => {
          const opt = btn.getAttribute('data-opt');
          btn.disabled = true;
          if (opt === q.correctAnswer) {
            btn.className = "option-btn w-full text-left p-3.5 rounded-xl border border-emerald-500 bg-emerald-950/40 text-emerald-200 flex items-start gap-3";
          } else if (opt === chosen && !isCorrect) {
            btn.className = "option-btn w-full text-left p-3.5 rounded-xl border border-rose-500 bg-rose-950/40 text-rose-200 flex items-start gap-3";
          } else {
            btn.className = "option-btn w-full text-left p-3.5 rounded-xl border border-slate-800 bg-slate-900/30 opacity-60 flex items-start gap-3 text-slate-400";
          }
        });

        if (isCorrect) {
          statusBadge.textContent = "Benar ✓";
          statusBadge.className = "text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
        } else {
          statusBadge.textContent = "Salah ✗";
          statusBadge.className = "text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30";
        }

        explanationEl.classList.remove('hidden');
        explanationEl.className = isCorrect 
          ? "mt-4 p-4 rounded-xl border border-emerald-800/60 bg-emerald-950/30 text-emerald-200 text-sm"
          : "mt-4 p-4 rounded-xl border border-amber-800/60 bg-amber-950/30 text-amber-200 text-sm";

        explanationEl.innerHTML = \`
          <div class="font-bold flex items-center gap-1.5 mb-1 \${isCorrect ? 'text-emerald-300' : 'text-amber-300'}">
            <span>\${isCorrect ? '💡 Pembahasan (Jawaban Anda Tepat):' : '💡 Pembahasan (Jawaban Benar: ' + q.correctAnswer + '):'}</span>
          </div>
          <p class="text-slate-200 text-xs sm:text-sm">\${q.explanation}</p>
        \`;

        updateScore();
      }

      function updateScore() {
        const total = currentQuizData?.questions?.length || 5;
        let correctCount = 0;
        let answeredCount = 0;

        Object.keys(userAnswers).forEach(idx => {
          answeredCount++;
          if (userAnswers[idx] === currentQuizData.questions[idx].correctAnswer) {
            correctCount++;
          }
        });

        const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
        liveScore.textContent = \`\${correctCount} / \${total} (\${percent}%)\`;

        if (answeredCount === total) {
          resultSummary.classList.remove('hidden');
          resultText.innerHTML = \`Skor Akhir Anda: <strong class="text-emerald-400 text-xl">\${percent} / 100</strong> (\${correctCount} dari \${total} soal benar).\`;
        }
      }

      btnResetQuiz.addEventListener('click', () => {
        quizPlayer.classList.add('hidden');
        quizSetup.classList.remove('hidden');
      });

      btnCreateAnother.addEventListener('click', () => {
        quizPlayer.classList.add('hidden');
        quizSetup.classList.remove('hidden');
      });

      btnRetry.addEventListener('click', () => {
        userAnswers = {};
        renderQuiz(currentQuizData);
      });
    </script>
  </body>
</html>
`,
  },
  {
    filename: 'generate-quiz.ts',
    path: 'src/pages/api/generate-quiz.ts',
    language: 'typescript',
    description: 'Astro API endpoint untuk Cloudflare Workers yang memanggil Gemini API dengan format output JSON terstruktur.',
    content: `import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { level, subject, topic, difficulty = 'Sedang' } = body;

    if (!level || !subject || !topic) {
      return new Response(
        JSON.stringify({ error: 'Jenjang, mata pelajaran, dan topik materi wajib diisi.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Mengambil API Key dari Cloudflare Workers runtime environment
    const env = (locals as any)?.runtime?.env || process.env;
    const apiKey = env?.GEMINI_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({ 
          error: 'GEMINI_API_KEY belum disetel. Jalankan "npx wrangler secret put GEMINI_API_KEY" di Cloudflare Workers.' 
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });

    const prompt = \`Anda adalah seorang guru dan pembuat soal profesional di Indonesia.
Buatlah 5 butir soal pilihan ganda (dengan pilihan A, B, C, D) berkualitas tinggi untuk:
- Jenjang Pendidikan: \${level} (SD/SMP/SMA)
- Mata Pelajaran: \${subject}
- Topik Materi: \${topic}
- Tingkat Kesulitan: \${difficulty}

Kriteria Soal:
1. Relevan dengan kurikulum di Indonesia (Kurikulum Merdeka / K13).
2. Pilihan jawaban harus jelas, tidak ambigu, dan hanya ada 1 jawaban yang benar (A, B, C, atau D).
3. Setiap butir soal WAJIB menyertakan 'explanation' (alasan jawaban/pembahasan lengkap yang edukatif).
4. Output WAJIB berformat JSON murni sesuai skema.\`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Anda adalah asisten pembuatan kuis pendidikan Indonesia bernama SmartQuiz MusafirONE. Hasilkan data soal kuis dalam format JSON murni.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Judul kuis' },
            level: { type: Type.STRING, description: 'Jenjang (SD, SMP, SMA)' },
            subject: { type: Type.STRING, description: 'Mata Pelajaran' },
            topic: { type: Type.STRING, description: 'Topik Materi' },
            questions: {
              type: Type.ARRAY,
              description: 'Daftar 5 butir soal pilihan ganda',
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER, description: 'Nomor soal 1-5' },
                  question: { type: Type.STRING, description: 'Pertanyaan' },
                  options: {
                    type: Type.OBJECT,
                    properties: {
                      A: { type: Type.STRING, description: 'Pilihan A' },
                      B: { type: Type.STRING, description: 'Pilihan B' },
                      C: { type: Type.STRING, description: 'Pilihan C' },
                      D: { type: Type.STRING, description: 'Pilihan D' },
                    },
                    required: ['A', 'B', 'C', 'D'],
                  },
                  correctAnswer: { type: Type.STRING, description: 'Kunci jawaban (A, B, C, atau D)' },
                  explanation: { type: Type.STRING, description: 'Pembahasan lengkap dan alasan jawaban benar' },
                },
                required: ['id', 'question', 'options', 'correctAnswer', 'explanation'],
              },
            },
          },
          required: ['title', 'level', 'subject', 'topic', 'questions'],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Tidak ada output dari model AI.');
    }

    const parsed = JSON.parse(responseText);

    return new Response(JSON.stringify({ success: true, data: parsed }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Gagal memproses soal kuis.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
`,
  },
  {
    filename: 'astro.config.mjs',
    path: 'astro.config.mjs',
    language: 'javascript',
    description: 'Konfigurasi Astro dengan adapter @astrojs/cloudflare untuk deployment ke Cloudflare Workers.',
    content: `import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'cloudflare',
    platformProxy: {
      enabled: true,
    },
  }),
  integrations: [tailwind()],
});
`,
  },
  {
    filename: 'wrangler.jsonc',
    path: 'wrangler.jsonc',
    language: 'json',
    description: 'Konfigurasi Cloudflare Workers (Wrangler) dengan nodejs_compat dan environment variables.',
    content: `{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "smartquiz-musafirone",
  "main": "./dist/_worker.js/index.js",
  "compatibility_date": "2026-08-24",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "assets": {
    "binding": "ASSETS",
    "directory": "./dist"
  },
  "vars": {
    "APP_NAME": "SmartQuiz MusafirONE",
    "DEVELOPER": "@wargaminiofficial"
  }
}
`,
  },
  {
    filename: 'package.json',
    path: 'package.json (Astro)',
    language: 'json',
    description: 'Daftar dependencies untuk proyek Astro.js + Cloudflare Workers.',
    content: `{
  "name": "smartquiz-musafirone",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "deploy": "astro build && wrangler deploy"
  },
  "dependencies": {
    "@astrojs/cloudflare": "^12.0.0",
    "@astrojs/tailwind": "^5.1.0",
    "@google/genai": "^2.4.0",
    "astro": "^5.0.0",
    "tailwindcss": "^3.4.0"
  },
  "devDependencies": {
    "wrangler": "^3.90.0"
  }
}
`,
  },
  {
    filename: 'README.md',
    path: 'README.md',
    language: 'markdown',
    description: 'Petunjuk langkah demi langkah menjalankan dan mendeploy SmartQuiz MusafirONE ke Cloudflare Workers.',
    content: `# SmartQuiz MusafirONE (Astro.js + Cloudflare Workers)

Aplikasi kuis interaktif bertenaga **Google Gemini AI** yang dibuat untuk **MusafirONE** oleh **@wargaminiofficial**.

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repository atau buat folder proyek**
2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`
3. **Setel Environment Variable:**
   Buat file \`.env\` dan tambahkan:
   \`\`\`env
   GEMINI_API_KEY=kunci_api_gemini_anda
   \`\`\`
4. **Jalankan local development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

## ☁️ Cara Deploy ke Cloudflare Workers

1. **Login ke Cloudflare via Wrangler CLI:**
   \`\`\`bash
   npx wrangler login
   \`\`\`
2. **Simpan Secret GEMINI_API_KEY ke Cloudflare:**
   \`\`\`bash
   npx wrangler secret put GEMINI_API_KEY
   \`\`\`
   *(Ketikkan API key Gemini Anda saat diminta)*

3. **Deploy:**
   \`\`\`bash
   npm run deploy
   \`\`\`

Aplikasi kuis Anda akan aktif secara global di edge network Cloudflare!
`,
  },
];
