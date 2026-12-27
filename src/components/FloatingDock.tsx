import React, { useEffect, useRef } from 'react';
import { Award, Bot, Calculator, User, X } from 'lucide-react';
import { PageId } from '../data/portfolioData';

interface FloatingDockProps {
  activePage: PageId;
  onChangePage: (page: PageId) => void;
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profil', label: 'Profil', icon: User },
  { id: 'pengalaman', label: 'Pengalaman', icon: Award },
  { id: 'mathlab', label: 'Math Lab', icon: Calculator },
  { id: 'ai', label: 'AI Assistant', icon: Bot },
];

export function FloatingDock({ activePage, onChangePage, isOpen, onClose }: FloatingDockProps) {
  const pointerStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelectPage = (page: PageId) => {
    onChangePage(page);
    onClose();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (pointerStartXRef.current === null) return;
    if (event.clientX - pointerStartXRef.current >= 48) {
      pointerStartXRef.current = null;
      onClose();
    }
  };

  const handlePointerEnd = () => {
    pointerStartXRef.current = null;
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Latar belakang redup */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px] dark:bg-black/55"
      />

      {/* Drawer slide dari kanan */}
      <aside
        id="side-nav-drawer"
        aria-label="Navigasi utama portofolio"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`absolute inset-y-0 right-0 flex w-72 max-w-[82vw] flex-col border-l border-slate-200/90 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-white/12 dark:bg-[#141720]/95 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-white/10">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Menu Navigasi
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu navigasi"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-[#84CC16] hover:text-slate-950 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#BEF264]/60 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[48px] w-full cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3 text-left text-sm font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84CC16] ${
                      isActive
                        ? 'bg-[#BAE6FD] text-[#0F172A] shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="mt-6 border-t border-slate-200/80 pt-4 text-center font-mono text-[10px] text-slate-400 dark:border-white/10 dark:text-slate-500">
          Geser ke kanan untuk menutup
        </p>
      </aside>
    </div>
  );
}
