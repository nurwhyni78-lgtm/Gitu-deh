import React from 'react';
import { Sparkles } from 'lucide-react';

interface PageHeroBannerProps {
  pageNumber: string;
  title: string;
  subtitle: string;
  stickerLabel: string;
  score: number;
  streak: number;
  formulaLabel?: string;
}

/**
 * Banner editorial di bagian atas setiap halaman:
 * - Dark Mode: mempertahankan estetika prototipe gelap dengan grafik Kartesius f(x) = 4x + 3 berpendar di sisi kanan.
 * - Light Mode: tetap menyamping (kiri teks bersih, kanan elemen matematika geometris modern tanpa kotak kaku) sehingga tidak pernah menutupi teks.
 */
export function PageHeroBanner({
  pageNumber,
  title,
  subtitle,
  stickerLabel,
  score,
  streak,
  formulaLabel = 'f(x) = 4x + 3',
}: PageHeroBannerProps) {
  return (
    <section className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-6 md:p-7">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-[#BEF264]/35 blur-3xl dark:bg-[#BEF264]/28 sm:h-64 sm:w-64"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-1/4 h-44 w-44 rounded-full bg-[#E9D5FF]/55 blur-3xl dark:bg-[#A855F7]/24 sm:h-56 sm:w-56"
        aria-hidden="true"
      />

      {/* Grid halus khusus Dark Mode di belakang banner */}
      <div
        className="pointer-events-none absolute inset-0 hidden opacity-65 dark:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
        aria-hidden="true"
      />

      {/* Khusus Light Mode: titik-titik milimeter sangat halus hanya di sudut kanan */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[44%] opacity-55 dark:hidden"
        style={{
          backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.14) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(to left, black 45%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, black 45%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Khusus Dark Mode: grafik Kartesius menyatu di latar kanan sesuai prototipe */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] dark:block sm:w-[50%] md:w-[44%]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 320 190" className="h-full w-full" preserveAspectRatio="xMaxYMid slice">
          <line
            x1="48"
            y1="142"
            x2="305"
            y2="142"
            stroke="rgba(226,232,240,0.45)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <line
            x1="108"
            y1="16"
            x2="108"
            y2="176"
            stroke="rgba(226,232,240,0.45)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <line
            x1="218"
            y1="76"
            x2="218"
            y2="142"
            stroke="#84CC16"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="108"
            y1="76"
            x2="218"
            y2="76"
            stroke="#A855F7"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M 65 156 Q 162 28 292 124"
            fill="none"
            stroke="#84CC16"
            strokeOpacity="0.38"
            strokeWidth="1.4"
            strokeDasharray="5 5"
          />
          <line
            x1="68"
            y1="163"
            x2="288"
            y2="37"
            stroke="#A855F7"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <circle cx="108" cy="142" r="3" fill="#CBD5E1" />
          <circle cx="218" cy="76" r="11" fill="#BEF264" fillOpacity="0.3" />
          <circle cx="218" cy="76" r="5.5" fill="#BEF264" stroke="#111318" strokeWidth="2.2" />
          <text x="294" y="136" className="fill-slate-300/80 font-mono text-[10px] font-semibold">
            x
          </text>
          <text x="114" y="28" className="fill-slate-300/80 font-mono text-[10px] font-semibold">
            y
          </text>
        </svg>
      </div>

      {/* Konten utama */}
      <div className="relative z-10 flex flex-col gap-3.5 sm:gap-4">
        {/* Baris meta atas ringkas tanpa skor/streak */}
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-medium tracking-wide text-slate-600 dark:text-slate-300 sm:text-[11px]">
          <span className="truncate">
            LAMAN {pageNumber}/04 // MATH.EDU // {new Date().getFullYear()}
          </span>
        </div>

        {/* Baris konten: SELALU menyamping di Light & Dark Mode */}
        <div className="flex items-center justify-between gap-3 sm:gap-5">
          {/* Kolom kiri: Judul, subjudul, dan stiker limau */}
          <div className="min-w-0 flex-1 space-y-2 sm:max-w-[65%]">
            <div className="space-y-1">
              <h1 className="text-xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl text-balance">
                {title}
              </h1>
              <p className="font-mono text-[10px] font-medium leading-relaxed tracking-wider text-slate-600 dark:text-slate-200/90 sm:text-xs">
                {subtitle}
              </p>
            </div>

            <div className="pt-1">
              <div className="relative inline-flex max-w-full items-center gap-1.5 rounded-full border-2 border-[#1A2E05] bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-bold tracking-wide text-[#1A2E05] shadow-md sm:px-4 sm:py-1.5 sm:text-xs">
                <span
                  className="pointer-events-none absolute -left-1.5 -top-1.5 h-2 w-2 border border-[#7C3AED] bg-white dark:border-[#C084FC] sm:h-2.5 sm:w-2.5"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -right-1.5 -top-1.5 h-2 w-2 border border-[#7C3AED] bg-white dark:border-[#C084FC] sm:h-2.5 sm:w-2.5"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2 w-2 border border-[#7C3AED] bg-white dark:border-[#C084FC] sm:h-2.5 sm:w-2.5"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-2 w-2 border border-[#7C3AED] bg-white dark:border-[#C084FC] sm:h-2.5 sm:w-2.5"
                  aria-hidden="true"
                />
                <Sparkles className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                <span className="truncate">{stickerLabel}</span>
              </div>
            </div>
          </div>

          {/* Khusus Light Mode: emblem geometri/trigonometri modern di kanan (menyamping, tanpa kotak, bebas tumpuk teks!) */}
          <div
            className="flex shrink-0 flex-col items-center justify-center gap-1.5 dark:hidden"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 150 132"
              className="h-[104px] w-[112px] sm:h-[124px] sm:w-[140px] md:h-[136px] md:w-[164px]"
            >
              {/* Lingkaran konsentris ala jangka/busur derajat */}
              <circle
                cx="76"
                cy="66"
                r="52"
                fill="rgba(233, 213, 255, 0.35)"
                stroke="rgba(124, 58, 237, 0.35)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="76"
                cy="66"
                r="38"
                fill="rgba(255, 255, 255, 0.72)"
                stroke="#0F172A"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />

              {/* Garis diameter & sudut trigonometri */}
              <line x1="20" y1="66" x2="132" y2="66" stroke="#0F172A" strokeOpacity="0.25" strokeWidth="1.1" />
              <line x1="76" y1="12" x2="76" y2="120" stroke="#0F172A" strokeOpacity="0.25" strokeWidth="1.1" />

              {/* Segitiga siku-siku trigonometri di dalam lingkaran satuan */}
              <polygon
                points="76,66 108,66 108,42"
                fill="rgba(190, 242, 100, 0.52)"
                stroke="#1A2E05"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Tanda siku-siku */}
              <rect
                x="101"
                y="59"
                width="7"
                height="7"
                fill="none"
                stroke="#1A2E05"
                strokeWidth="1.1"
              />
              {/* Busur sudut theta */}
              <path
                d="M 88 66 A 12 12 0 0 0 85.5 58.6"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="1.8"
              />
              {/* Jari-jari utama menuju titik sudut */}
              <line x1="76" y1="66" x2="108" y2="42" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />

              {/* Kurva gelombang sinus halus melintasi sumbu */}
              <path
                d="M 26 78 C 46 38, 60 38, 76 66 S 106 94, 126 54"
                fill="none"
                stroke="#65A30D"
                strokeWidth="1.8"
                strokeOpacity="0.72"
                strokeLinecap="round"
              />

              {/* Titik pusat & simpul koordinat */}
              <circle cx="76" cy="66" r="3" fill="#0F172A" />
              <circle cx="108" cy="42" r="7.5" fill="#BEF264" fillOpacity="0.5" />
              <circle cx="108" cy="42" r="4" fill="#84CC16" stroke="#1A2E05" strokeWidth="1.6" />

              {/* Simbol matematika mengorbit rapi di luar lingkaran */}
              <text x="16" y="34" className="fill-purple-700/75 font-mono text-[13px] font-bold">
                π
              </text>
              <text x="121" y="29" className="fill-slate-700/80 font-mono text-[13px] font-bold">
                Σ
              </text>
              <text x="14" y="106" className="fill-lime-800/80 font-mono text-[13px] font-bold">
                ∫
              </text>
              <text x="120" y="108" className="fill-purple-700/80 font-mono text-[12px] font-bold">
                θ
              </text>
            </svg>

            <span className="rounded-md border border-slate-300/80 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-800 shadow-xs">
              {formulaLabel}
            </span>
          </div>

          {/* Khusus Dark Mode: badge rumus kanan bawah */}
          <div className="hidden shrink-0 self-end rounded-lg border border-white/15 bg-[#111318]/75 px-3 py-1 font-mono text-[11px] font-bold text-slate-100 shadow-sm backdrop-blur-md dark:block">
            {formulaLabel}
          </div>
        </div>
      </div>
    </section>
  );
}


