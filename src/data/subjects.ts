import { Level } from '../types';

export interface SubjectItem {
  id: string;
  name: string;
  levels: Level[];
  suggestedTopics: string[];
  icon: string;
}

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'ipa',
    name: 'Ilmu Pengetahuan Alam (IPA)',
    levels: ['SD', 'SMP'],
    suggestedTopics: [
      'Tata Surya & Karakteristik Planet',
      'Fotosintesis & Bagian Tumbuhan',
      'Rantai Makanan & Ekosistem',
      'Perubahan Wujud Benda',
      'Sistem Pencernaan Manusia',
      'Gaya, Gerak, dan Energi',
    ],
    icon: 'Atom',
  },
  {
    id: 'matematika',
    name: 'Matematika',
    levels: ['SD', 'SMP', 'SMA'],
    suggestedTopics: [
      'Pecahan, Desimal, dan Persen',
      'Operasi Hitung Bilangan Bulat',
      'Persamaan Linear Satu Variabel',
      'Teorema Pythagoras & Geometri',
      'Trigonometri Dasar',
      'Kalkulus: Turunan dan Integral',
      'Statistika & Peluang',
    ],
    icon: 'Calculator',
  },
  {
    id: 'indonesia',
    name: 'Bahasa Indonesia',
    levels: ['SD', 'SMP', 'SMA'],
    suggestedTopics: [
      'Ide Pokok & Kalimat Utama Paragraf',
      'Teks Eksplanasi & Ciri Kebahasaannya',
      'Majas dan Gaya Bahasa',
      'Struktur Teks Cerita Pendek',
      'Penulisan Ejaan Bahasa Indonesia (EYD V)',
      'Teks Negosiasi dan Debat',
    ],
    icon: 'BookOpen',
  },
  {
    id: 'inggris',
    name: 'Bahasa Inggris',
    levels: ['SD', 'SMP', 'SMA'],
    suggestedTopics: [
      'Simple Present & Past Tense',
      'Narrative & Recount Texts',
      'Descriptive Text & Adjectives',
      'Passive Voice & Conditional Sentences',
      'Reading Comprehension & Vocabulary',
      'Report Text and Factual Analysis',
    ],
    icon: 'Globe2',
  },
  {
    id: 'ips',
    name: 'Ilmu Pengetahuan Sosial (IPS)',
    levels: ['SD', 'SMP'],
    suggestedTopics: [
      'Keragaman Budaya & Suku di Indonesia',
      'Kegiatan Ekonomi: Produksi, Distribusi, Konsumsi',
      'Kondisi Geografis & Iklim Indonesia',
      'Sejarah Kerajaan Hindu-Buddha & Islam',
      'Globalisasi dan Perubahan Sosial',
    ],
    icon: 'Compass',
  },
  {
    id: 'fisika',
    name: 'Fisika',
    levels: ['SMA'],
    suggestedTopics: [
      'Hukum Gerak Newton (I, II, III)',
      'Termodinamika & Perpindahan Kalor',
      'Gelombang Elektromagnetik & Optik',
      'Listrik Dinamis & Hukum Ohm',
      'Fisika Kuantum & Teori Relativitas',
      'Fluida Statis dan Dinamis',
    ],
    icon: 'Zap',
  },
  {
    id: 'kimia',
    name: 'Kimia',
    levels: ['SMA'],
    suggestedTopics: [
      'Sistem Periodik Unsur & Ikatan Kimia',
      'Stoikiometri & Konsep Mol',
      'Larutan Asam-Basa & Derajat Keasaman (pH)',
      'Termokimia & Entalpi Reaksi',
      'Reaksi Redoks & Elektrokimia',
      'Senyawa Hidrokarbon & Minyak Bumi',
    ],
    icon: 'FlaskConical',
  },
  {
    id: 'biologi',
    name: 'Biologi',
    levels: ['SMA'],
    suggestedTopics: [
      'Struktur & Fungsi Organel Sel',
      'Genetika & Hukum Pewarisan Mendel',
      'Metabolisme: Enzim, Respirasi & Fotosintesis',
      'Sistem Imun & Kekebalan Tubuh',
      'Evolusi & Keanekaragaman Hayati',
      'Bioteknologi Konvensional & Modern',
    ],
    icon: 'Dna',
  },
  {
    id: 'sejarah',
    name: 'Sejarah Indonesia & Dunia',
    levels: ['SMA'],
    suggestedTopics: [
      'Proklamasi & Perjuangan Mempertahankan Kemerdekaan',
      'Perang Dunia I dan Perang Dunia II',
      'Masa Pergerakan Nasional & Sumpah Pemuda',
      'Zaman Praaksara & Manusia Purba',
      'Dinamika Masa Demokrasi Terpimpin & Orde Baru',
    ],
    icon: 'Landmark',
  },
  {
    id: 'geografi',
    name: 'Geografi',
    levels: ['SMA'],
    suggestedTopics: [
      'Litosfer & Dinamika Vulkanisme / Tektonisme',
      'Atmosfer, Cuaca, dan Perubahan Iklim',
      'Penginderaan Jauh & Sistem Informasi Geografis (SIG)',
      'Dinamika Kependudukan Indonesia',
      'Kerjasama Antara Negara Maju & Berkembang',
    ],
    icon: 'MapPin',
  },
  {
    id: 'ekonomi',
    name: 'Ekonomi',
    levels: ['SMA'],
    suggestedTopics: [
      'Permintaan, Penawaran, dan Keseimbangan Pasar',
      'Bank Sentral, Sistem Pembayaran, dan Uang',
      'Pendapatan Nasional & Pertumbuhan Ekonomi',
      'Kebijakan Fiskal dan Moneter',
      'Akuntansi Dasar: Jurnal Umum & Neraca',
    ],
    icon: 'TrendingUp',
  },
  {
    id: 'informatika',
    name: 'Informatika & Komputer',
    levels: ['SMP', 'SMA'],
    suggestedTopics: [
      'Berpikir Komputasional & Dekomposisi Masalah',
      'Algoritma Pemrograman Dasar (Flowchart & Pseudo-code)',
      'Jaringan Komputer & Internet (Protokol & IP)',
      'Keamanan Data & Privasi Digital',
      'Analisis Data & Spreadsheet',
    ],
    icon: 'Cpu',
  },
  {
    id: 'ppkn',
    name: 'Pendidikan Pancasila (PPKn)',
    levels: ['SD', 'SMP', 'SMA'],
    suggestedTopics: [
      'Nilai-Nilai Luhur Sila Pancasila',
      'Hak dan Kewajiban Warga Negara',
      'UUD 1945 & Sistem Ketatanegaraan RI',
      'Bhinneka Tunggal Ika & Integrasi Nasional',
      'Norma dan Hukum dalam Masyarakat',
    ],
    icon: 'ShieldCheck',
  },
];
