import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';

export default function CodingProfilesPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Developer Presence</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Coding &amp; Professional Profiles</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Direct links to my open-source repositories, coding platforms, and professional network.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {CODING_PROFILES.map((item, idx) => (
          <motion.a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -5 }}
            className="group rounded-3xl bg-slate-900/75 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl p-6 flex flex-col justify-between transition-all shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base tracking-wider border border-white/15"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  {item.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{item.platform}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </h3>
              <p className="text-xs font-mono mt-0.5" style={{ color: item.color }}>
                {item.handle}
              </p>

              <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">{item.description}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-xs font-semibold text-slate-200">
              {item.stat}
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
