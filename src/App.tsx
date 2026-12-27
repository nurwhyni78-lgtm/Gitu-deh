import React, { useEffect, useState } from 'react';
import {
  Check,
  Database,
  Lock,
  LogOut,
  Menu,
  Moon,
  Pencil,
  Sun,
  X,
} from 'lucide-react';
import { PageId } from './data/portfolioData';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { FloatingDock } from './components/FloatingDock';
import { MathBackdrop } from './components/MathBackdrop';
import { DataManagerModal } from './components/DataManagerModal';
import { ProfilePage } from './pages/ProfilePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { MathLabPage } from './pages/MathLabPage';
import { AssistantPage } from './pages/AssistantPage';

const QUIZ_STORAGE_KEY = 'math_portfolio_quiz_stats_v1';
const THEME_STORAGE_KEY = 'math_portfolio_theme_v1';

interface QuizStats {
  score: number;
  streak: number;
}

type ThemeMode = 'dark' | 'light';

function loadInitialStats(): QuizStats {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return { score: 0, streak: 0 };
    const parsed = JSON.parse(raw) as Partial<QuizStats>;
    return {
      score: typeof parsed.score === 'number' && parsed.score >= 0 ? parsed.score : 0,
      streak: typeof parsed.streak === 'number' && parsed.streak >= 0 ? parsed.streak : 0,
    };
  } catch {
    return { score: 0, streak: 0 };
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Abaikan
  }
  return 'dark';
}

function PortfolioShell() {
  const {
    data,
    isOwner,
    authReady,
    authNotice,
    clearAuthNotice,
    signInAsOwner,
    signOutOwner,
    syncStatus,
    syncError,
    needsCloudSync,
    syncCurrentToCloud,
    editMode,
    toggleEditMode,
  } = usePortfolio();
  const [activePage, setActivePage] = useState<PageId>('profil');
  const [quizStats, setQuizStats] = useState<QuizStats>(loadInitialStats);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [dataModalOpen, setDataModalOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizStats));
    } catch {
      // Abaikan
    }
  }, [quizStats]);

  const handleChangePage = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizScoreChange = (score: number, streak: number) => {
    setQuizStats({ score, streak });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="math-grid-bg relative min-h-screen overflow-x-clip text-[#0F172A] dark:text-[#F1F5F9]">
      <MathBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        {/* Bilah Atas Ringkas: Nama, Kontrol Pemilik (khusus owner), dan Toggle Light/Dark */}
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleChangePage('profil')}
            className="cursor-pointer whitespace-nowrap text-left text-base font-extrabold tracking-tight text-slate-900 transition-opacity hover:opacity-80 dark:text-white sm:text-lg"
          >
            {data.profile.name}
          </button>

          <div className="flex items-center gap-2">
            {isOwner ? (
              <>
                <button
                  type="button"
                  onClick={toggleEditMode}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                    editMode
                      ? 'border-[#84CC16] bg-[#BEF264] text-[#1A2E05] shadow-sm'
                      : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#84CC16] hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:bg-white/[0.12]'
                  }`}
                >
                  {editMode ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>Selesai Edit</span>
                    </>
                  ) : (
                    <>
                      <Pencil className="h-3.5 w-3.5 shrink-0" />
                      <span>Mode Edit</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setDataModalOpen(true)}
                  aria-label="Backup dan impor data"
                  title="Backup & Impor Data"
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 backdrop-blur-md transition-colors hover:border-[#84CC16] hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:bg-white/[0.12]"
                >
                  <Database className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">Backup</span>
                </button>

                <button
                  type="button"
                  onClick={() => void signOutOwner()}
                  aria-label="Keluar dari akun pemilik"
                  title="Keluar Pemilik"
                  className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 backdrop-blur-md transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-rose-400/50 dark:hover:text-rose-300"
                >
                  <LogOut className="h-3.5 w-3.5 shrink-0" />
                </button>
              </>
            ) : (
              authReady && (
                <button
                  type="button"
                  onClick={() => void signInAsOwner()}
                  aria-label="Login pemilik untuk mengedit"
                  title="Login Pemilik (Edit)"
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-600 backdrop-blur-md transition-colors hover:border-[#84CC16] hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-[#BEF264]/60 dark:hover:text-white"
                >
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">Pemilik</span>
                </button>
              )
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 backdrop-blur-md transition-colors hover:border-[#84CC16] hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:bg-white/[0.12]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 shrink-0 text-[#BEF264]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 shrink-0 text-purple-700" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-expanded={navOpen}
              aria-controls="side-nav-drawer"
              aria-label="Buka menu navigasi"
              title="Menu Navigasi"
              className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-800 backdrop-blur-md transition-colors hover:border-[#84CC16] hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-[#BEF264]/60 dark:hover:bg-white/[0.12]"
            >
              <Menu className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </header>

        {/* Pemberitahuan Akses / Error Auth */}
        {authNotice && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-amber-300/80 bg-amber-50/90 px-4 py-2.5 text-xs font-semibold text-amber-900 backdrop-blur-md dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-100">
            <span>{authNotice}</span>
            <button
              type="button"
              onClick={clearAuthNotice}
              aria-label="Tutup pemberitahuan"
              className="cursor-pointer rounded-full p-1 hover:bg-amber-200/60 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Banner Sinkronisasi Pembaruan Data ke Firestore (Khusus Pemilik) */}
        {isOwner && needsCloudSync && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-300/80 bg-sky-50/90 px-4 py-2.5 text-xs font-semibold text-sky-950 backdrop-blur-md dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-100">
            <span>
              Data transkrip &amp; 8 sertifikat terbaru sudah tampil (foto profil &amp; kontak kamu tetap dipertahankan). Klik simpan agar tersinkron ke database cloud.
            </span>
            <button
              type="button"
              onClick={() => void syncCurrentToCloud()}
              disabled={syncStatus === 'saving'}
              className="cursor-pointer whitespace-nowrap rounded-full bg-[#BEF264] px-3.5 py-1.5 text-[11px] font-bold text-[#1A2E05] hover:bg-[#a9e845] disabled:opacity-60"
            >
              {syncStatus === 'saving' ? 'Menyimpan...' : 'Simpan ke Cloud'}
            </button>
          </div>
        )}

        {/* Banner Informasi Tipis Saat Mode Edit Aktif (Hanya Pemilik) */}
        {isOwner && editMode && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#84CC16]/70 bg-[#BEF264]/25 px-4 py-2.5 text-xs font-semibold text-[#1A2E05] backdrop-blur-md dark:border-[#BEF264]/40 dark:bg-[#BEF264]/15 dark:text-[#ECFCCB]">
            <span>
              Mode Edit Pemilik aktif —{' '}
              {syncStatus === 'saving'
                ? 'Menyimpan perubahan ke database...'
                : syncStatus === 'saved'
                ? 'Perubahan tersimpan & langsung tampil untuk semua pengunjung.'
                : syncStatus === 'error'
                ? syncError || 'Gagal menyimpan ke database.'
                : 'Semua perubahan otomatis disimpan khusus akunmu dan langsung tampil publik.'}
            </span>
            <button
              type="button"
              onClick={() => setDataModalOpen(true)}
              className="cursor-pointer whitespace-nowrap rounded-full bg-[#1A2E05] px-3 py-1 text-[11px] font-bold text-[#BEF264] dark:bg-[#BEF264] dark:text-[#1A2E05]"
            >
              Backup / Ekspor JSON
            </button>
          </div>
        )}

        <main>
          {activePage === 'profil' && (
            <ProfilePage
              onNavigate={handleChangePage}
              score={quizStats.score}
              streak={quizStats.streak}
            />
          )}
          {activePage === 'pengalaman' && (
            <ExperiencePage score={quizStats.score} streak={quizStats.streak} />
          )}
          {activePage === 'mathlab' && (
            <MathLabPage
              score={quizStats.score}
              streak={quizStats.streak}
              onScoreChange={handleQuizScoreChange}
            />
          )}
          {activePage === 'ai' && (
            <AssistantPage score={quizStats.score} streak={quizStats.streak} />
          )}
        </main>

        <footer className="mt-10 text-center font-mono text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {data.profile.name} · {data.profile.program}
          </p>
        </footer>
      </div>

      <FloatingDock
        activePage={activePage}
        onChangePage={handleChangePage}
        isOpen={navOpen}
        onClose={() => setNavOpen(false)}
      />
      {isOwner && (
        <DataManagerModal isOpen={dataModalOpen} onClose={() => setDataModalOpen(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
