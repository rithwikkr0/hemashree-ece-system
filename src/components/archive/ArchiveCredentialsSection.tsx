import React, { useRef, useState } from 'react';
import { CERTIFICATIONS_DATA } from '../../data/certifications';
import { EDUCATION_RECORDS } from '../../data/education';
import { Certification } from '../../types';
import { ASSET_PATHS } from '../../config/assets';
import { useSystem } from '../../context/SystemContext';
import {
  Award,
  GraduationCap,
  FileText,
  Download,
  Eye,
  X,
  ExternalLink
} from 'lucide-react';
import clsx from 'clsx';

const CATEGORIES = [
  'ALL',
  'EMBEDDED',
  'ELECTRONICS',
  'DSP',
  'AI',
  'TOOLS',
] as const;

export const ArchiveCredentialsSection: React.FC = () => {
  const { triggerAudio } = useSystem();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const certTrigger = useRef<HTMLElement | null>(null);

  // Filter certifications cleanly
  const filteredCerts = activeCategory === 'ALL'
    ? CERTIFICATIONS_DATA
    : CERTIFICATIONS_DATA.filter((c) => {
        const cat = c.category.toUpperCase();
        if (activeCategory === 'AI') return cat.includes('AI') || cat.includes('DATA');
        if (activeCategory === 'TOOLS') return cat.includes('TOOL') || cat.includes('DESIGN');
        return cat.includes(activeCategory);
      });

  const handleOpenCert = (cert: Certification, trigger: HTMLElement) => {
    certTrigger.current = trigger;
    triggerAudio('click');
    setSelectedCert(cert);
  };

  const handleCloseCert = () => {
    setSelectedCert(null);
    requestAnimationFrame(() => certTrigger.current?.focus());
  };

  return (
    <section id="archive" className="scroll-mt-24 space-y-16">

      {/* Header */}
      <div className="space-y-2">
        <span className="font-mono text-xs text-ece-cyan tracking-widest uppercase">
          ACADEMIC & INDUSTRY DOSSIER
        </span>
        <h2 className="font-tech text-3xl sm:text-4xl font-extrabold uppercase text-white">
          ARCHIVE // CREDENTIALS
        </h2>
        <p className="font-sans text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          Verified academic curriculum vitae, formal coursework registry, and audited technical certifications.
        </p>
      </div>

      {/* 1. Large Clean MASTER RESUME Card */}
      <div className="p-8 sm:p-10 bg-black/50 border border-white/15 rounded-3xl backdrop-blur-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-ece-cyan tracking-widest uppercase block">
              OFFICIAL MASTER RESUME • PDF
            </span>
            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] rounded-full">
              ATS-OPTIMIZED
            </span>
          </div>
          <h3 className="font-tech text-2xl sm:text-3xl font-extrabold text-white uppercase">
            HEMASHREE B M — MASTER CURRICULUM VITAE
          </h3>
          <p className="font-sans text-sm text-slate-300 leading-relaxed">
            Standardized technical master resume detailing verified B.Tech ECE coursework, hardware projects, hackathons, and certified competencies. Fully parsed for modern applicant tracking systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
          <a
            href={ASSET_PATHS.resume.masterAtsPath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-white text-black font-sans font-semibold text-xs tracking-wider uppercase rounded-full hover:bg-slate-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            <span>VIEW ATS RESUME</span>
          </a>

          <a
            href={ASSET_PATHS.resume.masterProfilePath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-black/60 hover:bg-white/10 text-white font-sans font-medium text-xs tracking-wider uppercase rounded-full border border-white/20 hover:border-white/40 transition-all flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-ece-cyan" />
            <span>VIEW PROFILE CV</span>
          </a>

          <a
            href={ASSET_PATHS.resume.masterAtsPath}
            download="Hemashree_BM_Master_ATS_Resume.pdf"
            className="px-4 py-3 bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white font-mono text-xs tracking-wider uppercase rounded-full border border-white/10 hover:border-white/20 transition-all flex items-center gap-1.5"
            title="Download Master ATS Resume"
          >
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD</span>
          </a>
        </div>
      </div>

      {/* 2. Education Chronology (3 Clean Large Cards) */}
      <div className="space-y-6">
        <div>
          <span className="font-mono text-xs text-ece-cyan tracking-widest uppercase block mb-1">
            ACADEMIC BACKGROUND
          </span>
          <h3 className="font-tech text-2xl sm:text-3xl font-extrabold text-white uppercase">
            EDUCATION
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_RECORDS.map((edu) => (
            <div
              key={edu.degree}
              className="p-6 sm:p-7 bg-black/40 border border-white/10 rounded-2xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{edu.duration}</span>
                  <span className="text-ece-cyan font-bold">{edu.score.type} {edu.score.value}</span>
                </div>

                <h4 className="font-tech text-lg font-bold text-white uppercase pt-1">
                  {edu.degree}
                </h4>

                <p className="font-sans text-sm text-slate-300">
                  {edu.institution}
                </p>
              </div>

              {edu.highlights && edu.highlights.length > 0 && (
                <p className="font-sans text-xs text-slate-400 border-t border-white/5 pt-3">
                  {edu.highlights[0]}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Certifications with Clean Large Filter Controls */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-ece-cyan tracking-widest uppercase block mb-1">
              VERIFIED CREDENTIALS
            </span>
            <h3 className="font-tech text-2xl sm:text-3xl font-extrabold text-white uppercase">
              CERTIFICATIONS
            </h3>
          </div>

          {/* Clean Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/50 border border-white/10 rounded-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  triggerAudio('click');
                  setActiveCategory(cat);
                }}
                className={clsx(
                  'px-3.5 py-1 rounded-full font-mono text-xs transition-all',
                  activeCategory === cat
                    ? 'bg-white text-black font-bold'
                    : 'text-slate-400 hover:text-white'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              role="button"
              tabIndex={0}
              onClick={(event) => handleOpenCert(cert, event.currentTarget)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleOpenCert(cert, event.currentTarget);
                }
              }}
              className="p-5 bg-black/40 hover:bg-black/70 border border-white/10 hover:border-white/30 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 group"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-ece-cyan">{cert.category}</span>
                  <span>{cert.issueDate || 'VERIFIED'}</span>
                </div>

                <h4 className="font-tech text-base font-bold text-white uppercase group-hover:text-white transition-colors">
                  {cert.title}
                </h4>

                <p className="font-sans text-xs text-slate-400">
                  {cert.issuer}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-white/5">
                <span className="text-slate-500">CODE: {cert.code}</span>
                <span className="text-ece-cyan group-hover:text-cyan-300">VIEW →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certification Detail Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div role="dialog" aria-modal="true" aria-label={selectedCert.title}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation();
                handleCloseCert();
              } else if (event.key === 'Tab') {
                const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
                const first = controls[0];
                const last = controls[controls.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault();
                  last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault();
                  first.focus();
                }
              }
            }}
            className="relative w-full max-w-lg bg-ece-obsidian border border-white/20 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <button
              autoFocus
              onClick={handleCloseCert}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors p-1"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="font-mono text-xs text-ece-cyan uppercase">
                {selectedCert.category} {selectedCert.issueDate ? `• ${selectedCert.issueDate}` : ''}
              </span>
              <h3 className="font-tech text-2xl font-bold text-white uppercase">
                {selectedCert.title}
              </h3>
              <p className="font-mono text-xs text-slate-400">
                Issuer: {selectedCert.issuer}
              </p>
            </div>

            <div className="border-t border-b border-white/10 py-4 space-y-2">
              <span className="font-mono text-xs text-slate-400 uppercase">Competencies:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skillsLearned.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[11px] text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1 text-xs font-mono text-slate-400">
              <div>Credential Code: <span className="text-white font-mono">{selectedCert.code}</span></div>
              <div>Audit Status: <span className="text-emerald-400 font-semibold">{selectedCert.verificationStatus}</span></div>
            </div>

            {selectedCert.credentialUrl && (
              <a
                href={selectedCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-white text-black font-sans font-semibold text-xs tracking-wider uppercase rounded-full hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <span>VERIFY ISSUER RECORD</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      )}

    </section>
  );
};

export default ArchiveCredentialsSection;
