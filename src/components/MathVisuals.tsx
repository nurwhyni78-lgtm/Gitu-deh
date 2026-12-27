import React, { useState } from 'react';
import { GameCoverStyle } from '../data/portfolioData';

/**
 * Ilustrasi grafik Kartesius f(x) = 4x + 3 (opsional)
 */
export function CartesianHeroVisual() {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141720]/80 p-4 lg:h-full lg:min-h-[210px]">
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        role="img"
        aria-label="Ilustrasi grafik fungsi linear f(x) = 4x + 3"
      >
        <defs>
          <pattern id="miniGridDark" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
          </pattern>
          <radialGradient id="limeGlowDark" cx="72%" cy="32%" r="45%">
            <stop offset="0%" stopColor="#BEF264" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#BEF264" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="320" height="200" fill="url(#miniGridDark)" />
        <rect width="320" height="200" fill="url(#limeGlowDark)" />
        <line x1="20" y1="150" x2="300" y2="150" stroke="rgba(226,232,240,0.4)" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="90" y1="18" x2="90" y2="182" stroke="rgba(226,232,240,0.4)" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="48" y1="178" x2="280" y2="24" stroke="#A855F7" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="204" cy="74" r="9" fill="#BEF264" fillOpacity="0.32" />
        <circle cx="204" cy="74" r="5" fill="#BEF264" stroke="#111318" strokeWidth="2" />
      </svg>
      <div className="pointer-events-none absolute bottom-3 right-3 rounded-lg border border-white/15 bg-[#111318]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200">
        f(x) = 4x + 3
      </div>
    </div>
  );
}

/**
 * Foto profil dengan bingkai offset hijau limau & fallback avatar geometris persis seperti prototipe
 */
export function ProfileAvatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
      <div
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-3xl border border-[#84CC16] bg-[#BEF264]"
        aria-hidden="true"
      />
      <div className="relative h-full w-full overflow-hidden rounded-3xl border-2 border-[#111318] bg-[#78717B]">
        {!failed ? (
          <img
            src={src}
            alt={`Foto profil ${name}`}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            role="img"
            aria-label={`Avatar ilustratif ${name}`}
          >
            <rect width="120" height="120" fill="#6F6878" />
            <circle cx="60" cy="43" r="18" fill="#BEF264" stroke="#1A1D24" strokeWidth="3" />
            <path
              d="M28 96c6-20 19-28 32-28s26 8 32 28z"
              fill="#D8B4FE"
              stroke="#1A1D24"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

/**
 * Sampul 16:9 kustom untuk kartu Math Game Lab (diagram putih kontras tinggi di dalam kartu gelap persis Screenshot 3!)
 */
export function GameCoverVisual({
  coverImage,
  coverStyle,
  title,
}: {
  coverImage?: string;
  coverStyle: GameCoverStyle;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (coverImage && !failed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-white">
        <img
          src={coverImage}
          alt={`Sampul ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-white">
      {coverStyle === 'geometry' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-label={`Ilustrasi ${title}`}>
          <rect width="320" height="180" fill="#F8FAFC" />
          <circle cx="290" cy="20" r="76" fill="#BEF264" fillOpacity="0.45" />
          <circle cx="30" cy="170" r="70" fill="#E9D5FF" fillOpacity="0.55" />
          <rect x="24" y="20" width="272" height="140" rx="14" fill="white" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="160" y1="34" x2="160" y2="146" stroke="#7E22CE" strokeWidth="2" strokeDasharray="5 4" />
          <polygon points="74,128 144,128 144,58" fill="#BEF264" stroke="#1A2E05" strokeWidth="2" />
          <polygon points="246,128 176,128 176,58" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="74" cy="128" r="4.5" fill="#0F172A" />
          <circle cx="246" cy="128" r="4.5" fill="#84CC16" stroke="#1A2E05" strokeWidth="1.5" />
          <rect x="36" y="32" width="66" height="20" rx="10" fill="#0F172A" />
          <text x="69" y="45" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
            PLAY LAB
          </text>
        </svg>
      )}

      {coverStyle === 'calculus' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-label={`Ilustrasi ${title}`}>
          <rect width="320" height="180" fill="#F8FAFC" />
          <circle cx="280" cy="18" r="78" fill="#BEF264" fillOpacity="0.45" />
          <circle cx="38" cy="164" r="68" fill="#E0F2FE" fillOpacity="0.7" />
          <rect x="24" y="20" width="272" height="140" rx="14" fill="white" stroke="#0F172A" strokeWidth="1.6" />
          <path d="M52 132 Q 160 112 260 52" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="92" y1="138" x2="256" y2="56" stroke="#7E22CE" strokeWidth="2.4" strokeDasharray="6 4" />
          <polygon points="262,48 250,48 259,60" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="1.8" />
          <circle cx="174" cy="96" r="8" fill="#BEF264" stroke="#1A2E05" strokeWidth="2.2" />
          <rect x="36" y="32" width="76" height="20" rx="10" fill="#BEF264" stroke="#84CC16" strokeWidth="1.2" />
          <text x="74" y="45" textAnchor="middle" className="fill-[#1A2E05] font-mono text-[9px] font-bold">
            f&apos;(x) RACE
          </text>
        </svg>
      )}

      {coverStyle === 'combinatorics' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-label={`Ilustrasi ${title}`}>
          <rect width="320" height="180" fill="#F8FAFC" />
          <circle cx="288" cy="24" r="72" fill="#E9D5FF" fillOpacity="0.55" />
          <circle cx="42" cy="164" r="68" fill="#BEF264" fillOpacity="0.4" />
          <rect x="24" y="20" width="272" height="140" rx="14" fill="white" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="74" y1="90" x2="152" y2="56" stroke="#0F172A" strokeWidth="2" />
          <line x1="74" y1="90" x2="152" y2="124" stroke="#0F172A" strokeWidth="2" />
          <line x1="152" y1="56" x2="242" y2="48" stroke="#7E22CE" strokeWidth="2" />
          <line x1="152" y1="56" x2="242" y2="82" stroke="#7E22CE" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="152" y1="124" x2="242" y2="106" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="152" y1="124" x2="242" y2="136" stroke="#84CC16" strokeWidth="2" />
          <circle cx="74" cy="90" r="10" fill="#BEF264" stroke="#1A2E05" strokeWidth="2" />
          <circle cx="152" cy="56" r="8" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="1.8" />
          <circle cx="152" cy="124" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="242" cy="48" r="7" fill="#BEF264" stroke="#1A2E05" strokeWidth="1.6" />
          <circle cx="242" cy="82" r="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
          <circle cx="242" cy="106" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="242" cy="136" r="7" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="1.6" />
          <rect x="36" y="32" width="76" height="20" rx="10" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.2" />
          <text x="74" y="45" textAnchor="middle" className="fill-[#0C4A6E] font-mono text-[9px] font-bold">
            TREE LAB
          </text>
        </svg>
      )}

      {coverStyle === 'quadratic' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-label={`Ilustrasi ${title}`}>
          <rect width="320" height="180" fill="#F8FAFC" />
          <circle cx="48" cy="24" r="76" fill="#E0F2FE" fillOpacity="0.7" />
          <circle cx="276" cy="160" r="74" fill="#BEF264" fillOpacity="0.4" />
          <rect x="24" y="20" width="272" height="140" rx="14" fill="white" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="48" y1="126" x2="272" y2="126" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="160" y1="36" x2="160" y2="144" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M72 138 Q 160 -2 248 138" fill="none" stroke="#7E22CE" strokeWidth="2.8" />
          <circle cx="160" cy="68" r="8" fill="#BEF264" stroke="#1A2E05" strokeWidth="2.2" />
          <circle cx="80" cy="126" r="5" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="1.8" />
          <circle cx="240" cy="126" r="5" fill="#E9D5FF" stroke="#4C1D95" strokeWidth="1.8" />
          <rect x="36" y="32" width="76" height="20" rx="10" fill="#E9D5FF" stroke="#D8B4FE" strokeWidth="1.2" />
          <text x="74" y="45" textAnchor="middle" className="fill-[#4C1D95] font-mono text-[9px] font-bold">
            y = ax²+bx+c
          </text>
        </svg>
      )}
    </div>
  );
}

/**
 * Tampilan foto dokumentasi di dalam Pop-up Modal (fallback gelap elegan bila foto belum ada)
 */
export function DocumentationMedia({
  src,
  title,
  category,
  year,
  code,
}: {
  src: string;
  title: string;
  category: string;
  year: string;
  code: string;
}) {
  const [failed, setFailed] = useState(false);

  const isLocalImage = /\.(jpe?g|png|webp|gif|svg)(\?.*)?$/i.test(src);
  const isPdf =
    Boolean(src) &&
    (/\.pdf(\?.*)?$/i.test(src) ||
      (src.startsWith('/assets/aistudio/') && !isLocalImage));

  if (isPdf) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/12 dark:bg-[#141720]">
        <iframe
          src={`${src}#toolbar=0&navpanes=0&view=FitH`}
          title={`Pratinjau dokumen ${title}`}
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  if (src && !failed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-white/12 dark:bg-[#141720]">
        <img
          src={src}
          alt={`Dokumentasi ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#F8FAFC] via-[#E9D5FF]/35 to-[#BEF264]/30 p-6 dark:border-white/12 dark:from-[#141720] dark:via-[#2A1D3D]/60 dark:to-[#222B16]/70">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-[#BEF264] px-3 py-1 font-mono text-[11px] font-semibold text-[#1A2E05]">
          {category}
        </span>
        <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
          {code} · {year}
        </span>
      </div>

      <div className="my-auto py-4">
        <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl text-balance">
          {title}
        </p>
        <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
          Pratinjau ilustrasi · Simpan foto asli di public{src}
        </p>
      </div>

      <div className="h-1 w-24 rounded-full bg-[#0F172A] dark:bg-[#BEF264]" aria-hidden="true" />
    </div>
  );
}
