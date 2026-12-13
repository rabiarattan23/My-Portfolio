import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ExternalLink, FileText, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { modalBackdropVariants, modalPanelVariants } from '../animations/motionVariants';
import { AnimatedCounter } from './AnimatedCounter';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#11141B] p-6 shadow-2xl sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#FF1744] tabular-nums">
                    CASE STUDY {project.number}
                  </span>
                  <span className="rounded-full border border-[#007FFF]/40 bg-[#007FFF]/12 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#66B2FF] uppercase">
                    {project.badge}
                  </span>
                  {project.role && (
                    <span className="rounded-full border border-white/12 bg-[#171A21] px-3 py-0.5 text-xs text-white">
                      Role: <strong className="text-[#007FFF]">{project.role}</strong>
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-manrope text-sm font-medium text-[#007FFF]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#171A21] text-white transition-colors hover:border-[#007FFF]/50 hover:text-[#007FFF]"
                aria-label="Close project case study"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="mt-6 space-y-6">
              {/* Metrics if present (Mimo & Moss) */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className={`rounded-xl border p-5 ${
                        metric.accent === 'red'
                          ? 'border-[#FF1744]/35 bg-[#FF1744]/[0.07]'
                          : 'border-[#007FFF]/35 bg-[#007FFF]/[0.08]'
                      }`}
                    >
                      <p className="text-xs font-semibold tracking-wider text-[#A0A6B2] uppercase">
                        {metric.label}
                      </p>
                      <p
                        className={`mt-2 font-heading text-3xl font-bold sm:text-4xl ${
                          metric.accent === 'red' ? 'text-[#FF4D6D]' : 'text-[#38A3FF]'
                        }`}
                      >
                        <AnimatedCounter target={metric.value} prefix={metric.prefix} />
                      </p>
                      <p className="mt-1.5 text-xs text-[#A0A6B2]">{metric.note}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="font-heading text-xs font-semibold tracking-[0.2em] text-[#007FFF] uppercase">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A6B2] sm:text-base">
                  {project.overview}
                </p>
              </div>

              {/* Responsibilities & Methodology Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/8 bg-[#08090C]/75 p-5">
                  <h4 className="font-heading text-xs font-semibold tracking-[0.18em] text-white uppercase">
                    {project.responsibilitiesTitle}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A0A6B2] sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#007FFF]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#08090C]/75 p-5">
                  <h4 className="font-heading text-xs font-semibold tracking-[0.18em] text-white uppercase">
                    Analytical Methodology
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.methodology.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A0A6B2] sm:text-sm">
                        <span className="mt-0.5 font-heading text-xs font-bold text-[#FF1744] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical Concepts & Key Skills */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2.5 font-heading text-xs font-semibold tracking-[0.18em] text-[#A0A6B2] uppercase">
                    Technical Concepts
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technicalConcepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-lg border border-[#007FFF]/30 bg-[#007FFF]/10 px-3 py-1 text-xs font-medium text-white"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2.5 font-heading text-xs font-semibold tracking-[0.18em] text-[#A0A6B2] uppercase">
                    Key Skills Applied
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.keySkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#171A21] px-3 py-1 text-xs font-medium text-[#A0A6B2]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Document / Preview Slot (shown when available) */}
              {project.documentSlot?.status === 'available' && project.documentSlot.url && (
                <div className="rounded-xl border border-white/15 bg-[#08090C]/80 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-[#007FFF]" aria-hidden="true" />
                      <span className="font-heading text-xs font-semibold tracking-wider text-white uppercase">
                        {project.documentSlot.label}
                      </span>
                    </div>
                    <a
                      href={project.documentSlot.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#007FFF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#006be0]"
                    >
                      <span>Open Document</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
