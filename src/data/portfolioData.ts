/**
 * ============================================================================
 * PUSAT DATA PORTOFOLIO — NUR WAHYUNI
 * ============================================================================
 * Seluruh informasi profil, tautan dokumen akademik, pengalaman, sertifikat,
 * katalog Math Game Lab, soal kuis, dan pengetahuan AI berada di file ini.
 * Data diisi berdasarkan dokumen Transkrip Nilai dan sertifikat resmi yang
 * diunggah pemilik portofolio.
 * ============================================================================
 */

export type PageId = 'profil' | 'pengalaman' | 'mathlab' | 'ai';

export type ExperienceCategory =
  | 'Semua'
  | 'Prestasi'
  | 'Beasiswa'
  | 'Magang & Bootcamp'
  | 'Relawan & Organisasi'
  | 'Publikasi & Artikel'
  | 'Sertifikat';

export interface ProfileLink {
  label: string;
  handle: string;
  url: string;
  kind: 'email' | 'whatsapp' | 'linkedin' | 'instagram' | 'github' | 'geogebra';
}

export interface CVVersion {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  updatedAt: string;
}

export interface HighlightStat {
  id: string;
  label: string;
  value: string;
  detail: string;
  accent: 'lime' | 'lavender' | 'sky';
}

export interface ExperienceItem {
  id: string;
  code: string;
  category: Exclude<ExperienceCategory, 'Semua'>;
  year: string;
  title: string;
  role: string;
  organization: string;
  description: string;
  impactTag: string;
  certificateUrl: string;
  documentationImage: string;
  documentationCaption: string;
  documentationHighlights: string[];
  productUrl?: string;
  productLabel?: string;
}

export type GameCoverStyle = 'geometry' | 'calculus' | 'combinatorics' | 'quadratic';

export interface MathGameItem {
  id: string;
  title: string;
  topic: string;
  level: string;
  summary: string;
  coverImage?: string;
  coverStyle: GameCoverStyle;
  playUrl: string;
  platform: string;
  mechanics: string[];
  rules: string[];
  learningObjectives: string[];
  techStack: string[];
}

export interface QuizQuestion {
  id: string;
  topic: 'Aljabar' | 'Geometri' | 'Kalkulus' | 'Peluang';
  difficulty: 'Dasar' | 'Menengah' | 'Tantangan';
  type: 'numeric' | 'choice';
  prompt: string;
  formula?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  placeholder?: string;
}

/* ============================================================================
 * 1. DATA PROFIL UTAMA
 * ============================================================================ */
export const PROFILE_DATA = {
  name: 'NUR WAHYUNI',
  shortName: 'Nur Wahyuni',
  roleBadge: 'GDGoC UNM Member',
  statusBadge: 'Angkatan 2026',
  program: 'S1 Pendidikan Matematika',
  university: 'Universitas Negeri Makassar',
  cohort: 'Angkatan 2026 · Semester 1 (Kelas 01)',
  location: 'Makassar, Sulawesi Selatan',
  photoUrl: '/images/profil.jpg',
  headline:
    'Mahasiswa S1 Pendidikan Matematika UNM yang antusias pada teknologi pembelajaran, literasi pendidikan, dan pengembangan diri.',
  bio: 'Mahasiswa Program Studi S1 Pendidikan Matematika, Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA), Universitas Negeri Makassar angkatan 2026. Aktif memperluas wawasan melalui komunitas teknologi GDGoC UNM, seminar pendidikan, pelatihan bahasa Inggris, serta kursus daring lintas bidang seperti STEM berkelanjutan, machine learning, ekonomi makro, hak anak, dan dukungan psikososial pendidikan.',
  researchFocus: [
    'Pendidikan Matematika',
    'Machine Learning & EdTech',
    'STEM Berkelanjutan',
    'Hak Anak & MHPSS Pendidikan',
  ],
  featuredCourses: [
    { name: 'Kalkulus Diferensial', grade: 'A', sks: 3 },
    { name: 'Statistika Dasar', grade: 'A', sks: 2 },
    { name: 'Bahasa Inggris Matematika', grade: 'A', sks: 2 },
    { name: 'Pengantar Pendidikan', grade: 'A', sks: 2 },
    { name: 'Pengetahuan Lingkungan', grade: 'A', sks: 2 },
    { name: 'Bahasa Indonesia', grade: 'A', sks: 2 },
    { name: 'Aljabar Elementer', grade: 'A-', sks: 2 },
    { name: 'Dasar-Dasar Sains', grade: 'A-', sks: 2 },
    { name: 'Landasan Matematika', grade: 'B', sks: 3 },
  ],
  availabilityNote:
    'Terbuka untuk peluang beasiswa, program pelatihan/bootcamp, kepanitiaan, dan kolaborasi di bidang pendidikan maupun teknologi pembelajaran.',
  contacts: [
    {
      label: 'Email',
      handle: 'nur.whyni78@gmail.com',
      url: 'mailto:nur.whyni78@gmail.com',
      kind: 'email',
    },
    {
      label: 'WhatsApp',
      handle: '0852-4139-9712',
      url: 'https://wa.me/6285241399712',
      kind: 'whatsapp',
    },
    {
      label: 'LinkedIn',
      handle: 'in/nur-wahyuni',
      url: 'https://www.linkedin.com/in/nur-wahyuni-15856b380/',
      kind: 'linkedin',
    },
    {
      label: 'Instagram',
      handle: '@nurwahynii',
      url: 'https://www.instagram.com/nurwahynii?bqrl=dDVvejhubmo5MHE4',
      kind: 'instagram',
    },
    {
      label: 'GitHub',
      handle: 'github.com/nurwhyni78',
      url: 'https://github.com/nurwhyni78-lgtm',
      kind: 'github',
    },
    {
      label: 'GeoGebra',
      handle: 'geogebra.org/u/nurwahyunii',
      url: 'https://www.geogebra.org/u/nurwahyunii',
      kind: 'geogebra',
    },
  ] as ProfileLink[],
};

/* ============================================================================
 * 2. TAUTAN DOKUMEN AKADEMIK & CV
 * ============================================================================ */
export const CV_LINKS: CVVersion[] = [
  {
    id: 'transkrip-smt-1',
    title: 'Transkrip Nilai Semester 1',
    subtitle: 'Resmi SIA FMIPA UNM · 20 SKS Lulus · IPK 3.80',
    url: '/assets/aistudio/Transkrip_Nilai_-_NUR_WAHYUNI_dbb174d6',
    updatedAt: '26 Des 2026',
  },
];

/* ============================================================================
 * 3. STATISTIK SOROTAN BENTO (HALAMAN PROFIL)
 * ============================================================================ */
export const HIGHLIGHT_STATS: HighlightStat[] = [
  {
    id: 'stat-ipk',
    label: 'IPK Terkini',
    value: '3.80 / 4.00',
    detail: 'Semester 1 (2026/2027 Ganjil) · 20 SKS Lulus',
    accent: 'lime',
  },
  {
    id: 'stat-serti',
    label: 'Sertifikat & Workshop',
    value: '8 Dokumen',
    detail: 'UNM, UI, GDGoC, UNICEF & British Council',
    accent: 'lavender',
  },
  {
    id: 'stat-nilai',
    label: 'Capaian Mata Kuliah',
    value: '9 Mata Kuliah',
    detail: '6 Nilai A · 2 Nilai A- · 1 Nilai B',
    accent: 'sky',
  },
];

/* ============================================================================
 * 4. DATA PENGALAMAN, WORKSHOP & SERTIFIKAT RESMI
 * ============================================================================ */
export const EXPERIENCES_AND_CERTS: ExperienceItem[] = [
  {
    id: 'exp-gdgoc-unm-2026',
    code: 'GDGoC-UNM',
    category: 'Magang & Bootcamp',
    year: 'Nov 2026',
    title: 'Teachable Machine Workshop — Onboarding Member GDGoC UNM 2026/2027',
    role: 'Participant & Member',
    organization: 'Google Developer Group On Campus · Universitas Negeri Makassar',
    description:
      'Mengikuti workshop Teachable Machine sebagai bagian dari onboarding anggota baru GDGoC UNM 2026/2027 untuk mengeksplorasi teknologi machine learning praktis.',
    impactTag: 'GDG-UNM/XI/26/MBR077',
    certificateUrl: '/assets/aistudio/GDGoC_Machine_Learning_e0939363',
    documentationImage: '/assets/aistudio/GDGoC_Machine_Learning_e0939363',
    documentationCaption:
      'Certificate of Appreciation sebagai peserta dalam Teachable Machine Workshop pada rangkaian Onboarding Member Google Developer Group On Campus (GDGoC) Universitas Negeri Makassar 2026/2027.',
    documentationHighlights: [
      'ID Sertifikat: GDG-UNM/XI/26/MBR077 (November 2026).',
      'Ditandatangani oleh Nur Hidayat, Lead GDGoC Universitas Negeri Makassar.',
      'Verifikasi tersedia melalui s.id/gdgocunm-verify.',
    ],
  },
  {
    id: 'cert-igl-stem-2026',
    code: 'IGL-2026',
    category: 'Sertifikat',
    year: 'Des 2026',
    title: 'Integrating STEM Education, Nanoscience, and Nanotechnology for Sustainable Development',
    role: 'Peserta',
    organization: 'Physics Department, FMIPA Universitas Negeri Makassar',
    description:
      'Partisipasi dalam kegiatan akademik mengenai integrasi pendidikan STEM, nanosains, dan nanoteknologi untuk mendukung pembangunan berkelanjutan.',
    impactTag: 'No. 9260/DST/UN36.1/TU/2026',
    certificateUrl: '/assets/aistudio/IGL_-_Nur_Wahyuni__2cf02675.pdf',
    documentationImage: '/assets/aistudio/IGL_-_Nur_Wahyuni__2cf02675.pdf',
    documentationCaption:
      'Certificate of Participation yang diselenggarakan oleh Jurusan Fisika, FMIPA Universitas Negeri Makassar pada 12 Desember 2026 di Makassar.',
    documentationHighlights: [
      'Nomor Sertifikat: 9260/DST/UN36.1/TU/2026.',
      'Ditandatangani oleh Prof. Dr. Abdul Haris, M.Si. (Head of Physics Department) & Prof. Suwardi Annas, M.Si., Ph.D. (Dean, FMIPA UNM).',
      'Tanggal kegiatan: 12 Desember 2026.',
    ],
  },
  {
    id: 'cert-ui-mooc-2026',
    code: 'UI-MOOC',
    category: 'Sertifikat',
    year: 'Des 2026',
    title: 'MOOCs Non-Kredit: Model Ekonomi Makro — Kebijakan Moneter Vs Kebijakan Fiskal',
    role: 'Peserta Tersertifikasi',
    organization: 'Universitas Indonesia (Open Online Course)',
    description:
      'Menyelesaikan kursus daring terbuka (non-kredit) Universitas Indonesia dengan durasi pembelajaran 24 jam tentang kebijakan moneter dan fiskal.',
    impactTag: '24 Jam · BjPyTKERJf',
    certificateUrl: '/assets/aistudio/Sertifikat_MOOCs_Non_Kredit__1___1__c420ad3e.pdf',
    documentationImage: '/assets/aistudio/Sertifikat_MOOCs_Non_Kredit__1___1__c420ad3e.pdf',
    documentationCaption:
      'Sertifikat penyelesaian Open Online Course (non-kredit) Universitas Indonesia berjudul "Model Ekonomi Makro: Kebijakan Moneter Vs Kebijakan Fiskal", diterbitkan di Depok pada 16 Desember 2026.',
    documentationHighlights: [
      'Durasi pembelajaran: 24 jam.',
      'Kode verifikasi sertifikat: BjPyTKERJf.',
      'Ditandatangani oleh Prof. dr. Diantha Soemantri, M.Med.ED, Ph.D (Direktur Pengembangan Pendidikan Digital UI).',
    ],
  },
  {
    id: 'cert-sc-aljabar-2026',
    code: 'SC-ALJABAR',
    category: 'Sertifikat',
    year: 'Des 2026',
    title: 'Seminar Pendidikan: Menata Diri Menjadi Pendidik Berdampak Sejak Bangku Kuliah',
    role: 'Peserta',
    organization: 'SC Aljabar HMJ Matematika FMIPA UNM',
    description:
      'Mengikuti seminar pendidikan bertema pengembangan karakter dan kesiapan menjadi pendidik yang berdampak sejak masa perkuliahan.',
    impactTag: '12 Des 2026 · FMIPA UNM',
    certificateUrl: '/assets/aistudio/Nur_Wahyuni_817e8022.pdf',
    documentationImage: '/assets/aistudio/Nur_Wahyuni_817e8022.pdf',
    documentationCaption:
      'Sertifikat peserta Seminar Pendidikan yang diselenggarakan oleh SC Aljabar HMJ Matematika FMIPA UNM di Science Convention Hall FMIPA UNM pada 12 Desember 2026.',
    documentationHighlights: [
      'Nomor Sertifikat: D.019/NZ/SC ALJABAR/HMJ-MAT-FMIPA-UNM/VII/1448.',
      'Lokasi: Science Convention Hall FMIPA UNM.',
      'Ditandatangani oleh Ketua Jurusan Matematika FMIPA UNM (Ja\'faruddin, S.Pd., M.Pd., Ph.D.), Pembina & Ketua Umum SC Aljabar, serta Ketua Panitia.',
    ],
  },
  {
    id: 'cert-british-council-2026',
    code: 'BC-TE-2026',
    category: 'Sertifikat',
    year: 'Nov 2026',
    title: 'TeachingEnglish: Helping Teachers to Learn',
    role: 'Peserta Tersertifikasi',
    organization: 'British Council (TeachingEnglish)',
    description:
      'Menuntaskan pelatihan daring selama 12 jam dari British Council mengenai strategi mendampingi pembelajaran dan pengembangan profesional pendidik.',
    impactTag: '12 Jam · 09/11/2026',
    certificateUrl: '/assets/aistudio/TEACHING_ENGLISH_cb7472b1',
    documentationImage: '/assets/aistudio/TEACHING_ENGLISH_cb7472b1',
    documentationCaption:
      'Sertifikat penyelesaian kursus pelatihan TeachingEnglish: Helping teachers to learn berdurasi 12 jam dari British Council pada 9 November 2026.',
    documentationHighlights: [
      'Durasi pelatihan: 12 jam.',
      'Tanggal penyelesaian: 9 November 2026.',
      'Ditandatangani oleh Michael Connolly, Director English and School Education.',
    ],
  },
  {
    id: 'cert-toefl-unm-2026',
    code: 'TOEFL-UNM',
    category: 'Sertifikat',
    year: 'Nov 2026',
    title: 'Pelatihan Bahasa Inggris: Strategi Belajar dan Persiapan Tes TOEFL',
    role: 'Peserta',
    organization: 'Jurusan Matematika & Prodi S2/S3 Pendidikan Matematika FMIPA UNM',
    description:
      'Partisipasi aktif dalam pelatihan strategi belajar bahasa Inggris dan persiapan menghadapi tes TOEFL di lingkungan FMIPA UNM.',
    impactTag: '1 Nov 2026',
    certificateUrl: '/assets/aistudio/TOEFL_Participant_3cd06cb7',
    documentationImage: '/assets/aistudio/TOEFL_Participant_3cd06cb7',
    documentationCaption:
      'Sertifikat Penghargaan peserta kegiatan Pelatihan Bahasa Inggris "Strategi Belajar dan Persiapan Tes TOEFL" yang diselenggarakan pada 1 November 2026.',
    documentationHighlights: [
      'Nomor Sertifikat: 114/DST/UN36.1.MAT/PP/2026.',
      'Ditandatangani oleh Jafaruddin, Ph.D (Ketua Jurusan Matematika FMIPA UNM) & Prof. Dr. Hamzah Upu, M.Ed. (Koordinator Prodi S2/S3 Pendidikan Matematika FMIPA UNM).',
    ],
  },
  {
    id: 'cert-unicef-rights-2026',
    code: 'UNICEF-CR',
    category: 'Sertifikat',
    year: 'Nov 2026',
    title: "What We Stand For: Essentials of Children's Rights",
    role: 'Peserta Tersertifikasi',
    organization: 'UNICEF (Agora Platform)',
    description:
      'Menyelesaikan kursus dasar hak-hak anak dari UNICEF melalui platform pembelajaran daring Agora.',
    impactTag: 'ID: 0486329035NW',
    certificateUrl: '/assets/aistudio/CHILDREN_S_RIGHTS_-_UNICEF_a0beedc6',
    documentationImage: '/assets/aistudio/CHILDREN_S_RIGHTS_-_UNICEF_a0beedc6',
    documentationCaption:
      "Sertifikat penyelesaian kursus What We Stand For: Essentials of Children's Rights yang diterbitkan UNICEF melalui platform Agora pada 1 November 2026.",
    documentationHighlights: [
      'Kode verifikasi sertifikat: 0486329035NW.',
      'Tanggal terbit: 01/11/26.',
      'Diterbitkan oleh UNICEF melalui platform Agora.',
    ],
  },
  {
    id: 'cert-unicef-mhpss-2026',
    code: 'UNICEF-MHPSS',
    category: 'Sertifikat',
    year: 'Okt 2026',
    title: 'Mental Health and Psychosocial Support (MHPSS) in Education Cluster Coordination',
    role: 'Peserta Tersertifikasi',
    organization: 'UNICEF (Agora Platform)',
    description:
      'Menyelesaikan kursus mengenai dukungan kesehatan mental dan psikososial dalam koordinasi klaster pendidikan oleh UNICEF.',
    impactTag: 'ID: 7186248254NW',
    certificateUrl: '/assets/aistudio/MHPSS_UNICEF__f08d7336',
    documentationImage: '/assets/aistudio/MHPSS_UNICEF__f08d7336',
    documentationCaption:
      'Sertifikat penyelesaian kursus Mental Health and Psychosocial Support (MHPSS) in Education Cluster Coordination melalui platform Agora UNICEF pada 31 Oktober 2026.',
    documentationHighlights: [
      'Kode verifikasi sertifikat: 7186248254NW.',
      'Tanggal terbit: 31/10/26.',
      'Kolaborasi UNICEF bersama Child Protection AoR, Global Education Cluster, Global Nutrition Cluster, dan WASH Cluster.',
    ],
  },
];

/* ============================================================================
 * 5. KATALOG MATH GAME LAB
 * Tambahkan karya game/applet matematika asli kamu di sini atau via Mode Edit.
 * ============================================================================ */
export const MATH_GAMES: MathGameItem[] = [];

/* ============================================================================
 * 6. BANK SOAL KUIS MATEMATIKA INTERAKTIF (HALAMAN MATH LAB)
 * ============================================================================ */
export const MATH_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    topic: 'Aljabar',
    difficulty: 'Dasar',
    type: 'numeric',
    prompt: 'Tentukan nilai x yang memenuhi persamaan linear berikut:',
    formula: '4x + 3 = 27  →  x = ?',
    correctAnswer: '6',
    placeholder: 'Masukkan angka...',
    explanation: 'Kurangkan kedua ruas dengan 3 sehingga 4x = 24, lalu bagi kedua ruas dengan 4 untuk memperoleh x = 6.',
  },
  {
    id: 'q-2',
    topic: 'Geometri',
    difficulty: 'Dasar',
    type: 'choice',
    prompt: 'Titik P(2, -5) direfleksikan terhadap sumbu-y. Koordinat bayangan P\' adalah...',
    formula: 'P(x, y) → P\'(-x, y)',
    options: ['(-2, -5)', '(-2, 5)', '(2, 5)', '(-5, 2)'],
    correctAnswer: '(-2, -5)',
    explanation: 'Refleksi terhadap sumbu-y mengubah tanda absis (x) menjadi negatif sementara ordinat (y) tetap. Maka P(2, -5) menjadi P\'(-2, -5).',
  },
  {
    id: 'q-3',
    topic: 'Kalkulus',
    difficulty: 'Menengah',
    type: 'numeric',
    prompt: 'Hitunglah gradien garis singgung kurva di titik x = 2:',
    formula: 'f(x) = x² + 3x - 1  →  f\'(2) = ?',
    correctAnswer: '7',
    placeholder: 'Masukkan angka...',
    explanation: 'Turunan pertama f\'(x) = 2x + 3. Substitusikan x = 2 sehingga diperoleh f\'(2) = 2(2) + 3 = 7.',
  },
  {
    id: 'q-4',
    topic: 'Peluang',
    difficulty: 'Dasar',
    type: 'numeric',
    prompt: 'Sebuah rute pelayaran memiliki 3 pilihan kapal dari A ke B, dan 4 pilihan kapal dari B ke C. Berapa banyak total rute berbeda dari A ke C?',
    formula: 'N = n₁ × n₂',
    correctAnswer: '12',
    placeholder: 'Masukkan angka...',
    explanation: 'Berdasarkan aturan perkalian dalam kombinatorika, total rute berbeda yang dapat dipilih adalah 3 × 4 = 12 rute.',
  },
  {
    id: 'q-5',
    topic: 'Aljabar',
    difficulty: 'Menengah',
    type: 'choice',
    prompt: 'Jika f(x) = x² - 6x + 8, maka koordinat titik puncak (ekstrim) parabola tersebut adalah...',
    formula: 'xₚ = -b / (2a)',
    options: ['(3, -1)', '(3, 1)', '(-3, -1)', '(6, 8)'],
    correctAnswer: '(3, -1)',
    explanation: 'Sumbu simetri xₚ = -(-6)/(2·1) = 3. Substitusikan ke fungsi: f(3) = 9 - 18 + 8 = -1. Jadi titik puncaknya adalah (3, -1).',
  },
  {
    id: 'q-6',
    topic: 'Geometri',
    difficulty: 'Menengah',
    type: 'choice',
    prompt: 'Titik A(3, 4) ditranslasikan oleh vektor T = (-2, 5). Bayangan titik A adalah...',
    formula: 'A\' = (x + a, y + b)',
    options: ['(1, 9)', '(5, -1)', '(-1, 9)', '(1, -1)'],
    correctAnswer: '(1, 9)',
    explanation: 'Pada translasi, kita menjumlahkan koordinat asal dengan vektor translasi: A\' = (3 + (-2), 4 + 5) = (1, 9).',
  },
  {
    id: 'q-7',
    topic: 'Kalkulus',
    difficulty: 'Tantangan',
    type: 'numeric',
    prompt: 'Tentukan nilai stasioner minimum lokal dari fungsi berikut pada x > 0:',
    formula: 'g(x) = x² - 4x + 9  →  g_min = ?',
    correctAnswer: '5',
    placeholder: 'Masukkan angka...',
    explanation: 'Turunan g\'(x) = 2x - 4 = 0 saat x = 2. Nilai minimumnya adalah g(2) = 2² - 4(2) + 9 = 4 - 8 + 9 = 5.',
  },
  {
    id: 'q-8',
    topic: 'Peluang',
    difficulty: 'Menengah',
    type: 'choice',
    prompt: 'Dua koin seimbang dilempar bersamaan satu kali. Peluang muncul tepat satu gambar (G) adalah...',
    formula: 'S = {AA, AG, GA, GG}',
    options: ['1/2', '1/4', '3/4', '1/3'],
    correctAnswer: '1/2',
    explanation: 'Dari 4 anggota ruang sampel, kejadian muncul tepat satu gambar adalah {AG, GA} sebanyak 2 kejadian. Maka peluangnya 2/4 = 1/2.',
  },
];

/* ============================================================================
 * 7. PROMPT CEPAT & SYSTEM INSTRUCTION UNTUK ASISTEN AI PROFIL
 * ============================================================================ */
export const SUGGESTED_AI_PROMPTS: string[] = [
  'Berapa IPK dan daftar mata kuliah semester 1?',
  'Apa saja sertifikat pelatihan yang dimiliki?',
  'Ceritakan keterlibatan di GDGoC UNM',
  'Bagaimana cara menghubungi Nur Wahyuni?',
];

export const AI_SYSTEM_INSTRUCTION = `
Kamu adalah Asisten AI Profil resmi untuk portofolio ${PROFILE_DATA.name}, mahasiswa ${PROFILE_DATA.program} di ${PROFILE_DATA.university} (${PROFILE_DATA.cohort}).
Gunakan bahasa Indonesia yang ramah, ringkas, informatif, dan profesional.

Aturan ketat:
1. Jawab HANYA berdasarkan fakta pada data profil di bawah ini.
2. Jika ditanya sesuatu yang tidak ada di data (misal: tanggal lahir, nomor telepon pribadi, alamat rumah lengkap, atau proyek yang belum dicantumkan), katakan dengan sopan bahwa informasi tersebut tidak tercantum di portofolio publik dan sarankan menghubungi melalui email ${PROFILE_DATA.contacts[0].handle}.
3. Jangan mengarang angka, organisasi, atau sertifikat fiktif.
4. Sajikan poin secara rapi bila menyebutkan beberapa mata kuliah atau sertifikat.

=== RINGKASAN PROFIL ===
Nama: ${PROFILE_DATA.name}
Program Studi: ${PROFILE_DATA.program}
Universitas: ${PROFILE_DATA.university} (${PROFILE_DATA.cohort})
Lokasi: ${PROFILE_DATA.location}
IPK Terkini: ${HIGHLIGHT_STATS[0].value} (${HIGHLIGHT_STATS[0].detail})
Minat & Fokus: ${PROFILE_DATA.researchFocus.join(', ')}
Bio: ${PROFILE_DATA.bio}
Ketersediaan: ${PROFILE_DATA.availabilityNote}

=== MATA KULIAH SEMESTER 1 (2026-2027 / GANJIL) ===
${PROFILE_DATA.featuredCourses.map((c) => `- ${c.name}: Nilai ${c.grade} (${c.sks} SKS)`).join('\n')}

=== DAFTAR PENGALAMAN, WORKSHOP & SERTIFIKAT ===
${EXPERIENCES_AND_CERTS.map(
  (e) =>
    `- [${e.category}] ${e.title} (${e.year}) | Peran: ${e.role} di ${e.organization}. ${e.impactTag}. ${e.description}`
).join('\n')}

=== KONTAK & DOKUMEN ===
${PROFILE_DATA.contacts.map((c) => `- ${c.label}: ${c.handle}`).join('\n')}
Dokumen tersedia: ${CV_LINKS.map((cv) => cv.title).join(', ')}.
`.trim();
