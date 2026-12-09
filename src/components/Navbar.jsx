import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PAGES } from '../data/portfolioData';

export default function Navbar({ activeIndex, mobileMenuOpen, setMobileMenuOpen, onNavigate }) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto rounded-2xl bg-slate-950/75 border border-white/10 backdrop-blur-xl px-4 py-2.5 flex items-center justify-between shadow-2xl"
      >
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-emerald-400 flex items-center justify-center font-black text-slate-950 text-sm">
            KD
          </div>
          <div>
            <div className="text-sm font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
              Kamesh D
            </div>
            <div className="text-[10px] font-mono text-slate-400 hidden sm:block">AI • ML • DATA • FULL-STACK</div>
          </div>
        </button>

        {/* Desktop Section Switcher Pills */}
        <div className="hidden md:flex items-center gap-1.5">
          {PAGES.map((page, idx) => {
            const Icon = page.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(idx)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/25 to-violet-500/25 border border-cyan-400/40"
                  />
                )}
                <Icon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-cyan-400' : ''}`} />
                <span className="relative z-10">{page.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Collapsible Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-slate-950/95 border border-white/15 backdrop-blur-2xl p-3 shadow-2xl grid grid-cols-2 gap-2"
          >
            {PAGES.map((page, idx) => {
              const Icon = page.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={page.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(idx)}
                  className={`p-3 rounded-xl text-left flex items-center gap-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/25 border border-cyan-400/40 text-white'
                      : 'bg-white/[0.03] text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{page.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
