import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { ExperienceCategory, ExperienceItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { readImageFileAsDataUrl } from '../utils/portfolioHelpers';
import { GlassModal } from '../components/GlassModal';
import { DocumentationMedia } from '../components/MathVisuals';
import { PageHeroBanner } from '../components/PageHeroBanner';

interface ExperiencePageProps {
  score: number;
  streak: number;
}

const FILTER_CATEGORIES: ExperienceCategory[] = [
  'Semua',
  'Prestasi',
  'Beasiswa',
  'Magang & Bootcamp',
  'Relawan & Organisasi',
  'Publikasi & Artikel',
  'Sertifikat',
];

const ITEM_CATEGORIES: Exclude<ExperienceCategory, 'Semua'>[] = [
  'Prestasi',
  'Beasiswa',
  'Magang & Bootcamp',
  'Relawan & Organisasi',
  'Publikasi & Artikel',
  'Sertifikat',
];

function getCategoryBadgeClass(category: ExperienceItem['category']) {
  switch (category) {
    case 'Prestasi':
      return 'bg-[#BEF264] text-[#1A2E05]';
    case 'Beasiswa':
      return 'bg-[#E9D5FF] text-[#3B0764]';
    case 'Magang & Bootcamp':
      return 'bg-[#8FB339] text-[#111805]';
    case 'Relawan & Organisasi':
      return 'bg-slate-200 text-slate-800 dark:bg-white/15 dark:text-slate-100';
    case 'Publikasi & Artikel':
      return 'bg-[#FDE68A] text-[#78350F]';
    case 'Sertifikat':
      return 'bg-[#BAE6FD] text-[#0C4A6E]';
  }
}

function createEmptyExperience(defaultCat: Exclude<ExperienceCategory, 'Semua'>): ExperienceItem {
  return {
    id: `exp-${Date.now()}`,
    code: 'ITEM-BARU',
    category: defaultCat,
    year: String(new Date().getFullYear()),
    title: '',
    role: '',
    organization: '',
    description: '',
    impactTag: '',
    certificateUrl: 'https://drive.google.com',
    documentationImage: '',
    documentationCaption: '',
    documentationHighlights: [],
    productUrl: '',
    productLabel: 'Lihat Produk / Modul',
  };
}

function ExperienceCard({
  item,
  editMode,
  onOpenDocs,
  onEdit,
  onDelete,
}: {
  item: ExperienceItem;
  editMode: boolean;
  onOpenDocs: (item: ExperienceItem) => void;
  onEdit: (item: ExperienceItem) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <article className="glass-card flex flex-col justify-between rounded-3xl p-6 transition-transform duration-150 hover:-translate-y-0.5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {item.year} · {item.code}
          </span>
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded-full px-3 py-0.5 font-mono text-[11px] font-bold ${getCategoryBadgeClass(item.category)}`}
            >
              {item.category}
            </span>
            {editMode && (
              <>
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  aria-label={`Edit ${item.title}`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#BEF264] text-[#1A2E05] hover:bg-[#a9e845]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  aria-label={`Hapus ${item.title}`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-rose-500/15 text-rose-600 hover:bg-rose-500/25 dark:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>

        <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-slate-900 dark:text-white text-balance">
          {item.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          {item.role} · {item.organization}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
      </div>

      <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-slate-500 dark:text-slate-400">{item.year}</span>
          <span className="font-bold text-slate-800 dark:text-slate-200">{item.impactTag}</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={item.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8FB339] px-3.5 py-2 text-xs font-bold text-[#111805] transition-colors hover:bg-[#A3C947]"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>
              {item.category === 'Publikasi & Artikel'
                ? 'Baca Terbitan'
                : item.certificateUrl.startsWith('/assets/')
                  ? 'Lihat Sertifikat'
                  : 'Serti GDrive'}
            </span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDocs(item)}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-white dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/[0.12]"
          >
            <ImageIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{item.documentationImage.startsWith('/assets/aistudio/') ? 'Pratinjau / Detail' : 'Foto Dok / Produk'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ExperiencePage({ score, streak }: ExperiencePageProps) {
  const { data, editMode, upsertExperience, deleteExperience } = usePortfolio();
  const experiences = data.experiences;

  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory>('Semua');
  const [activeDocItem, setActiveDocItem] = useState<ExperienceItem | null>(null);
  const [editorItem, setEditorItem] = useState<ExperienceItem | null>(null);
  const [highlightsText, setHighlightsText] = useState('');
  const photoInputRef = useRef<HTMLInputElement>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: experiences.length };
    for (const item of experiences) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [experiences]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Semua') return experiences;
    return experiences.filter((item) => item.category === selectedCategory);
  }, [experiences, selectedCategory]);

  const mainExperiences = useMemo(
    () => experiences.filter((item) => item.category !== 'Sertifikat'),
    [experiences]
  );
  const certificateItems = useMemo(
    () => experiences.filter((item) => item.category === 'Sertifikat'),
    [experiences]
  );

  const openEditor = (item: ExperienceItem) => {
    setEditorItem({ ...item });
    setHighlightsText(item.documentationHighlights.join('\n'));
  };

  const openNewEditor = () => {
    const cat = selectedCategory === 'Semua' ? 'Prestasi' : selectedCategory;
    openEditor(createEmptyExperience(cat));
  };

  const handleSaveEditor = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editorItem || !editorItem.title.trim()) return;
    upsertExperience({
      ...editorItem,
      title: editorItem.title.trim(),
      documentationHighlights: highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    });
    setEditorItem(null);
  };

  const handleUploadDocPhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/') || !editorItem) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setEditorItem((prev) => (prev ? { ...prev, documentationImage: dataUrl } : prev));
    } catch {
      // Abaikan
    }
    event.target.value = '';
  };

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#84CC16] focus:outline-none focus:ring-2 focus:ring-[#BEF264]/40 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:focus:border-[#BEF264]';

  return (
    <div className="page-enter space-y-6">
      <PageHeroBanner
        pageNumber="02"
        title="JEJAK & SERTIFIKAT"
        subtitle="PRESTASI · BEASISWA · MAGANG · RELAWAN · PUBLIKASI · SERTIFIKAT"
        stickerLabel="GDRIVE & KARYA"
        score={score}
        streak={streak}
      />

      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              Rekam Jejak & Kontribusi
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Pilih kategori untuk memindai pengalaman, prestasi, dan sertifikat secara cepat.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {editMode && (
              <button
                type="button"
                onClick={openNewEditor}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#BAE6FD] px-4 py-1.5 text-xs font-bold text-[#0F172A] hover:bg-[#93DBFD]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Item</span>
              </button>
            )}
            <span className="whitespace-nowrap rounded-full bg-[#E9D5FF] px-3.5 py-1 font-mono text-xs font-bold text-[#3B0764]">
              {filteredItems.length} Item
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori pengalaman"
          className="mt-4 flex flex-wrap gap-2"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                  isActive
                    ? 'border-[#84CC16] bg-[#BEF264] text-[#1A2E05] shadow-sm'
                    : 'border-slate-200/90 bg-white/80 text-slate-700 hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1] dark:hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-[#1A2E05]/75' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {counts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {selectedCategory === 'Semua' ? (
        <div className="space-y-8">
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {mainExperiences.map((item) => (
              <ExperienceCard
                key={item.id}
                item={item}
                editMode={editMode}
                onOpenDocs={setActiveDocItem}
                onEdit={openEditor}
                onDelete={deleteExperience}
              />
            ))}
          </section>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Sertifikat & Lisensi Pedagogi
              </h2>
              <div className="flex items-center gap-2">
                {editMode && (
                  <button
                    type="button"
                    onClick={() => openEditor(createEmptyExperience('Sertifikat'))}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#BAE6FD] px-3 py-1 text-xs font-bold text-[#0F172A]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Sertifikat</span>
                  </button>
                )}
                <span className="rounded-full bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-bold text-[#1A2E05]">
                  GDrive & Foto Dok
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {certificateItems.map((item) => (
                <ExperienceCard
                  key={item.id}
                  item={item}
                  editMode={editMode}
                  onOpenDocs={setActiveDocItem}
                  onEdit={openEditor}
                  onDelete={deleteExperience}
                />
              ))}
            </div>
          </section>
        </div>
      ) : filteredItems.length === 0 ? (
        <section className="glass-card rounded-3xl p-8 text-center">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Belum ada data pada kategori {selectedCategory}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {editMode
              ? 'Klik tombol "Tambah Item" di atas untuk menambahkan jurnal, artikel, atau terbitan baru.'
              : 'Pemilik portofolio dapat menambahkan entri baru melalui Mode Edit.'}
          </p>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((item) => (
            <ExperienceCard
              key={item.id}
              item={item}
              editMode={editMode}
              onOpenDocs={setActiveDocItem}
              onEdit={openEditor}
              onDelete={deleteExperience}
            />
          ))}
        </section>
      )}

      {/* Modal Pop-up Dokumentasi */}
      <GlassModal
        isOpen={Boolean(activeDocItem)}
        onClose={() => setActiveDocItem(null)}
        title={activeDocItem?.title || ''}
        subtitle={
          activeDocItem
            ? `${activeDocItem.category} · ${activeDocItem.year} · ${activeDocItem.organization}`
            : undefined
        }
      >
        {activeDocItem && (
          <div className="space-y-5">
            <DocumentationMedia
              src={activeDocItem.documentationImage}
              title={activeDocItem.title}
              category={activeDocItem.category}
              year={activeDocItem.year}
              code={activeDocItem.code}
            />

            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Keterangan Kegiatan
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeDocItem.documentationCaption || activeDocItem.description}
              </p>
            </div>

            {activeDocItem.documentationHighlights.length > 0 && (
              <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Dampak & Capaian Utama
                </h3>
                <ul className="space-y-2">
                  {activeDocItem.documentationHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65A30D] dark:text-[#BEF264]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={activeDocItem.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05] hover:bg-[#a9e845]"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {activeDocItem.category === 'Publikasi & Artikel'
                    ? 'Buka Jurnal / Artikel'
                    : activeDocItem.certificateUrl.startsWith('/assets/')
                      ? 'Buka Sertifikat (PDF)'
                      : 'Buka Sertifikat (GDrive)'}
                </span>
              </a>

              {activeDocItem.productUrl && (
                <a
                  href={activeDocItem.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[#BAE6FD] px-5 py-2 text-xs font-bold text-[#0C4A6E] hover:bg-[#93DBFD]"
                >
                  <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{activeDocItem.productLabel || 'Lihat Produk / Modul'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              )}
            </div>
          </div>
        )}
      </GlassModal>

      {/* Modal Tambah / Edit Item Pengalaman & Sertifikat */}
      <GlassModal
        isOpen={Boolean(editorItem)}
        onClose={() => setEditorItem(null)}
        title={experiences.some((e) => e.id === editorItem?.id) ? 'Edit Pengalaman / Sertifikat' : 'Tambah Pengalaman / Sertifikat'}
      >
        {editorItem && (
          <form onSubmit={handleSaveEditor} className="space-y-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Kategori</label>
                <select
                  className={inputClass}
                  value={editorItem.category}
                  onChange={(e) =>
                    setEditorItem((prev) =>
                      prev ? { ...prev, category: e.target.value as ExperienceItem['category'] } : prev
                    )
                  }
                >
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Tahun</label>
                <input className={`${inputClass} font-mono`} value={editorItem.year} onChange={(e) => setEditorItem((p) => (p ? { ...p, year: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Kode</label>
                <input className={`${inputClass} font-mono`} value={editorItem.code} onChange={(e) => setEditorItem((p) => (p ? { ...p, code: e.target.value } : p))} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Judul Kegiatan / Sertifikat</label>
              <input required className={inputClass} value={editorItem.title} onChange={(e) => setEditorItem((p) => (p ? { ...p, title: e.target.value } : p))} />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Peran</label>
                <input className={inputClass} value={editorItem.role} onChange={(e) => setEditorItem((p) => (p ? { ...p, role: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Organisasi / Penyelenggara</label>
                <input className={inputClass} value={editorItem.organization} onChange={(e) => setEditorItem((p) => (p ? { ...p, organization: e.target.value } : p))} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Deskripsi Singkat (di kartu)</label>
              <textarea rows={2} className={inputClass} value={editorItem.description} onChange={(e) => setEditorItem((p) => (p ? { ...p, description: e.target.value } : p))} />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Label Dampak (pojok kanan bawah)</label>
                <input className={inputClass} placeholder="Contoh: Nasional #1" value={editorItem.impactTag} onChange={(e) => setEditorItem((p) => (p ? { ...p, impactTag: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">
                  {editorItem.category === 'Publikasi & Artikel'
                    ? 'Link Jurnal / Artikel / DOI'
                    : 'Link Sertifikat (Google Drive / PDF)'}
                </label>
                <input className={`${inputClass} font-mono text-xs`} value={editorItem.certificateUrl} onChange={(e) => setEditorItem((p) => (p ? { ...p, certificateUrl: e.target.value } : p))} />
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-slate-200/80 p-3.5 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Foto Dokumentasi</label>
                <input ref={photoInputRef} type="file" accept="image/*" onChange={handleUploadDocPhoto} className="sr-only" />
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#BAE6FD] px-3 py-1 text-[11px] font-bold text-[#0F172A]"
                >
                  <Camera className="h-3 w-3" />
                  <span>Upload Foto</span>
                </button>
              </div>
              <input className={`${inputClass} font-mono text-xs`} placeholder="Atau tempel URL / path /images/dok.jpg" value={editorItem.documentationImage} onChange={(e) => setEditorItem((p) => (p ? { ...p, documentationImage: e.target.value } : p))} />
              <textarea rows={2} className={inputClass} placeholder="Keterangan kegiatan di dalam pop-up" value={editorItem.documentationCaption} onChange={(e) => setEditorItem((p) => (p ? { ...p, documentationCaption: e.target.value } : p))} />
              <textarea rows={2} className={inputClass} placeholder="Poin dampak utama (satu poin per baris)" value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Link Produk / Modul (opsional)</label>
                <input className={`${inputClass} font-mono text-xs`} value={editorItem.productUrl || ''} onChange={(e) => setEditorItem((p) => (p ? { ...p, productUrl: e.target.value } : p))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">Label Tombol Produk</label>
                <input className={inputClass} value={editorItem.productLabel || ''} onChange={(e) => setEditorItem((p) => (p ? { ...p, productLabel: e.target.value } : p))} />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditorItem(null)} className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-white/15">Batal</button>
              <button type="submit" className="cursor-pointer rounded-full bg-[#BEF264] px-5 py-2 text-xs font-bold text-[#1A2E05]">Simpan</button>
            </div>
          </form>
        )}
      </GlassModal>
    </div>
  );
}
