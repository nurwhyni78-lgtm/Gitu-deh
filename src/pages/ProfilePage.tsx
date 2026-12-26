import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  Code2,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CVVersion,
  HighlightStat,
  PageId,
  ProfileLink,
} from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { CourseItem, ProfileState, readImageFileAsDataUrl } from '../utils/portfolioHelpers';
import { ProfileAvatar } from '../components/MathVisuals';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { GlassModal } from '../components/GlassModal';

interface ProfilePageProps {
  onNavigate: (page: PageId) => void;
  score: number;
  streak: number;
}

function getContactIcon(kind: ProfileLink['kind']) {
  switch (kind) {
    case 'email':
      return Mail;
    case 'whatsapp':
      return MessageCircle;
    case 'linkedin':
      return Linkedin;
    case 'github':
      return Code2;
    case 'instagram':
      return Instagram;
    case 'geogebra':
      return Compass;
  }
}

export function ProfilePage({ onNavigate, score, streak }: ProfilePageProps) {
  const {
    data,
    editMode,
    updateProfile,
    updateCvLinks,
    updateHighlightStats,
  } = usePortfolio();

  const { profile, cvLinks, highlightStats } = data;

  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [modalKind, setModalKind] = useState<
    null | 'profile' | 'contacts' | 'cv' | 'stats' | 'research' | 'courses'
  >(null);

  // Draft states
  const [draftProfile, setDraftProfile] = useState<ProfileState>(profile);
  const [draftContacts, setDraftContacts] = useState<ProfileLink[]>(profile.contacts);
  const [draftCv, setDraftCv] = useState<CVVersion[]>(cvLinks);
  const [draftStats, setDraftStats] = useState<HighlightStat[]>(highlightStats);
  const [draftResearchText, setDraftResearchText] = useState('');
  const [draftAvailability, setDraftAvailability] = useState('');
  const [draftCourses, setDraftCourses] = useState<CourseItem[]>(profile.featuredCourses);

  const cvDropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cvDropdownRef.current && !cvDropdownRef.current.contains(event.target as Node)) {
        setCvMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCvMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      updateProfile({ ...profile, photoUrl: dataUrl });
    } catch {
      // Abaikan jika gagal membaca gambar
    }
    event.target.value = '';
  };

  const openModal = (kind: typeof modalKind) => {
    if (kind === 'profile') setDraftProfile({ ...profile });
    if (kind === 'contacts') setDraftContacts(profile.contacts.map((c) => ({ ...c })));
    if (kind === 'cv') setDraftCv(cvLinks.map((c) => ({ ...c })));
    if (kind === 'stats') setDraftStats(highlightStats.map((s) => ({ ...s })));
    if (kind === 'research') {
      setDraftResearchText(profile.researchFocus.join(', '));
      setDraftAvailability(profile.availabilityNote);
    }
    if (kind === 'courses') setDraftCourses(profile.featuredCourses.map((c) => ({ ...c })));
    setCvMenuOpen(false);
    setModalKind(kind);
  };

  const handleSaveProfile = (event: React.FormEvent) => {
    event.preventDefault();
    updateProfile({
      ...profile,
      ...draftProfile,
      name: draftProfile.name.trim() || profile.name,
      shortName: draftProfile.shortName.trim() || draftProfile.name.trim().split(' ')[0] || profile.shortName,
    });
    setModalKind(null);
  };

  const handleSaveContacts = (event: React.FormEvent) => {
    event.preventDefault();
    updateProfile({
      ...profile,
      contacts: draftContacts.filter((c) => c.label.trim() && c.url.trim()),
    });
    setModalKind(null);
  };

  const handleSaveCv = (event: React.FormEvent) => {
    event.preventDefault();
    updateCvLinks(draftCv.filter((c) => c.title.trim()));
    setModalKind(null);
  };

  const handleSaveStats = (event: React.FormEvent) => {
    event.preventDefault();
    updateHighlightStats(draftStats);
    setModalKind(null);
  };

  const handleSaveResearch = (event: React.FormEvent) => {
    event.preventDefault();
    const list = draftResearchText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    updateProfile({
      ...profile,
      researchFocus: list,
      availabilityNote: draftAvailability.trim(),
    });
    setModalKind(null);
  };

  const handleSaveCourses = (event: React.FormEvent) => {
    event.preventDefault();
    updateProfile({
      ...profile,
      featuredCourses: draftCourses.filter((c) => c.name.trim()),
    });
    setModalKind(null);
  };

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:focus:border-[#BEF264]';

  return (
    <div className="page-enter space-y-6">
      <PageHeroBanner
        pageNumber="01"
        title="PROFIL & BIO"
        subtitle="IDENTITAS AKADEMIK · PENDIDIKAN MATEMATIKA"
        stickerLabel="PEDAGOGI VISUAL"
        score={score}
        streak={streak}
      />

      {/* Kartu Utama Profil */}
      <section className="glass-card rounded-3xl p-5 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-6 lg:col-span-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex flex-col items-start gap-2.5 sm:items-center">
                <ProfileAvatar
                  key={profile.photoUrl}
                  src={profile.photoUrl}
                  name={profile.name}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                  aria-label="Unggah foto profil"
                />
                {editMode && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#84CC16] bg-[#BEF264] px-3.5 py-1 text-xs font-bold text-[#1A2E05] transition-colors hover:bg-[#a9e845]"
                  >
                    <Camera className="h-3.5 w-3.5 shrink-0" />
                    <span>Ganti Foto</span>
                  </button>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-bold text-[#1A2E05]">
                    {profile.statusBadge}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#E9D5FF] px-3 py-1 font-mono text-[11px] font-bold text-[#3B0764]">
                    {profile.roleBadge}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl text-balance">
                    {profile.name}
                  </h2>
                  {editMode && (
                    <button
                      type="button"
                      onClick={() => openModal('profile')}
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border border-[#84CC16] bg-[#BEF264]/25 px-3 py-1 text-xs font-bold text-[#1A2E05] dark:text-[#BEF264]"
                    >
                      <Pencil className="h-3 w-3 shrink-0" />
                      <span>Edit Profil</span>
                    </button>
                  )}
                </div>

                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 sm:text-base">
                  {profile.program} · {profile.university}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {profile.cohort}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-base font-bold leading-snug text-slate-900 dark:text-white sm:text-lg text-balance">
                {profile.headline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="relative" ref={cvDropdownRef}>
                <button
                  type="button"
                  onClick={() => setCvMenuOpen((prev) => !prev)}
                  aria-expanded={cvMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#BEF264] px-5 py-2.5 text-sm font-bold text-[#1A2E05] shadow-sm transition-all duration-150 hover:bg-[#a9e845]"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>Unduh CV ({cvLinks.length} Versi)</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-150 ${cvMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {cvMenuOpen && (
                  <div
                    role="menu"
                    className="modal-enter absolute left-0 top-[calc(100%+10px)] z-30 w-80 max-w-[calc(100vw-3rem)] rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#1B1F29]/95"
                  >
                    <p className="px-3 pb-1.5 pt-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Pilih Versi CV (Google Drive)
                    </p>
                    <div className="space-y-1">
                      {cvLinks.map((cv) => (
                        <a
                          key={cv.id}
                          href={cv.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setCvMenuOpen(false)}
                          className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#BEF264]/25 dark:hover:bg-[#BEF264]/15"
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#BEF264]" />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 dark:text-white">{cv.title}</p>
                              <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-400">{cv.subtitle}</p>
                              <p className="mt-1 font-mono text-[10px] text-slate-500">
                                Diperbarui {cv.updatedAt}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-900 dark:group-hover:text-[#BEF264]" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => openModal('cv')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#84CC16] bg-[#BEF264]/20 px-4 py-2 text-xs font-bold text-[#1A2E05] dark:text-[#BEF264]"
                >
                  <Pencil className="h-3.5 w-3.5 shrink-0" />
                  <span>Edit Link CV</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('pengalaman')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12]"
              >
                <span>Lihat Rekam Jejak</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mathlab')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#BAE6FD] px-5 py-2.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#93DBFD]"
              >
                <span>Buka Math Lab</span>
              </button>
            </div>
          </div>

          {/* Kontak Cepat */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Tautan & Kontak Cepat
                </p>
                {editMode && (
                  <button
                    type="button"
                    onClick={() => openModal('contacts')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#BEF264] px-2.5 py-0.5 text-[10px] font-bold text-[#1A2E05]"
                  >
                    <Pencil className="h-2.5 w-2.5" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              <div className="mt-3 space-y-2">
                {profile.contacts.map((contact, idx) => {
                  const Icon = getContactIcon(contact.kind);
                  return (
                    <a
                      key={`${contact.label}-${idx}`}
                      href={contact.url}
                      target={contact.kind === 'email' ? undefined : '_blank'}
                      rel={contact.kind === 'email' ? undefined : 'noopener noreferrer'}
                      className="flex min-h-[42px] items-center justify-between gap-3 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#84CC16] hover:bg-[#BEF264]/20 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:bg-[#BEF264]/15 dark:hover:text-white"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
                        <span className="truncate font-mono text-[11px]">{contact.handle}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento 3 Statistik Sorotan */}
      <section aria-label="Statistik sorotan akademik" className="space-y-3">
        {editMode && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => openModal('stats')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#84CC16] bg-[#BEF264] px-3.5 py-1 text-xs font-bold text-[#1A2E05]"
            >
              <Pencil className="h-3 w-3" />
              <span>Edit 3 Kartu Statistik</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {highlightStats.map((stat) => {
            const pillStyles =
              stat.accent === 'lime'
                ? 'bg-[#BEF264] text-[#1A2E05]'
                : stat.accent === 'lavender'
                  ? 'bg-[#E9D5FF] text-[#3B0764]'
                  : 'bg-[#BAE6FD] text-[#0C4A6E]';

            return (
              <article key={stat.id} className="glass-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${pillStyles}`}>
                    {stat.label}
                  </span>
                </div>
                <p className="mt-4 font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                  {stat.detail}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bento Akademik: Fokus Riset & Mata Kuliah Unggulan */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Fokus Riset & Ketersediaan
              </h2>
              {editMode && (
                <button
                  type="button"
                  onClick={() => openModal('research')}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#BEF264] px-2.5 py-0.5 text-[10px] font-bold text-[#1A2E05]"
                >
                  <Pencil className="h-2.5 w-2.5" />
                  <span>Edit</span>
                </button>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.availabilityNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.researchFocus.map((topic, idx) => (
                <span
                  key={`${topic}-${idx}`}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    idx % 3 === 0
                      ? 'bg-[#E9D5FF]/90 text-[#3B0764]'
                      : idx % 3 === 1
                        ? 'bg-[#BEF264]/90 text-[#1A2E05]'
                        : 'bg-[#BAE6FD]/90 text-[#0C4A6E]'
                  }`}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-white/10">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Ingin ringkasan cepat?</span>
            <button
              type="button"
              onClick={() => onNavigate('ai')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-slate-900 underline decoration-[#84CC16] decoration-2 underline-offset-4 transition-opacity hover:opacity-80 dark:text-[#BEF264] dark:decoration-[#BEF264]/60"
            >
              <span>Tanya Asisten AI</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Mata Kuliah Unggulan
              </h2>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {profile.featuredCourses.length} pilihan
              </span>
            </div>
            {editMode && (
              <button
                type="button"
                onClick={() => openModal('courses')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#BEF264] px-2.5 py-0.5 text-[10px] font-bold text-[#1A2E05]"
              >
                <Pencil className="h-2.5 w-2.5" />
                <span>Edit</span>
              </button>
            )}
          </div>

          <div className="mt-4 divide-y divide-slate-200/80 dark:divide-white/10">
            {profile.featuredCourses.map((course, idx) => (
              <div
                key={`${course.name}-${idx}`}
                className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{course.name}</p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{course.sks} SKS</p>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 font-mono text-xs font-bold text-slate-900 dark:border-white/12 dark:bg-white/[0.06] dark:text-[#BEF264]">
                  {course.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL 1: EDIT PROFIL */}
      <GlassModal isOpen={modalKind === 'profile'} onClose={() => setModalKind(null)} title="Edit Identitas Profil">
        <form onSubmit={handleSaveProfile} className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Nama Lengkap</label>
              <input className={inputClass} value={draftProfile.name} onChange={(e) => setDraftProfile((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Nama Panggilan</label>
              <input className={inputClass} value={draftProfile.shortName} onChange={(e) => setDraftProfile((p) => ({ ...p, shortName: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Lencana Status (Hijau)</label>
              <input className={inputClass} value={draftProfile.statusBadge} onChange={(e) => setDraftProfile((p) => ({ ...p, statusBadge: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Lencana Peran (Ungu)</label>
              <input className={inputClass} value={draftProfile.roleBadge} onChange={(e) => setDraftProfile((p) => ({ ...p, roleBadge: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Program Studi</label>
              <input className={inputClass} value={draftProfile.program} onChange={(e) => setDraftProfile((p) => ({ ...p, program: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Universitas</label>
              <input className={inputClass} value={draftProfile.university} onChange={(e) => setDraftProfile((p) => ({ ...p, university: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Angkatan / Semester</label>
              <input className={inputClass} value={draftProfile.cohort} onChange={(e) => setDraftProfile((p) => ({ ...p, cohort: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Lokasi</label>
              <input className={inputClass} value={draftProfile.location} onChange={(e) => setDraftProfile((p) => ({ ...p, location: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Headline / Tagline</label>
            <input className={inputClass} value={draftProfile.headline} onChange={(e) => setDraftProfile((p) => ({ ...p, headline: e.target.value }))} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Ringkasan Bio</label>
            <textarea rows={3} className={inputClass} value={draftProfile.bio} onChange={(e) => setDraftProfile((p) => ({ ...p, bio: e.target.value }))} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">URL Foto Profil (opsional)</label>
            <input className={`${inputClass} font-mono text-xs`} value={draftProfile.photoUrl} onChange={(e) => setDraftProfile((p) => ({ ...p, photoUrl: e.target.value }))} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>

      {/* MODAL 2: EDIT KONTAK */}
      <GlassModal isOpen={modalKind === 'contacts'} onClose={() => setModalKind(null)} title="Edit Kontak & Tautan">
        <form onSubmit={handleSaveContacts} className="space-y-3">
          {draftContacts.map((c, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200/80 p-3 dark:border-white/10 sm:grid-cols-12">
              <select
                className={`${inputClass} sm:col-span-3`}
                value={c.kind}
                onChange={(e) =>
                  setDraftContacts((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, kind: e.target.value as ProfileLink['kind'] } : item))
                  )
                }
              >
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="linkedin">LinkedIn</option>
                <option value="github">GitHub</option>
                <option value="instagram">Instagram</option>
                <option value="geogebra">GeoGebra</option>
              </select>
              <input
                className={`${inputClass} sm:col-span-3`}
                placeholder="Label"
                value={c.label}
                onChange={(e) =>
                  setDraftContacts((prev) => prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)))
                }
              />
              <input
                className={`${inputClass} font-mono text-xs sm:col-span-5`}
                placeholder="Teks tampil / URL"
                value={c.handle}
                onChange={(e) =>
                  setDraftContacts((prev) => prev.map((item, i) => (i === idx ? { ...item, handle: e.target.value } : item)))
                }
              />
              <button
                type="button"
                onClick={() => setDraftContacts((prev) => prev.filter((_, i) => i !== idx))}
                className="flex items-center justify-center rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15 sm:col-span-1"
                aria-label="Hapus kontak"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <input
                className={`${inputClass} font-mono text-xs sm:col-span-12`}
                placeholder="URL tujuan (mailto:..., https://wa.me/628..., atau https://...)"
                value={c.url}
                onChange={(e) =>
                  setDraftContacts((prev) => prev.map((item, i) => (i === idx ? { ...item, url: e.target.value } : item)))
                }
              />
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDraftContacts((prev) => [...prev, { label: 'Tautan', handle: '', url: 'https://', kind: 'linkedin' }])}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Kontak</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setDraftContacts((prev) => [
                  ...prev,
                  { label: 'WhatsApp', handle: '0812-xxxx-xxxx', url: 'https://wa.me/6281234567890', kind: 'whatsapp' },
                ])
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BEF264] px-4 py-2 text-xs font-bold text-[#1A2E05]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>+ WhatsApp</span>
            </button>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>

      {/* MODAL 3: EDIT CV MULTI-VERSI */}
      <GlassModal isOpen={modalKind === 'cv'} onClose={() => setModalKind(null)} title="Edit Tautan CV (Google Drive)">
        <form onSubmit={handleSaveCv} className="space-y-3">
          {draftCv.map((cv, idx) => (
            <div key={cv.id} className="space-y-2 rounded-2xl border border-slate-200/80 p-3.5 dark:border-white/10">
              <div className="flex items-center gap-2">
                <input
                  className={inputClass}
                  placeholder="Judul CV"
                  value={cv.title}
                  onChange={(e) => setDraftCv((prev) => prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item)))}
                />
                <input
                  className={`${inputClass} max-w-[130px] font-mono text-xs`}
                  placeholder="Mei 2026"
                  value={cv.updatedAt}
                  onChange={(e) => setDraftCv((prev) => prev.map((item, i) => (i === idx ? { ...item, updatedAt: e.target.value } : item)))}
                />
                <button
                  type="button"
                  onClick={() => setDraftCv((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-2 text-rose-500"
                  aria-label="Hapus CV"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <input
                className={inputClass}
                placeholder="Deskripsi singkat"
                value={cv.subtitle}
                onChange={(e) => setDraftCv((prev) => prev.map((item, i) => (i === idx ? { ...item, subtitle: e.target.value } : item)))}
              />
              <input
                className={`${inputClass} font-mono text-xs`}
                placeholder="Link Google Drive (https://drive.google.com/...)"
                value={cv.url}
                onChange={(e) => setDraftCv((prev) => prev.map((item, i) => (i === idx ? { ...item, url: e.target.value } : item)))}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setDraftCv((prev) => [
                ...prev,
                { id: `cv-${Date.now()}`, title: 'CV Baru', subtitle: 'Fokus lamaran', url: 'https://drive.google.com', updatedAt: '2026' },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Versi CV</span>
          </button>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>

      {/* MODAL 4: EDIT 3 STATISTIK */}
      <GlassModal isOpen={modalKind === 'stats'} onClose={() => setModalKind(null)} title="Edit Kartu Statistik Sorotan">
        <form onSubmit={handleSaveStats} className="space-y-3">
          {draftStats.map((s, idx) => (
            <div key={s.id} className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200/80 p-3 dark:border-white/10 sm:grid-cols-3">
              <input
                className={inputClass}
                placeholder="Label"
                value={s.label}
                onChange={(e) => setDraftStats((prev) => prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)))}
              />
              <input
                className={`${inputClass} font-mono font-bold`}
                placeholder="Angka Utama"
                value={s.value}
                onChange={(e) => setDraftStats((prev) => prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item)))}
              />
              <input
                className={inputClass}
                placeholder="Keterangan"
                value={s.detail}
                onChange={(e) => setDraftStats((prev) => prev.map((item, i) => (i === idx ? { ...item, detail: e.target.value } : item)))}
              />
            </div>
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>

      {/* MODAL 5: EDIT FOKUS RISET */}
      <GlassModal isOpen={modalKind === 'research'} onClose={() => setModalKind(null)} title="Edit Fokus Riset & Ketersediaan">
        <form onSubmit={handleSaveResearch} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Keterangan Ketersediaan</label>
            <textarea rows={3} className={inputClass} value={draftAvailability} onChange={(e) => setDraftAvailability(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Tag Fokus Riset (pisahkan dengan koma)</label>
            <input className={inputClass} value={draftResearchText} onChange={(e) => setDraftResearchText(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>

      {/* MODAL 6: EDIT MATA KULIAH */}
      <GlassModal isOpen={modalKind === 'courses'} onClose={() => setModalKind(null)} title="Edit Mata Kuliah Unggulan">
        <form onSubmit={handleSaveCourses} className="space-y-3">
          {draftCourses.map((course, idx) => (
            <div key={idx} className="grid grid-cols-12 items-center gap-2">
              <input
                className={`${inputClass} col-span-6`}
                placeholder="Nama Mata Kuliah"
                value={course.name}
                onChange={(e) => setDraftCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c)))}
              />
              <input
                className={`${inputClass} col-span-2 font-mono`}
                placeholder="A"
                value={course.grade}
                onChange={(e) => setDraftCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, grade: e.target.value } : c)))}
              />
              <input
                type="number"
                className={`${inputClass} col-span-3 font-mono`}
                placeholder="SKS"
                value={course.sks}
                onChange={(e) => setDraftCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, sks: Number(e.target.value) || 0 } : c)))}
              />
              <button
                type="button"
                onClick={() => setDraftCourses((prev) => prev.filter((_, i) => i !== idx))}
                className="col-span-1 flex justify-center text-rose-500"
                aria-label="Hapus mata kuliah"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setDraftCourses((prev) => [...prev, { name: '', grade: 'A', sks: 3 }])}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Mata Kuliah</span>
          </button>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalKind(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
            <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
