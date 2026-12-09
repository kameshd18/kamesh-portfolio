import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PAGES } from '../data/portfolioData';

export default function BottomDock({ activeIndex, onNavigate }) {
  return (
    <footer className="fixed bottom-3 inset-x-0 z-30 px-3 pointer-events-none">
      <nav
        aria-label="Section Switcher"
        className="max-w-fit mx-auto pointer-events-auto rounded-full bg-slate-950/85 border border-white/15 backdrop-blur-xl px-2.5 py-1.5 flex items-center gap-1 shadow-2xl"
      >
        <button
          type="button"
          onClick={() => onNavigate(activeIndex - 1)}
          aria-label="Previous Page"
          className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1 px-1">
          {PAGES.map((page, idx) => {
            const Icon = page.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className={isActive ? 'inline' : 'hidden sm:inline'}>{page.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate(activeIndex + 1)}
          aria-label="Next Page"
          className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>
    </footer>
  );
}
