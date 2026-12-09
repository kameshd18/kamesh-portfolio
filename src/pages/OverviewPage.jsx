import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Award,
  MapPin,
  Mail,
  Phone,
  FolderGit2,
  FileText,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SubtleHero3D = lazy(() => import('../components/SubtleHero3D'));

export default function OverviewPage({ onNavigate }) {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24 space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open to AI / ML, Data Analytics &amp; Full-Stack Opportunities</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {PROFILE.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-cyan-300 mt-1.5">
                {PROFILE.role}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Direct Contact Strip */}
            <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <Phone className="w-3.5 h-3.5 text-violet-400" />
                {PROFILE.phone}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(1)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_24px_rgba(0,240,255,0.3)] flex items-center gap-2 cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Explore GitHub Projects</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(3)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-white/5 hover:bg-white/10 border border-white/15 flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View &amp; Download Resume</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(5)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Hire / Contact Me</span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <Suspense fallback={<div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-cyan-500/5 animate-pulse" />}>
              <SubtleHero3D />
            </Suspense>
            <div className="grid grid-cols-3 gap-2 w-full text-center mt-2">
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-cyan-400">8.07</div>
                <div className="text-[10px] text-slate-400">B.Tech CGPA</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-emerald-400">2</div>
                <div className="text-[10px] text-slate-400">Internships</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-violet-400">7+</div>
                <div className="text-[10px] text-slate-400">Certifications</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Education & Internships */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <span>Education</span>
          </h2>
          <div className="space-y-3">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className={`p-4 rounded-2xl border ${
                  edu.highlight
                    ? 'bg-cyan-500/[0.06] border-cyan-400/30'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-white">{edu.degree}</h3>
                  <span className="text-xs font-bold text-emerald-400">{edu.score}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{edu.institution}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-violet-400" />
            <span>Internship Experience</span>
          </h2>
          <div className="space-y-3">
            {PROFILE.internships.map((intern) => (
              <div
                key={intern.company}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white">{intern.role}</h3>
                    <p className="text-xs text-cyan-300 font-medium">
                      {intern.company} • {intern.location}
                    </p>
                  </div>
                  <span className="text-[11px] text-slate-400">{intern.period}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                  {intern.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Certifications</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title}
                className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-1.5"
              >
                <div className="text-xs font-bold text-white leading-snug">{cert.title}</div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">{cert.issuer}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                    {cert.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Key Achievements</span>
          </h2>
          <div className="space-y-3">
            {PROFILE.achievements.map((ach) => (
              <div
                key={ach.title}
                className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="text-xs sm:text-sm font-bold text-amber-300">{ach.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
