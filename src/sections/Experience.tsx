import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Download, Eye, FileText, X } from 'lucide-react';
import { experienceData, type ExperienceEntry } from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';
import { scrollToTarget } from '../animations/scrollAnimations';
import { modalBackdropVariants, modalPanelVariants } from '../animations/motionVariants';

export function Experience() {
  const [selectedEntry, setSelectedEntry] = useState<ExperienceEntry | null>(null);

  useEffect(() => {
    if (!selectedEntry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEntry(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedEntry]);

  return (
    <section
      id="experience"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Experience & Leadership"
          title="LEARNING BEYOND THE CLASSROOM."
          subtitle="Applied financial responsibility in live business operations and university-level national event leadership."
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-white/10 sm:left-3.5"
          />
          <div
            aria-hidden="true"
            data-gsap="timeline-beam"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#FF1744] via-[#007FFF] to-[#007FFF]/30 sm:left-3.5"
          />

          <div className="space-y-6">
            {experienceData.map((entry) => (
              <article
                key={entry.id}
                data-gsap="reveal"
                className="card-surface relative rounded-2xl p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-[#007FFF] bg-[#FF1744] sm:-left-[34px]"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF1744]/40 bg-[#FF1744]/12 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#FF6B85] uppercase">
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {entry.type}
                      </span>
                      <span className="text-xs text-[#A0A6B2]">{entry.period}</span>
                      {entry.certificateNumber && (
                        <span className="rounded-md border border-white/10 bg-[#08090C] px-2.5 py-0.5 text-[11px] font-medium text-[#A0A6B2]">
                          Cert No: {entry.certificateNumber}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-heading text-xl font-bold text-white">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 font-manrope text-sm font-medium text-[#007FFF]">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {entry.linkedProjectId && (
                      <button
                        type="button"
                        onClick={() => scrollToTarget('#projects')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#007FFF]/40 bg-[#007FFF]/12 px-3.5 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#007FFF]"
                      >
                        <span>View Full Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {entry.certificatePdfUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => setSelectedEntry(entry)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#007FFF]/40 bg-[#007FFF]/12 px-3.5 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#007FFF]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate PDF</span>
                        </button>
                        <a
                          href={entry.certificatePdfUrl}
                          download="Rabia-Rattan-Event-Coordinator-Table-Tennis-2026.pdf"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#171A21] px-3.5 py-2 font-heading text-xs font-semibold text-white transition-colors hover:border-[#007FFF]/50"
                          aria-label={`Download ${entry.certificateTitle ?? entry.role} PDF`}
                        >
                          <Download className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                          <span>PDF</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A0A6B2]">{entry.summary}</p>

                <ul className="mt-4 space-y-2">
                  {entry.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A0A6B2] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007FFF]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership Certificate PDF Preview Modal */}
      <AnimatePresence>
        {selectedEntry && selectedEntry.certificatePdfUrl && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedEntry(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="leadership-cert-modal-title"
          >
            <motion.div
              variants={modalPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#11141B] p-5 shadow-2xl sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#007FFF]/40 bg-[#007FFF]/12 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#66B2FF] uppercase">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      Verified Certificate
                    </span>
                    <span className="text-xs text-[#A0A6B2]">{selectedEntry.period}</span>
                    {selectedEntry.certificateNumber && (
                      <span className="text-xs text-[#A0A6B2]">
                        · No. {selectedEntry.certificateNumber}
                      </span>
                    )}
                  </div>
                  <h3
                    id="leadership-cert-modal-title"
                    className="mt-2 font-heading text-lg font-bold text-white sm:text-xl"
                  >
                    {selectedEntry.certificateTitle ?? selectedEntry.role}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#007FFF]">
                    {selectedEntry.organization}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedEntry.certificatePdfUrl}
                    download="Rabia-Rattan-Event-Coordinator-Table-Tennis-2026.pdf"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#007FFF] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#006be0]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>DOWNLOAD PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedEntry(null)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#171A21] text-white hover:border-[#007FFF]"
                    aria-label="Close certificate preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-white">
                <iframe
                  src={selectedEntry.certificatePdfUrl}
                  title={selectedEntry.certificateTitle ?? selectedEntry.role}
                  className="h-[68vh] w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
