import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
          Featured Engineering Work
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Projects</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Click any project card to explore its source code and documentation on GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <motion.a
            key={project.id}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className={`group rounded-3xl bg-slate-900/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl p-6 flex flex-col justify-between transition-all shadow-xl ${
              project.wide ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold border truncate"
                  style={{
                    backgroundColor: `${project.accent}18`,
                    borderColor: `${project.accent}45`,
                    color: project.accent,
                  }}
                >
                  {project.repoPath}
                </span>
                <span className="p-1.5 rounded-lg bg-white/5 text-slate-300 group-hover:text-cyan-400 transition-colors shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium mt-1" style={{ color: project.accent }}>
                  {project.tagline}
                </p>
              </div>

              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
                {project.description.split('\n\n').map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-semibold"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 text-[11px] border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
                <span>Open Repository on GitHub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
