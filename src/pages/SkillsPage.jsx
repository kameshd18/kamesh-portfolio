import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
          Core Competencies
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Technical &amp; Domain Skills</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Proficiency across Artificial Intelligence, Full-Stack Engineering, Cloud Automation, and Financial Analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center border border-white/15"
                  style={{ backgroundColor: `${cat.color}18`, color: cat.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{cat.title}</h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, sIdx) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-200">{skill.name}</span>
                      <span style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.85, delay: 0.15 + sIdx * 0.08, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
