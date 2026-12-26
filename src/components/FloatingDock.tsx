import React from 'react';
import { Award, Bot, Calculator, User } from 'lucide-react';
import { PageId } from '../data/portfolioData';

interface FloatingDockProps {
  activePage: PageId;
  onChangePage: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profil', label: 'Profil', icon: User },
  { id: 'pengalaman', label: 'Pengalaman', icon: Award },
  { id: 'mathlab', label: 'Math Lab', icon: Calculator },
  { id: 'ai', label: 'AI Assistant', icon: Bot },
];

export function FloatingDock({ activePage, onChangePage }: FloatingDockProps) {
  return (
    <nav
      aria-label="Navigasi utama portofolio"
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-2 shadow-xl backdrop-blur-xl dark:border-white/12 dark:bg-[#161922]/85 dark:shadow-[0_14px_40px_rgba(0,0,0,0.55)] sm:bottom-6 sm:px-3"
    >
      <ul className="flex items-center gap-1 sm:gap-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onChangePage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84CC16] sm:min-h-[40px] sm:px-4 ${
                  isActive
                    ? 'bg-[#BAE6FD] text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className={isActive ? 'inline' : 'hidden sm:inline'}>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
