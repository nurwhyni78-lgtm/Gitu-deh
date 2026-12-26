/**
 * ============================================================================
 * PUSAT DATA PORTOFOLIO — MUDAH DIEDIT SECARA MANUAL
 * ============================================================================
 * Seluruh informasi profil, tautan CV, pengalaman, sertifikat, katalog game,
 * soal kuis, dan pengetahuan AI berada di satu file ini agar pemilik portofolio
 * cukup mengubah isi array/objek di bawah tanpa menyentuh kode tampilan (UI).
 *
 * Cara mengganti foto lokal:
 * 1. Letakkan file gambar Anda di folder `public/images/` (misal: `public/images/profil.jpg`).
 * 2. Pastikan path diawali `/images/nama-file.jpg`.
 * 3. Jika file belum ada, aplikasi otomatis menampilkan ilustrasi grafis rapi.
 * ============================================================================
 */

export type PageId = 'profil' | 'pengalaman' | 'mathlab' | 'ai';

export type ExperienceCategory =
  | 'Semua'
  | 'Prestasi'
  | 'Beasiswa'
  | 'Magang & Bootcamp'
  | 'Relawan & Organisasi'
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
 * Cara edit: Ubah langsung teks di dalam tanda kutip.
 * ============================================================================ */
export const PROFILE_DATA = {
  name: 'Nabila Azzahra',
  shortName: 'Nabila',
  roleBadge: 'Active Math Ed Student',
  statusBadge: 'S.Pd. Kandidat',
  program: 'S1 Pendidikan Matematika',
  university: 'Universitas Negeri Makassar',
  cohort: 'Angkatan 2022 · Semester 6',
  location: 'Makassar, Sulawesi Selatan',
  photoUrl: '/images/profil.jpg',
  headline: 'Merancang pembelajaran matematika yang visual, kontekstual, dan interaktif.',
  bio: 'Mahasiswa S1 Pendidikan Matematika yang aktif mengajar, berorganisasi, dan membangun inovasi media belajar digital berbasis GeoGebra serta gim edukasi. Berfokus pada peningkatan literasi numerasi siswa melalui pendekatan etnomatematika dan eksplorasi konsep secara langsung.',
  researchFocus: ['Etnomatematika Bugis & Pinisi', 'Visualisasi GeoGebra', 'Gamifikasi Numerasi', 'Desain LKPD Interaktif'],
  featuredCourses: [
    { name: 'Kalkulus Diferensial & Integral', grade: 'A', sks: 4 },
    { name: 'Geometri Transformasi', grade: 'A', sks: 3 },
    { name: 'Aljabar Linear Elementer', grade: 'A', sks: 3 },
    { name: 'Statistika & Probabilitas', grade: 'A-', sks: 3 },
    { name: 'Pengembangan Media Matematika', grade: 'A', sks: 3 },
    { name: 'Asesmen & Literasi Numerasi', grade: 'A', sks: 3 },
  ],
  availabilityNote: 'Terbuka untuk peluang Beasiswa, Bootcamp EdTech, Program Magang Mengajar, dan Kolaborasi Relawan Numerasi 2026.',
  contacts: [
    {
      label: 'Email',
      handle: 'nabila.math@kampus.ac.id',
      url: 'mailto:nabila.math@kampus.ac.id',
      kind: 'email',
    },
    {
      label: 'WhatsApp',
      handle: '0812-3456-7890',
      url: 'https://wa.me/6281234567890',
      kind: 'whatsapp',
    },
    {
      label: 'LinkedIn',
      handle: 'in/nabila-azzahra-math',
      url: 'https://linkedin.com/in/nabila-azzahra-math',
      kind: 'linkedin',
    },
    {
      label: 'GitHub',
      handle: 'github.com/nabilamath',
      url: 'https://github.com/nabilamath',
      kind: 'github',
    },
    {
      label: 'Instagram',
      handle: '@nabila.mathedu',
      url: 'https://instagram.com/nabila.mathedu',
      kind: 'instagram',
    },
    {
      label: 'GeoGebra',
      handle: 'geogebra.org/u/nabilamath',
      url: 'https://www.geogebra.org/u/nabilamath',
      kind: 'geogebra',
    },
  ] as ProfileLink[],
};

/* ============================================================================
 * 2. TAUTAN UNDUH CV MULTI-VERSI (GOOGLE DRIVE)
 * Cara edit: Ganti nilai `url` dengan link share Google Drive CV masing-masing.
 * ============================================================================ */
export const CV_LINKS: CVVersion[] = [
  {
    id: 'cv-beasiswa',
    title: 'CV Beasiswa & Akademik',
    subtitle: 'Fokus IPK, publikasi riset, hibah, dan prestasi nasional',
    url: 'https://drive.google.com/drive/folders/beasiswa-akademik-nabila',
    updatedAt: 'Mei 2026',
  },
  {
    id: 'cv-magang',
    title: 'CV Magang & Bootcamp',
    subtitle: 'Fokus media digital, GeoGebra, pengajaran, dan portofolio EdTech',
    url: 'https://drive.google.com/drive/folders/magang-bootcamp-nabila',
    updatedAt: 'Mei 2026',
  },
  {
    id: 'cv-volunteer',
    title: 'CV Volunteer & Organisasi',
    subtitle: 'Fokus kepemimpinan himpunan, klinik OSN, dan pengabdian pesisir',
    url: 'https://drive.google.com/drive/folders/volunteer-organisasi-nabila',
    updatedAt: 'Mei 2026',
  },
];

/* ============================================================================
 * 3. STATISTIK SOROTAN BENTO (HALAMAN PROFIL)
 * ============================================================================ */
export const HIGHLIGHT_STATS: HighlightStat[] = [
  {
    id: 'stat-ipk',
    label: 'IPK Terkini',
    value: '3.88 / 4.00',
    detail: 'Cum Laude Track · 118 SKS',
    accent: 'lime',
  },
  {
    id: 'stat-karya',
    label: 'Karya & Media Ajar',
    value: '12+ Produk',
    detail: 'Applet GeoGebra, gim web & modul LKPD',
    accent: 'lavender',
  },
  {
    id: 'stat-dampak',
    label: 'Organisasi & Relawan',
    value: '165+ Siswa',
    detail: 'Kelas literasi numerasi & klinik OSN',
    accent: 'sky',
  },
];

/* ============================================================================
 * 4. DATA PENGALAMAN, PRESTASI, BEASISWA, RELAWAN & SERTIFIKAT
 * Cara menambahkan item baru secara manual:
 * Salin salah satu objek { ... } di bawah, tempel di urutan yang diinginkan,
 * lalu ubah `id`, `category`, `year`, `title`, `certificateUrl`, dan path foto
 * dokumentasi di `public/images/`.
 * ============================================================================ */
export const EXPERIENCES_AND_CERTS: ExperienceItem[] = [
  {
    id: 'exp-1',
    code: 'JUARA-01',
    category: 'Prestasi',
    year: '2025',
    title: 'Juara 1 Lomba Media Pembelajaran Matematika Nasional',
    role: 'Ketua Tim & Desainer Interaksi',
    organization: 'Olimpiade Pendidikan Matematika & Inovasi EdTech',
    description:
      'Merancang applet eksplorasi transformasi geometri berbasis budaya lokal Sulawesi Selatan dengan visualisasi real-time untuk siswa SMA.',
    impactTag: 'Nasional #1',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-juara1-edtech/view',
    documentationImage: '/images/dok-juara1.jpg',
    documentationCaption:
      'Sesi presentasi final dan demonstrasi langsung applet "Etnogeometri Pinisi" di hadapan dewan juri nasional. Media ini dinilai unggul pada ketepatan konsep matematis, kemudahan interaksi siswa, dan konteks budaya lokal.',
    documentationHighlights: [
      'Menyisihkan 84 tim mahasiswa Pendidikan Matematika se-Indonesia.',
      'Diujicobakan pada 36 siswa kelas XI dengan peningkatan nilai post-test rata-rata +28%.',
      'Dilengkapi panduan guru dan LKPD eksplorasi siap cetak.',
    ],
    productUrl: 'https://www.geogebra.org/m/etnogeometri-pinisi',
    productLabel: 'Lihat Applet & LKPD',
  },
  {
    id: 'exp-2',
    code: 'MERIT-2025',
    category: 'Beasiswa',
    year: '2024 – Sekarang',
    title: 'Awardee Beasiswa Unggulan Kemendikbudristek',
    role: 'Penerima Beasiswa Prestasi',
    organization: 'Puslapdik · Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    description:
      'Menerima beasiswa penuh berbasis prestasi akademik dan rekam jejak kontribusi pendidikan dengan proyek pengabdian numerasi sekolah mitra.',
    impactTag: 'IPK 3.88',
    certificateUrl: 'https://drive.google.com/file/d/sk-beasiswa-unggulan/view',
    documentationImage: '/images/dok-beasiswa.jpg',
    documentationCaption:
      'Dokumentasi penandatanganan kontrak dan forum temu awardee Beasiswa Unggulan. Menginisiasi program lokakarya media visual geometri gratis bagi guru matematika SMP di wilayah pesisir.',
    documentationHighlights: [
      'Mempertahankan IPK di atas 3.80 setiap semester.',
      'Melaksanakan 1 proyek pengabdian literasi numerasi berbasis komunitas per tahun.',
    ],
    productUrl: 'https://drive.google.com/drive/folders/laporan-pengabdian-bu',
    productLabel: 'Baca Ringkasan Proyek',
  },
  {
    id: 'exp-3',
    code: 'RISET-STEM',
    category: 'Beasiswa',
    year: '2025',
    title: 'Penerima Hibah Riset Mahasiswa Etnomatematika',
    role: 'Peneliti Utama',
    organization: 'Lembaga Penelitian & Pengabdian Masyarakat',
    description:
      'Memperoleh pendanaan riset untuk memetakan pola simetri tenun sutra Bugis dan struktur layar perahu Pinisi menjadi modul transformasi geometri SMA.',
    impactTag: 'Hibah 100%',
    certificateUrl: 'https://drive.google.com/file/d/sk-hibah-riset-etno/view',
    documentationImage: '/images/dok-riset.jpg',
    documentationCaption:
      'Kegiatan observasi lapangan motif tenun tradisional dan pemodelan koordinat titik sudut menggunakan GeoGebra Classic untuk keperluan bahan ajar kurikulum merdeka.',
    documentationHighlights: [
      'Menghasilkan 1 buku saku LKPD Etnomatematika setebal 42 halaman.',
      'Diseminarkan pada prosiding nasional pendidikan matematika 2025.',
    ],
    productUrl: 'https://drive.google.com/file/d/modul-etnomatematika/view',
    productLabel: 'Unduh Modul Ajar (PDF)',
  },
  {
    id: 'exp-4',
    code: 'EDTECH-UX',
    category: 'Magang & Bootcamp',
    year: '2024 – Sekarang',
    title: 'Asisten Praktikum Kalkulus & Pengajar Magang',
    role: 'Asisten Dosen & Guru Magang',
    organization: 'Jurusan Matematika FMIPA & SMP Negeri 6 Makassar',
    description:
      'Membimbing sesi tutorial kalkulus diferensial bagi mahasiswa baru sekaligus merancang lembar kerja visual berbasis GeoGebra untuk kelas literasi numerasi.',
    impactTag: '45 Mhs · 2 Kelas',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-asisten-magang/view',
    documentationImage: '/images/dok-magang.jpg',
    documentationCaption:
      'Suasana sesi praktikum interaktif di laboratorium komputer serta pendampingan pengerjaan soal gradien garis singgung menggunakan grafik dinamis.',
    documentationHighlights: [
      'Mendampingi 45 mahasiswa semester 1 pada 12 pertemuan tutorial.',
      'Menyusun bank soal formatif interaktif dan rubrik penilaian proses.',
    ],
    productUrl: 'https://drive.google.com/drive/folders/lkpd-kalkulus-geogebra',
    productLabel: 'Buka Arsip LKPD',
  },
  {
    id: 'exp-5',
    code: 'BOOTCAMP-24',
    category: 'Magang & Bootcamp',
    year: '2024',
    title: 'Bootcamp Front-End & Interactive EdTech Design',
    role: 'Peserta Terbaik Track Edukasi',
    organization: 'Digital Talent Learning Lab',
    description:
      'Menyelesaikan program intensif 10 minggu membangun simulasi web interaktif menggunakan React, TypeScript, Tailwind CSS, dan visualisasi SVG.',
    impactTag: 'Top 5 Capstone',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-bootcamp-edtech/view',
    documentationImage: '/images/dok-bootcamp.jpg',
    documentationCaption:
      'Demo day proyek akhir berupa prototipe web pembelajaran "Balap Gradien & Garis Singgung" yang menggabungkan kurva diferensial dengan elemen gim tantangan waktu.',
    documentationHighlights: [
      'Lulus dengan predikat nilai akhir 94/100 pada tugas proyek capstone.',
      'Mengintegrasikan prinsip aksesibilitas web dan desain responsif mobile.',
    ],
    productUrl: 'https://github.com/nabilamath/balap-gradien',
    productLabel: 'Lihat Repositori Kode',
  },
  {
    id: 'exp-6',
    code: 'KOMUNITAS',
    category: 'Relawan & Organisasi',
    year: '2023 – 2024',
    title: 'Koordinator Klinik Olimpiade & Relawan Literasi Numerasi',
    role: 'Koordinator Divisi Akademik',
    organization: 'Himpunan Mahasiswa Pendidikan Matematika & Komunitas Pesisir',
    description:
      'Menginisiasi kelas akhir pekan pemecahan masalah matematika kreatif dan pendampingan persiapan kompetisi sains tingkat daerah bagi siswa SMP/SMA.',
    impactTag: '120+ Siswa',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-relawan-klinik/view',
    documentationImage: '/images/dok-relawan.jpg',
    documentationCaption:
      'Dokumentasi kelas numerasi ceria di balai warga pesisir bersama 18 relawan pengajar muda dengan metode permainan papan pecahan dan kombinatorika.',
    documentationHighlights: [
      'Menyelenggarakan 16 pertemuan rutin dengan total 120+ peserta siswa.',
      'Melatih 6 siswa binaan hingga lolos ke tingkat OSN Kota/Kabupaten.',
    ],
    productUrl: 'https://drive.google.com/drive/folders/silabus-klinik-osn',
    productLabel: 'Lihat Silabus Kelas',
  },
  {
    id: 'exp-7',
    code: 'CERT-GEO-25',
    category: 'Sertifikat',
    year: '2025',
    title: 'Sertifikat Instruktur GeoGebra & Media Numerasi',
    role: 'Peserta Tersertifikasi',
    organization: 'BBGP / PPPPTK Matematika · Kemendikbudristek',
    description:
      'Menuntaskan pelatihan perancangan applet geometri dinamis, slider parameter, dan integrasi GeoGebra Classroom untuk asesmen formatif di sekolah.',
    impactTag: '32 JP · Lulus',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-geogebra-2025/view',
    documentationImage: '/images/dok-cert-geogebra.jpg',
    documentationCaption:
      'Bukti portofolio akhir pelatihan berupa 5 lembar kerja GeoGebra Classroom interaktif yang telah siap dibagikan kepada guru mitra.',
    documentationHighlights: [
      'Menyelesaikan 32 Jam Pelajaran dengan nilai praktik sangat baik.',
      'Membangun template aktivitas eksplorasi garis singgung dan transformasi.',
    ],
    productUrl: 'https://www.geogebra.org/u/nabilamath',
    productLabel: 'Buka Profil GeoGebra',
  },
  {
    id: 'exp-8',
    code: 'CERT-TOEFL-25',
    category: 'Sertifikat',
    year: '2025',
    title: 'Sertifikasi Bahasa Inggris Akademik (TOEFL ITP)',
    role: 'Kandidat Beasiswa Internasional',
    organization: 'Language Center · Skor Resmi 567',
    description:
      'Mencapai kemampuan komunikasi akademik untuk membaca literatur riset pendidikan matematika internasional dan penyusunan esai beasiswa.',
    impactTag: 'Skor 567',
    certificateUrl: 'https://drive.google.com/file/d/sertifikat-toefl-567/view',
    documentationImage: '/images/dok-cert-toefl.jpg',
    documentationCaption:
      'Sertifikat resmi hasil uji kemahiran bahasa Inggris akademik untuk kelengkapan administrasi beasiswa dan program pertukaran mahasiswa.',
    documentationHighlights: [
      'Reading Comprehension & Structure pada kategori mahir.',
      'Digunakan untuk mendukung penyusunan literature review internasional.',
    ],
  },
];

/* ============================================================================
 * 5. KATALOG MATH GAME LAB
 * Cara menambahkan game baru:
 * Salin salah satu objek { ... } di array `MATH_GAMES`, lalu ganti judul,
 * ringkasan, `coverStyle` ('geometry' | 'calculus' | 'combinatorics' | 'quadratic')
 * atau tambahkan `coverImage: '/images/nama-cover.jpg'`, serta `playUrl`.
 * ============================================================================ */
export const MATH_GAMES: MathGameItem[] = [
  {
    id: 'game-pinisi',
    title: 'Petualangan Etnogeometri Pinisi',
    topic: 'Transformasi Geometri',
    level: 'SMA Kelas XI',
    summary:
      'Eksplorasi translasi, refleksi, dan rotasi bangun datar menggunakan pola layar kapal Pinisi dan motif simetri tenun Bugis secara interaktif.',
    coverImage: '/images/cover-pinisi.jpg',
    coverStyle: 'geometry',
    playUrl: 'https://www.geogebra.org/m/etnogeometri-pinisi',
    platform: 'GeoGebra Classroom',
    mechanics: [
      'Pemain menggeser vektor translasi, sumbu cermin, dan sudut rotasi secara real-time.',
      'Terdapat 4 level misi merangkai pola layar Pinisi dan motif tenun dengan koordinat tepat.',
      'Sistem umpan balik otomatis menampilkan matriks transformasi dari setiap langkah pemain.',
    ],
    rules: [
      'Baca koordinat target pada kanvas Kartesius.',
      'Pilih jenis transformasi (Translasi, Refleksi, atau Rotasi).',
      'Cocokkan bayangan bangun dengan siluet target untuk membuka fakta budaya lokal.',
    ],
    learningObjectives: [
      'Memahami perubahan koordinat titik akibat translasi, refleksi, dan rotasi.',
      'Menghubungkan konsep matriks transformasi dengan motif simetri Nusantara.',
    ],
    techStack: ['GeoGebra Classic', 'JavaScript Scripting', 'LKPD Digital'],
  },
  {
    id: 'game-gradien',
    title: 'Balap Gradien & Garis Singgung',
    topic: 'Kalkulus Diferensial',
    level: 'SMA Kelas XII / TPB',
    summary:
      'Gim tantangan mengatur kemiringan garis singgung kurva kuadrat dan kubik agar peluncur melewati gerbang koordinat secara mulus.',
    coverImage: '/images/cover-gradien.jpg',
    coverStyle: 'calculus',
    playUrl: 'https://github.com/nabilamath/balap-gradien',
    platform: 'Web App Interaktif',
    mechanics: [
      'Slider gradien m yang terhubung langsung dengan rumus turunan pertama f\'(x).',
      'Deteksi tabrakan halus ketika garis singgung melewati titik gerbang bonus.',
      'Ringkasan skor berdasarkan ketepatan kemiringan dan kecepatan waktu menjawab.',
    ],
    rules: [
      'Amati fungsi kurva f(x) dan titik singgung x = a yang diberikan.',
      'Tentukan nilai turunan f\'(a) untuk mengunci sudut lintasan garis singgung.',
      'Tekan jalankan untuk menguji apakah peluncur melintasi gerbang koordinat.',
    ],
    learningObjectives: [
      'Memaknai turunan pertama secara geometris sebagai gradien garis singgung kurva.',
      'Melatih intuisi visual terhadap kurva naik, turun, dan titik stasioner.',
    ],
    techStack: ['React', 'SVG Canvas', 'Tailwind CSS'],
  },
  {
    id: 'game-peluang',
    title: 'Lab Kombinatorika & Peluang Pesisir',
    topic: 'Kombinatorika & Peluang',
    level: 'SMP / Olimpiade Dasar',
    summary:
      'Permainan strategi menghitung banyak rute pelayaran antar-pulau dan ruang sampel kejadian majemuk melalui diagram pohon interaktif.',
    coverImage: '/images/cover-peluang.jpg',
    coverStyle: 'combinatorics',
    playUrl: 'https://scratch.mit.edu/projects/kombinatorika-pesisir',
    platform: 'Scratch / Web Simulasi',
    mechanics: [
      'Pemain menghubungkan simpul pulau untuk membentuk pohon kemungkinan rute perjalanan.',
      'Kalkulator otomatis menampilkan perbandingan hasil pencacahan manual vs aturan perkalian.',
      'Mode tantangan peluang bersyarat dengan skenario cuaca dan arus laut.',
    ],
    rules: [
      'Pilih jumlah pelabuhan transit dan opsi armada kapal.',
      'Susun cabang diagram pohon tanpa ada rute yang terlewat atau berulang.',
      'Masukkan prediksi total rute dan peluang sampai sebelum batas energi habis.',
    ],
    learningObjectives: [
      'Menguasai aturan penjumlahan dan perkalian dalam masalah pencacahan kontekstual.',
      'Menyusun ruang sampel kejadian majemuk menggunakan diagram pohon.',
    ],
    techStack: ['Scratch 3.0', 'Diagram Graf Interaktif', 'HTML5'],
  },
  {
    id: 'game-parabola',
    title: 'Arena Parabola & Fungsi Kuadrat',
    topic: 'Aljabar & Fungsi',
    level: 'SMP Kelas IX / SMA X',
    summary:
      'Simulasi menembak sasaran lengkung dengan mengatur koefisien a, b, dan c pada fungsi kuadrat serta mengamati posisi titik puncak secara langsung.',
    coverImage: '/images/cover-parabola.jpg',
    coverStyle: 'quadratic',
    playUrl: 'https://www.geogebra.org/m/arena-parabola',
    platform: 'GeoGebra & Desmos',
    mechanics: [
      'Tiga tuas parameter (a, b, c) yang memodifikasi kelengkungan dan posisi parabola seketika.',
      'Indikator otomatis untuk sumbu simetri x = -b/2a dan nilai diskriminan D.',
      'Misi 3 bintang untuk melewati beberapa titik koordinat sekaligus.',
    ],
    rules: [
      'Atur nilai koefisien a untuk menentukan arah bukaan parabola.',
      'Geser b dan c agar lintasan kurva mengenai semua target dan menghindari rintangan.',
      'Verifikasi titik potong sumbu-x yang terbentuk dari akar persamaan kuadrat.',
    ],
    learningObjectives: [
      'Menganalisis pengaruh koefisien a, b, dan c terhadap grafik fungsi kuadrat.',
      'Menghubungkan diskriminan dengan banyak titik potong grafik pada sumbu-x.',
    ],
    techStack: ['Desmos Activity', 'GeoGebra Notes', 'Asesmen Formatif'],
  },
];

/* ============================================================================
 * 6. BANK SOAL KUIS MATEMATIKA INTERAKTIF (HALAMAN MATH LAB)
 * Cara menambahkan soal baru:
 * Tambah objek baru ke `MATH_QUIZ_QUESTIONS`. Gunakan `type: 'numeric'` untuk
 * isian angka langsung atau `type: 'choice'` untuk pilihan ganda (A-D).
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
  'Berapa IPK dan mata kuliah unggulannya?',
  'Apa pengalaman kepemimpinan & relawannya?',
  'Ceritakan karya media pembelajaran matematika yang pernah dibuat',
  'Apa saja beasiswa dan prestasi nasionalnya?',
];

export const AI_SYSTEM_INSTRUCTION = `
Kamu adalah Asisten AI Profil resmi untuk portofolio ${PROFILE_DATA.name}, mahasiswa ${PROFILE_DATA.program} di ${PROFILE_DATA.university} (${PROFILE_DATA.cohort}).
Gunakan bahasa Indonesia yang ramah, ringkas, informatif, dan profesional (cocok untuk penyeleksi beasiswa, rekruter magang/bootcamp, dan koordinator relawan).

Aturan ketat:
1. Jawab HANYA berdasarkan fakta pada data profil di bawah ini.
2. Jika ditanya sesuatu yang tidak ada di data (misal: nomor telepon pribadi, alamat rumah lengkap, gaji yang diharapkan, atau nilai spesifik di luar daftar), katakan dengan sopan bahwa informasi tersebut tidak tercantum di portofolio publik dan sarankan menghubungi melalui email ${PROFILE_DATA.contacts[0].handle}.
3. Jangan mengarang angka, organisasi, atau sertifikat fiktif.
4. Sajikan poin secara rapi bila menyebutkan beberapa pengalaman atau karya.

=== RINGKASAN PROFIL ===
Nama: ${PROFILE_DATA.name}
Program Studi: ${PROFILE_DATA.program}
Universitas: ${PROFILE_DATA.university} (${PROFILE_DATA.cohort})
Lokasi: ${PROFILE_DATA.location}
IPK Terkini: ${HIGHLIGHT_STATS[0].value} (${HIGHLIGHT_STATS[0].detail})
Fokus Riset: ${PROFILE_DATA.researchFocus.join(', ')}
Visi & Bio: ${PROFILE_DATA.bio}
Ketersediaan: ${PROFILE_DATA.availabilityNote}

=== MATA KULIAH UNGGULAN ===
${PROFILE_DATA.featuredCourses.map((c) => `- ${c.name}: Nilai ${c.grade} (${c.sks} SKS)`).join('\n')}

=== DAFTAR PENGALAMAN, PRESTASI, BEASISWA, RELAWAN & SERTIFIKAT ===
${EXPERIENCES_AND_CERTS.map(
  (e) =>
    `- [${e.category}] ${e.title} (${e.year}) | Peran: ${e.role} di ${e.organization}. Dampak: ${e.impactTag}. ${e.description}`
).join('\n')}

=== KARYA MATH GAME LAB & MEDIA PEMBELAJARAN ===
${MATH_GAMES.map(
  (g) =>
    `- ${g.title} (${g.topic} · ${g.level} · Platform: ${g.platform}): ${g.summary} Teknologi: ${g.techStack.join(', ')}.`
).join('\n')}

=== KONTAK & TAUTAN CV ===
${PROFILE_DATA.contacts.map((c) => `- ${c.label}: ${c.handle}`).join('\n')}
Versi CV tersedia di Google Drive: ${CV_LINKS.map((cv) => cv.title).join(', ')}.
`.trim();
