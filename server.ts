import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please set your Gemini API key in the Secrets panel.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Quiz generation endpoint
  app.post('/api/generate-quiz', async (req, res) => {
    try {
      const { level, subject, topic, difficulty = 'Sedang' } = req.body;

      if (!level || !subject || !topic) {
        return res.status(400).json({
          error: 'Semua kolom (jenjang, mata pelajaran, dan topik materi) wajib diisi.',
        });
      }

      const ai = getGeminiClient();

      const prompt = `Anda adalah seorang guru dan pembuat soal profesional di Indonesia. 
Buatlah 5 butir soal pilihan ganda (dengan pilihan A, B, C, D) berkualitas tinggi untuk:
- Jenjang Pendidikan: ${level} (SD/SMP/SMA)
- Mata Pelajaran: ${subject}
- Topik Materi: ${topic}
- Tingkat Kesulitan: ${difficulty}

Persyaratan Khusus:
1. Soal harus relevan dengan kurikulum Indonesia (Kurikulum Merdeka / K13) untuk jenjang ${level}.
2. Pilihan jawaban harus jelas, tidak ambigu, dan hanya ada 1 jawaban yang benar (A, B, C, atau D).
3. Setiap butir soal WAJIB menyertakan 'explanation' (alasan jawaban/pembahasan lengkap, mudah dipahami siswa).
4. Output harus berupa 5 soal yang tersusun rapi.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'Anda adalah asisten pembuatan kuis pendidikan Indonesia bernama SmartQuiz MusafirONE. Hasilkan data soal kuis berkualitas tinggi dalam format JSON yang valid.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'Judul kuis yang menarik, misalnya: Kuis IPA SD: Tata Surya',
              },
              level: {
                type: Type.STRING,
                description: 'Jenjang pendidikan (SD, SMP, atau SMA)',
              },
              subject: {
                type: Type.STRING,
                description: 'Mata pelajaran',
              },
              topic: {
                type: Type.STRING,
                description: 'Topik materi',
              },
              questions: {
                type: Type.ARRAY,
                description: 'Daftar 5 soal kuis pilihan ganda',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: {
                      type: Type.INTEGER,
                      description: 'Nomor urut soal dari 1 sampai 5',
                    },
                    question: {
                      type: Type.STRING,
                      description: 'Teks pertanyaan soal',
                    },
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
                    correctAnswer: {
                      type: Type.STRING,
                      description: 'Huruf jawaban yang benar: A, B, C, atau D',
                    },
                    explanation: {
                      type: Type.STRING,
                      description: 'Alasan lengkap dan pembahasan kenapa jawaban tersebut benar',
                    },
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
        throw new Error('Tidak ada respon teks dari model Gemini.');
      }

      const parsedData = JSON.parse(responseText);

      // Validate questions format
      if (!parsedData.questions || !Array.isArray(parsedData.questions) || parsedData.questions.length === 0) {
        throw new Error('Format data kuis dari AI tidak sesuai.');
      }

      return res.json({
        success: true,
        data: {
          title: parsedData.title || `Kuis ${subject} - ${topic}`,
          level: parsedData.level || level,
          subject: parsedData.subject || subject,
          topic: parsedData.topic || topic,
          difficulty,
          questions: parsedData.questions.map((q: any, index: number) => ({
            id: q.id || index + 1,
            question: q.question,
            options: {
              A: q.options?.A || '',
              B: q.options?.B || '',
              C: q.options?.C || '',
              D: q.options?.D || '',
            },
            correctAnswer: (['A', 'B', 'C', 'D'].includes(q.correctAnswer?.toUpperCase())
              ? q.correctAnswer.toUpperCase()
              : 'A') as 'A' | 'B' | 'C' | 'D',
            explanation: q.explanation || 'Pembahasan jawaban yang tepat.',
          })),
        },
      });
    } catch (error: any) {
      console.error('Error generating quiz:', error);
      return res.status(500).json({
        error: error.message || 'Gagal membuat soal kuis menggunakan AI Gemini.',
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartQuiz MusafirONE Server running on http://localhost:${PORT}`);
  });
}

startServer();
