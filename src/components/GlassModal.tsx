import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function GlassModal({ isOpen, onClose, title, subtitle, children }: GlassModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glass-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup jendela pop-up"
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm transition-opacity dark:bg-black/70"
      />

      {/* Konten Modal Kaca */}
      <div className="modal-enter relative z-10 flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/95 bg-white/95 text-[#0F172A] shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#191C24]/98 dark:text-[#F1F5F9] dark:shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200/80 px-5 py-4 sm:px-6 sm:py-5 dark:border-white/10">
          <div className="min-w-0">
            <h2
              id="glass-modal-title"
              className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl text-balance"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#BEF264] dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/[0.12] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">{children}</div>
      </div>
    </div>,
    document.body
  );
}

