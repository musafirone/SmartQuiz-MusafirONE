import type { APIRoute } from 'astro';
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

    const prompt = `Anda adalah seorang guru dan pembuat soal profesional di Indonesia.
Buatlah 5 butir soal pilihan ganda (dengan pilihan A, B, C, D) berkualitas tinggi untuk:
- Jenjang Pendidikan: ${level} (SD/SMP/SMA)
- Mata Pelajaran: ${subject}
- Topik Materi: ${topic}
- Tingkat Kesulitan: ${difficulty}

Kriteria Soal:
1. Relevan dengan kurikulum di Indonesia (Kurikulum Merdeka / K13).
2. Pilihan jawaban harus jelas, tidak ambigu, dan hanya ada 1 jawaban yang benar (A, B, C, atau D).
3. Setiap butir soal WAJIB menyertakan 'explanation' (alasan jawaban/pembahasan lengkap yang edukatif).
4. Output WAJIB berformat JSON murni sesuai skema.`;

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
