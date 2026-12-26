import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { generatePortfolioBackupJson } from '../utils/portfolioHelpers';
import { GlassModal } from './GlassModal';

interface DataManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DataManagerModal({ isOpen, onClose }: DataManagerModalProps) {
  const { data, importPortfolioJson, resetToDefaults } = usePortfolio();
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadBackup = () => {
    const json = generatePortfolioBackupJson(data);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portofolio-${data.profile.shortName.toLowerCase().replace(/\s+/g, '-')}-backup.json`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: 'Backup JSON berhasil diunduh ke perangkat.' });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(generatePortfolioBackupJson(data));
      setCopied(true);
      setFeedback({ type: 'ok', text: 'Data JSON berhasil disalin ke clipboard.' });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback({ type: 'err', text: 'Gagal menyalin otomatis. Gunakan tombol Unduh JSON.' });
    }
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importPortfolioJson(text);
      setFeedback({ type: result.ok ? 'ok' : 'err', text: result.message });
    } catch {
      setFeedback({ type: 'err', text: 'Gagal membaca file backup.' });
    }
    event.target.value = '';
  };

  const handleConfirmReset = async () => {
    await resetToDefaults();
    setConfirmReset(false);
    setFeedback({ type: 'ok', text: 'Semua data dikembalikan ke contoh awal di database.' });
  };

  return (
    <GlassModal
      isOpen={isOpen}
      onClose={() => {
        setConfirmReset(false);
        setFeedback(null);
        onClose();
      }}
      title="Kelola & Backup Data Portofolio"
      subtitle="Hanya akun pemilik yang dapat mengubah & menyinkronkan data ke semua pengunjung"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            Ringkasan Data Saat Ini
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-slate-500 dark:text-slate-400">CV</p>
              <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">{data.cvLinks.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-slate-500 dark:text-slate-400">Pengalaman</p>
              <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">{data.experiences.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-slate-500 dark:text-slate-400">Game</p>
              <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">{data.mathGames.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-slate-500 dark:text-slate-400">Soal Kuis</p>
              <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">{data.quizQuestions.length}</p>
            </div>
          </div>
        </div>

        {/* Tombol Ekspor & Impor */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Cadangan & Pemindahan Perangkat
          </h3>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#BEF264] px-4 py-2 text-xs font-bold text-[#1A2E05] transition-colors hover:bg-[#a9e845]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Unduh JSON</span>
            </button>

            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#BAE6FD] px-4 py-2 text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#93DBFD]"
            >
              {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
              <span>{copied ? 'Tersalin' : 'Salin JSON'}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12]"
            >
              <Upload className="h-4 w-4 shrink-0" />
              <span>Impor JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </div>
        </div>

        {feedback && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
              feedback.type === 'ok'
                ? 'border-[#84CC16]/60 bg-[#BEF264]/25 text-[#1A2E05] dark:text-[#ECFCCB]'
                : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-500/15 dark:text-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Reset Data */}
        <div className="border-t border-slate-200/80 pt-4 dark:border-white/10">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-400/35 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span>Reset Semua ke Data Default</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-3.5 dark:border-rose-400/40 dark:bg-rose-500/15">
              <p className="text-xs font-semibold text-rose-900 dark:text-rose-100">
                Yakin kembalikan semua editan ke data contoh awal?
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/15 dark:bg-white/[0.08] dark:text-white"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="cursor-pointer rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Ya, Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </GlassModal>
  );
}
