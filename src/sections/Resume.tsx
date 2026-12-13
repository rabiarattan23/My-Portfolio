import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Eye, FileText, Mail, X } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';
import { scrollToTarget } from '../animations/scrollAnimations';
import { modalBackdropVariants, modalPanelVariants } from '../animations/motionVariants';

export function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [previewOpen]);

  return (
    <section
      id="resume"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="10"
          eyebrow="Curriculum Vitae"
          title="MY PROFESSIONAL PROFILE."
          subtitle="Review or download my verified academic and professional resume directly."
        />

        <div
          data-gsap="reveal"
          className="card-surface relative overflow-hidden rounded-2xl p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#007FFF]/12 blur-[100px]"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            {/* Left Info */}
            <div className="space-y-6 lg:col-span-7">
              <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {personalData.fullName} — Curriculum Vitae
              </h3>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {personalData.resume.isAvailable ? (
                  <>
                    <a
                      href={personalData.resume.filePath}
                      download={personalData.resume.fileName}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#007FFF] px-5 py-3.5 font-heading text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#006be0] hover:shadow-[0_0_26px_-4px_rgba(0,127,255,0.7)]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>DOWNLOAD RESUME</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreviewOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171A21] px-5 py-3.5 font-heading text-xs font-semibold tracking-wider text-white transition-colors hover:border-[#007FFF]/60"
                    >
                      <Eye className="h-4 w-4 text-[#007FFF]" aria-hidden="true" />
                      <span>PREVIEW RESUME</span>
                    </button>
                  </>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/20 bg-[#08090C]/70 px-4 py-3 text-xs text-[#A0A6B2]">
                    Resume PDF placeholder: Upload your PDF to{' '}
                    <code className="text-white">public/documents/</code> and update{' '}
                    <code className="text-white">src/data/personal.ts</code>.
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => scrollToTarget('#contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3.5 font-heading text-xs font-semibold tracking-wider text-[#A0A6B2] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#FF1744]" aria-hidden="true" />
                  <span>CONTACT ME</span>
                </button>
              </div>
            </div>

            {/* Right Document Card Preview */}
            <div className="lg:col-span-5">
              <div
                onClick={() => personalData.resume.isAvailable && setPreviewOpen(true)}
                role={personalData.resume.isAvailable ? 'button' : undefined}
                tabIndex={personalData.resume.isAvailable ? 0 : undefined}
                onKeyDown={(e) => {
                  if (personalData.resume.isAvailable && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setPreviewOpen(true);
                  }
                }}
                className="group cursor-pointer rounded-2xl border border-white/12 bg-[#08090C] p-6 transition-all duration-300 hover:border-[#007FFF]/50"
              >
                <div className="flex items-center justify-between border-b border-white/8 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#007FFF]/15 text-[#007FFF]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold text-white">
                        {personalData.resume.fileName}
                      </p>
                      <p className="text-[11px] text-[#A0A6B2]">PDF Document · Verified CV</p>
                    </div>
                  </div>
                  <span className="rounded-md bg-[#FF1744]/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FF4D6D] uppercase">
                    PDF
                  </span>
                </div>

                <div className="mt-5 space-y-2.5 text-xs text-[#A0A6B2]">
                  <div className="flex justify-between">
                    <span>Degree</span>
                    <span className="font-medium text-white">MBA (Finance &amp; Banking)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>University</span>
                    <span className="font-medium text-white">{personalData.university}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Credentials</span>
                    <span className="font-medium text-white">NISM V-A · Microsoft PL-900</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/8 pt-4 text-center text-xs font-semibold text-[#007FFF] group-hover:underline">
                  Click to open full PDF preview →
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {previewOpen && personalData.resume.isAvailable && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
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
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 id="resume-modal-title" className="font-heading text-lg font-bold text-white">
                    {personalData.fullName} — Resume Preview
                  </h3>
                  <p className="text-xs text-[#A0A6B2]">{personalData.resume.fileName}</p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={personalData.resume.filePath}
                    download={personalData.resume.fileName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#007FFF] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#006be0]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>DOWNLOAD</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#171A21] text-white hover:border-[#007FFF]"
                    aria-label="Close resume preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-white">
                <iframe
                  src={personalData.resume.filePath}
                  title="Rabia Rattan Resume PDF"
                  className="h-[70vh] w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
