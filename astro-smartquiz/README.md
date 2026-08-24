# SmartQuiz MusafirONE

Framework aplikasi kuis interaktif berbasis **Astro.js** dengan target runtime **Cloudflare Workers**, ditenagai oleh **Google Gemini 3.7 Flash AI**.

## 🌟 Fitur Utama
1. **Formulir Kuis Lengkap**:
   - Pilihan Jenjang: **SD**, **SMP**, **SMA**
   - Pilihan Mata Pelajaran terstruktur lengkap + opsi kustom
   - Input teks untuk **Topik Materi Spesifik**
2. **Endpoint API Astro (`/api/generate-quiz`)**:
   - Menghubungi Gemini API (`@google/genai`) dengan model `gemini-3.7-flash`
   - Output terjamin **JSON murni** berisi 5 soal pilihan ganda (opsi A, B, C, D), kunci jawaban benar, dan alasan/pembahasan lengkap.
3. **UI Kuis Interaktif Real-Time**:
   - Feedback langsung saat opsi diklik (indikator warna hijau/merah, ikon centang/silang).
   - Penjelasan / Pembahasan alasan jawaban yang edukatif dan komprehensif.
   - Perhitungan skor akurasi dan timer waktu pengerjaan.
4. **Branding & Identitas**:
   - Logo foto profil MusafirONE di Navbar dan Footer.
   - Atribusi wajib: **Developer by @wargaminiofficial**.

---

## 🛠️ Panduan Menjalankan di Lokal

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Konfigurasi File Environment**:
   Buat file `.env` di root direktori proyek Astro:
   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
   ```

3. **Jalankan Server Development**:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:4321` di browser Anda.

---

## 🚀 Panduan Deployment ke Cloudflare Workers

1. **Pastikan Wrangler CLI terpasang dan login**:
   ```bash
   npx wrangler login
   ```

2. **Simpan Secret GEMINI_API_KEY ke Cloudflare**:
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```
   *(Masukkan API key Gemini Anda saat diminta oleh CLI)*

3. **Build dan Deploy**:
   ```bash
   npm run deploy
   ```

Aplikasi **SmartQuiz MusafirONE** siap diakses secara global melalui Edge Cloudflare!
