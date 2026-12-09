import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, ExternalLink, Eye, FileText } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const RESUME_PDF_URL = './Kamesh%20D_Resume.pdf';
const RESUME_FILENAME = 'Kamesh D_Resume.pdf';

export default function ResumePage() {
  const [downloadState, setDownloadState] = useState('idle');
  const [viewMode, setViewMode] = useState('formatted');

  const handleDownloadResume = () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');

    const link = document.createElement('a');
    link.href = RESUME_PDF_URL;
    link.setAttribute('download', RESUME_FILENAME);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => document.body.removeChild(link), 1000);

    setDownloadState('done');
    setTimeout(() => setDownloadState('idle'), 3000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">Curriculum Vitae</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Resume</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Preview my full curriculum vitae below or download the PDF directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-6 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl space-y-5 shadow-xl">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 font-black text-xl shrink-0">
                KD
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-white text-base sm:text-lg truncate">{RESUME_FILENAME}</h3>
                <p className="text-xs text-slate-400">PDF Resume • Ready to Download</p>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleDownloadResume}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 px-5 rounded-2xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_28px_rgba(0,240,255,0.35)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {downloadState === 'done' ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Downloaded PDF!</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span>Download Resume (PDF)</span>
                </>
              )}
            </motion.button>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-2xl font-semibold text-xs sm:text-sm text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>Open PDF in New Tab</span>
            </a>

            {/* View Toggle */}
            <div className="pt-2 border-t border-white/10 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Preview Mode
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('formatted')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'formatted'
                      ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-300'
                      : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Formatted</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'pdf'
                      ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-300'
                      : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>PDF Embed</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-8 rounded-3xl bg-slate-900/85 border border-cyan-400/25 p-6 sm:p-8 shadow-2xl space-y-5"
        >
          {viewMode === 'pdf' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300">PDF Preview: {RESUME_FILENAME}</span>
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-400 hover:underline font-semibold"
                >
                  Open full screen ↗
                </a>
              </div>
              <iframe
                src={RESUME_PDF_URL}
                title="Kamesh D Resume PDF"
                className="w-full h-[680px] rounded-2xl border border-white/10 bg-slate-950"
              />
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{PROFILE.name}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {PROFILE.location} • {PROFILE.phone}
                  </p>
                </div>
                <div className="text-left sm:text-right text-xs text-slate-300 space-y-0.5">
                  <a href={`mailto:${PROFILE.email}`} className="block text-cyan-400 font-medium hover:underline">
                    {PROFILE.email}
                  </a>
                  <div>GitHub: @kameshd18 • LinkedIn: Kamesh D</div>
                </div>
              </div>

              <div className="space-y-5 text-xs sm:text-[13px]">
                {/* Education */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-cyan-400 mb-2">Education</h4>
                  <div className="space-y-2">
                    {PROFILE.education.map((edu) => (
                      <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                        <div>
                          <div className="font-bold text-white">{edu.institution}</div>
                          <div className="text-slate-300">{edu.degree}</div>
                        </div>
                        <div className="sm:text-right text-xs shrink-0">
                          <div className="font-bold text-emerald-400">{edu.score}</div>
                          <div className="text-slate-400">{edu.period}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internships */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-violet-400 mb-2">
                    Internship Experience
                  </h4>
                  <div className="space-y-2.5">
                    {PROFILE.internships.map((intern) => (
                      <div
                        key={intern.company}
                        className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5"
                      >
                        <div className="flex flex-wrap justify-between gap-2 font-bold text-white">
                          <span>
                            {intern.role} — {intern.company} ({intern.location})
                          </span>
                          <span className="text-cyan-300 text-xs font-medium">{intern.period}</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs">
                          {intern.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-400 mb-2">Projects</h4>
                  <div className="space-y-2.5">
                    {PROJECTS.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-white">{proj.title}</span>
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-mono text-cyan-400 hover:underline"
                          >
                            GitHub ↗
                          </a>
                        </div>
                        <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-xs">
                          {proj.resumeBullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 mb-1.5">
                    Technical Skills
                  </h4>
                  <div className="space-y-1 text-xs text-slate-300">
                    {PROFILE.resumeSummarySkills.map((item) => (
                      <div key={item.label}>
                        <strong className="text-white">{item.label}:</strong> {item.value}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-sky-400 mb-1.5">
                    Certifications
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                    {PROFILE.certifications.map((cert) => (
                      <li key={cert.title}>
                        {cert.title} – {cert.issuer}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
