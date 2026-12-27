import {
  CVVersion,
  ExperienceItem,
  HighlightStat,
  MathGameItem,
  ProfileLink,
  QuizQuestion,
} from '../data/portfolioData';

export interface CourseItem {
  name: string;
  grade: string;
  sks: number;
}

export interface ProfileState {
  name: string;
  shortName: string;
  roleBadge: string;
  statusBadge: string;
  program: string;
  university: string;
  cohort: string;
  location: string;
  photoUrl: string;
  headline: string;
  bio: string;
  researchFocus: string[];
  featuredCourses: CourseItem[];
  availabilityNote: string;
  contacts: ProfileLink[];
}

export interface PortfolioState {
  profile: ProfileState;
  cvLinks: CVVersion[];
  highlightStats: HighlightStat[];
  experiences: ExperienceItem[];
  mathGames: MathGameItem[];
  quizQuestions: QuizQuestion[];
  suggestedPrompts: string[];
  customAiNote: string;
}

/**
 * Membangun SYSTEM_INSTRUCTION Gemini AI secara dinamis dari seluruh data
 * terbaru hasil edit manual pemilik portofolio.
 */
export function buildAiSystemInstruction(data: PortfolioState): string {
  const { profile, highlightStats, experiences, mathGames, cvLinks, customAiNote } = data;
  const primaryEmail = profile.contacts.find((c) => c.kind === 'email')?.handle || profile.contacts[0]?.handle || '-';

  return `
Kamu adalah Asisten AI Profil resmi untuk portofolio ${profile.name}, mahasiswa ${profile.program} di ${profile.university} (${profile.cohort}).
Gunakan bahasa Indonesia yang ramah, ringkas, informatif, dan profesional (cocok untuk penyeleksi beasiswa, rekruter magang/bootcamp, dan koordinator relawan).

Aturan ketat:
1. Jawab HANYA berdasarkan fakta pada data profil di bawah ini.
2. Jika ditanya sesuatu yang tidak ada di data (misal: nomor telepon pribadi, alamat rumah lengkap, gaji yang diharapkan, atau nilai spesifik di luar daftar), katakan dengan sopan bahwa informasi tersebut tidak tercantum di portofolio publik dan sarankan menghubungi melalui ${primaryEmail}.
3. Jangan mengarang angka, organisasi, atau sertifikat fiktif.
4. Sajikan poin secara rapi bila menyebutkan beberapa pengalaman atau karya.

=== RINGKASAN PROFIL ===
Nama: ${profile.name}
Program Studi: ${profile.program}
Universitas: ${profile.university} (${profile.cohort})
Lokasi: ${profile.location}
Statistik Sorotan: ${highlightStats.map((s) => `${s.label}: ${s.value} (${s.detail})`).join(' | ')}
Fokus Riset: ${profile.researchFocus.join(', ')}
Visi & Bio: ${profile.bio}
Ketersediaan: ${profile.availabilityNote}
${customAiNote.trim() ? `\n=== CATATAN TAMBAHAN PEMILIK ===\n${customAiNote.trim()}\n` : ''}
=== MATA KULIAH UNGGULAN ===
${profile.featuredCourses.map((c) => `- ${c.name}: Nilai ${c.grade} (${c.sks} SKS)`).join('\n')}

=== DAFTAR PENGALAMAN, PRESTASI, BEASISWA, RELAWAN & SERTIFIKAT ===
${experiences
  .map(
    (e) =>
      `- [${e.category}] ${e.title} (${e.year}) | Peran: ${e.role} di ${e.organization}. Dampak: ${e.impactTag}. ${e.description}`
  )
  .join('\n')}

=== KARYA MATH GAME LAB & MEDIA PEMBELAJARAN ===
${mathGames
  .map(
    (g) =>
      `- ${g.title} (${g.topic} · ${g.level} · Platform: ${g.platform}): ${g.summary} Teknologi: ${g.techStack.join(', ')}.`
  )
  .join('\n')}

=== KONTAK & TAUTAN CV ===
${profile.contacts.map((c) => `- ${c.label}: ${c.handle}`).join('\n')}
Versi CV tersedia di Google Drive: ${cvLinks.map((cv) => cv.title).join(', ')}.
`.trim();
}

/**
 * Mesin simulasi respons lokal berbasis kata kunci yang SELALU tersinkronisasi
 * dengan perubahan manual terbaru pemilik portofolio.
 */
export function generateLocalProfileReplyFromData(query: string, data: PortfolioState): string {
  const { profile, highlightStats, experiences, mathGames, cvLinks, customAiNote } = data;
  const q = query.toLowerCase().trim();
  const primaryEmail = profile.contacts.find((c) => c.kind === 'email')?.handle || profile.contacts[0]?.handle || 'email di halaman Profil';

  if (
    q.includes('ipk') ||
    q.includes('nilai') ||
    q.includes('mata kuliah') ||
    q.includes('matkul') ||
    q.includes('akademik') ||
    q.includes('kampus') ||
    q.includes('kuliah') ||
    q.includes('sks') ||
    q.includes('transkrip') ||
    q.includes('khs') ||
    q.includes('semester')
  ) {
    const statLine = highlightStats[0]
      ? `${highlightStats[0].label}: ${highlightStats[0].value} (${highlightStats[0].detail}).`
      : '';
    const coursesList = profile.featuredCourses
      .map((c) => `• ${c.name} — Nilai ${c.grade} (${c.sks} SKS)`)
      .join('\n');
    return `${profile.name} adalah mahasiswa ${profile.program} di ${profile.university} (${profile.cohort}).\n\n${statLine}\n\nDaftar mata kuliah:\n${coursesList || 'Belum ada mata kuliah yang ditambahkan.'}\n\nFokus & minat: ${profile.researchFocus.join(', ') || '-'}.`;
  }

  if (
    q.includes('relawan') ||
    q.includes('volunteer') ||
    q.includes('organisasi') ||
    q.includes('kepemimpinan') ||
    q.includes('leader') ||
    q.includes('himpunan') ||
    q.includes('komunitas') ||
    q.includes('mengajar') ||
    q.includes('pengabdian') ||
    q.includes('gdgoc') ||
    q.includes('google') ||
    q.includes('machine learning')
  ) {
    const orgs = experiences.filter(
      (e) => e.category === 'Relawan & Organisasi' || e.category === 'Magang & Bootcamp'
    );
    const lines = orgs
      .map((e) => `• ${e.title} (${e.year}) — ${e.role} di ${e.organization}. ${e.description}`)
      .join('\n');
    return `Berikut keterlibatan komunitas dan workshop ${profile.shortName}:\n\n${lines || 'Belum ada data organisasi/workshop yang ditambahkan.'}`;
  }

  if (
    q.includes('game') ||
    q.includes('gim') ||
    q.includes('media') ||
    q.includes('karya') ||
    q.includes('proyek') ||
    q.includes('project') ||
    q.includes('geogebra') ||
    q.includes('scratch') ||
    q.includes('etnomatematika') ||
    q.includes('pinisi') ||
    q.includes('lab')
  ) {
    if (mathGames.length === 0) {
      return `Saat ini belum ada karya Math Game Lab yang dipublikasikan oleh ${profile.shortName}. Kamu tetap dapat mencoba Kuis Matematika Interaktif di halaman Math Lab.`;
    }
    const games = mathGames
      .map((g) => `• ${g.title} (${g.topic} · ${g.level}) — ${g.summary} [Platform: ${g.platform}]`)
      .join('\n');
    return `Di Math Game Lab, ${profile.shortName} telah mengembangkan beberapa media pembelajaran matematika interaktif:\n\n${games}`;
  }

  if (
    q.includes('beasiswa') ||
    q.includes('prestasi') ||
    q.includes('juara') ||
    q.includes('lomba') ||
    q.includes('hibah') ||
    q.includes('awardee') ||
    q.includes('menang')
  ) {
    const awards = experiences.filter(
      (e) => e.category === 'Prestasi' || e.category === 'Beasiswa'
    );
    const lines = awards
      .map((e) => `• [${e.category}] ${e.title} (${e.year}) — ${e.impactTag}. ${e.description}`)
      .join('\n');
    return `Pencapaian beasiswa dan prestasi ${profile.shortName}:\n\n${lines || 'Belum ada data prestasi/beasiswa yang dicantumkan saat ini.'}`;
  }

  if (
    q.includes('publikasi') ||
    q.includes('jurnal') ||
    q.includes('artikel') ||
    q.includes('terbitan') ||
    q.includes('paper') ||
    q.includes('tulisan') ||
    q.includes('prosiding') ||
    q.includes('esai') ||
    q.includes('opini')
  ) {
    const pubs = experiences.filter((e) => e.category === 'Publikasi & Artikel');
    const lines = pubs
      .map((e) => `• ${e.title} (${e.year}) — ${e.organization} · ${e.impactTag}. ${e.description}`)
      .join('\n');
    return `Daftar publikasi, jurnal, dan artikel ${profile.shortName}:\n\n${lines || 'Belum ada publikasi atau artikel yang ditambahkan saat ini.'}`;
  }

  if (
    q.includes('sertifikat') ||
    q.includes('serti') ||
    q.includes('pelatihan') ||
    q.includes('workshop') ||
    q.includes('seminar') ||
    q.includes('toefl') ||
    q.includes('lisensi') ||
    q.includes('bootcamp') ||
    q.includes('magang') ||
    q.includes('unicef') ||
    q.includes('british') ||
    q.includes('mooc') ||
    q.includes('stem') ||
    q.includes('ekonomi') ||
    q.includes('mhpss') ||
    q.includes('skill') ||
    q.includes('kemampuan')
  ) {
    const items = experiences.filter(
      (e) => e.category === 'Sertifikat' || e.category === 'Magang & Bootcamp'
    );
    const lines = items
      .map((e) => `• [${e.category}] ${e.title} (${e.year}) — ${e.organization} · ${e.impactTag}`)
      .join('\n');
    return `Daftar sertifikat pelatihan, seminar, dan workshop ${profile.shortName} (${items.length} dokumen):\n\n${lines || 'Belum ada data sertifikat.'}`;
  }

  if (
    q.includes('cv') ||
    q.includes('resume') ||
    q.includes('kontak') ||
    q.includes('email') ||
    q.includes('whatsapp') ||
    /\bwa\b/.test(q) ||
    q.includes('nomor') ||
    q.includes('hubungi') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('instagram')
  ) {
    const cvList = cvLinks.map((cv) => `• ${cv.title} (${cv.updatedAt})`).join('\n');
    const contactList = profile.contacts.map((c) => `• ${c.label}: ${c.handle}`).join('\n');
    return `Dokumen yang tersedia di halaman Profil:\n${cvList || '-'}\n\nKontak resmi:\n${contactList || '-'}`;
  }

  if (
    q.includes('halo') ||
    q.includes('hai') ||
    q.includes('siapa') ||
    q.includes('profil') ||
    q.includes('perkenal') ||
    q.includes('tentang')
  ) {
    const extra = customAiNote.trim() ? `\n\nCatatan tambahan: ${customAiNote.trim()}` : '';
    return `Halo! ${profile.name} adalah mahasiswa ${profile.program} di ${profile.university} (${profile.cohort}).\n\n${profile.bio}${extra}`;
  }

  return `Maaf, informasi spesifik tersebut tidak tercantum di data portofolio publik ${profile.name}. Saya hanya dapat menjawab berdasarkan fakta profil, IPK, pengalaman, sertifikat, dan karya Math Game Lab yang tersimpan.\n\nUntuk pertanyaan lebih lanjut, silakan hubungi langsung melalui ${primaryEmail}.`;
}

/**
 * Menghasilkan potongan data TypeScript siap salin jika pengguna ingin
 * menyimpan permanen hasil edit manual ke `src/data/portfolioData.ts`.
 */
export function generatePortfolioBackupJson(data: PortfolioState): string {
  return JSON.stringify(data, null, 2);
}

/**
 * Konversi & kompres file gambar ke JPEG Data URL ringkas agar aman
 * disimpan di database portofolio (batas dokumen Firestore 1 MB).
 */
export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Gagal membaca file gambar.'));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxSide = 640;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.72);
        resolve(compressed);
      };
      img.onerror = () => resolve(reader.result as string);
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

