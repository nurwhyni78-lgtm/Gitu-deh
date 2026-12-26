import React from 'react';

/**
 * Latar dekoratif elemen matematika (simbol & sketsa geometri/grafik)
 * yang tampil halus di atas grid kertas milimeter pada Dark & Light Mode.
 */
export function MathBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Ambient gradient blobs agar kaca buram terlihat nyata */}
      <div className="absolute -left-24 -top-20 h-96 w-96 rounded-full bg-[#BEF264]/28 blur-3xl dark:bg-[#BEF264]/15 sm:h-[460px] sm:w-[460px]" />
      <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#E9D5FF]/48 blur-3xl dark:bg-[#A855F7]/22 sm:h-[480px] sm:w-[480px]" />
      <div className="absolute bottom-16 left-1/4 h-72 w-72 rounded-full bg-[#E0F2FE]/55 blur-3xl dark:bg-[#38BDF8]/12 sm:h-96 sm:w-96" />
      <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#BEF264]/25 blur-3xl dark:bg-[#BEF264]/12 sm:h-[420px] sm:w-[420px]" />

      {/* Elemen notasi matematika & grafik koordinat tipis di sudut layar */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full text-sky-900/18 dark:text-slate-200/18"
      >
        {/* Parabola tipis kiri atas */}
        <path
          d="M -20 260 Q 120 40 280 280"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <line x1="125" y1="90" x2="125" y2="290" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="125" cy="160" r="4" fill="#BEF264" fillOpacity="0.65" />

        {/* Kurva sinus halus kanan bawah */}
        <path
          d="M 1080 760 C 1150 670, 1210 670, 1270 760 S 1390 850, 1460 760"
          fill="none"
          stroke="#A855F7"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="5 5"
        />

        {/* Segitiga siku-siku geometri kanan tengah */}
        <polygon
          points="1320,420 1410,420 1410,330"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect x="1396" y="406" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1" />

        {/* Lingkaran sudut kiri bawah */}
        <circle cx="96" cy="740" r="56" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 4" />
        <line x1="96" y1="740" x2="138" y2="704" stroke="#84CC16" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="96" cy="740" r="3" fill="currentColor" />

        {/* Simbol & rumus matematika kecil tersebar rapi */}
        <text x="58" y="135" fill="currentColor" className="font-mono text-[16px] font-semibold">
          ∫ f(x) dx
        </text>
        <text x="1280" y="140" fill="currentColor" className="font-mono text-[18px] font-semibold">
          ∑ n²
        </text>
        <text x="1250" y="290" fill="currentColor" className="font-mono text-[13px]">
          Δ = b² − 4ac
        </text>
        <text x="48" y="460" fill="currentColor" className="font-mono text-[22px] font-semibold">
          π
        </text>
        <text x="72" y="655" fill="currentColor" className="font-mono text-[13px]">
          θ = 45°
        </text>
        <text x="1180" y="835" fill="currentColor" className="font-mono text-[14px]">
          lim x→∞
        </text>
        <text x="1365" y="545" fill="currentColor" className="font-mono text-[18px]">
          √x
        </text>
        <text x="36" y="852" fill="currentColor" className="font-mono text-[13px]">
          a² + b² = c²
        </text>
      </svg>
    </div>
  );
}
