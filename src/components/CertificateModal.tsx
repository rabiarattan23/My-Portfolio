import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { Certificate } from '../data/certificates';
import { modalBackdropVariants, modalPanelVariants } from '../animations/motionVariants';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#11141B] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#007FFF]/40 bg-[#007FFF]/12 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#66B2FF] uppercase">
                    {certificate.category}
                  </span>
                  <span className="text-xs text-[#A0A6B2]">{certificate.completionDate}</span>
                  {certificate.durationOrCode && (
                    <span className="text-xs text-[#A0A6B2]">· {certificate.durationOrCode}</span>
                  )}
                </div>
                <h3
                  id="cert-modal-title"
                  className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl"
                >
                  {certificate.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#007FFF]">{certificate.organization}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#171A21] text-white transition-colors hover:border-[#007FFF]/50 hover:text-[#007FFF]"
                aria-label="Close certificate preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-[#A0A6B2]">{certificate.description}</p>

              {certificate.imageUrl && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08090C] p-2">
                  <img
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain"
                  />
                </div>
              )}

              {certificate.pdfUrl && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08090C]">
                  <iframe
                    src={certificate.pdfUrl}
                    title={`${certificate.title} PDF Preview`}
                    className="h-[55vh] w-full bg-white"
                  />
                </div>
              )}

              {!certificate.imageUrl && !certificate.pdfUrl && (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#08090C]/80 px-6 py-10 text-center">
                  <ShieldCheck className="mb-3 h-10 w-10 text-[#007FFF]" aria-hidden="true" />
                  <p className="font-heading text-sm font-semibold text-white">
                    {certificate.isPlaceholder
                      ? 'Certificate Document Placeholder'
                      : 'Verified Credential Listed on Academic CV'}
                  </p>
                  <p className="mt-1.5 max-w-md text-xs text-[#A0A6B2]">
                    {certificate.isPlaceholder
                      ? 'Add a PDF or image path in src/data/certificates.ts to enable live preview and download.'
                      : 'Add the scanned certificate PDF or verification URL in src/data/certificates.ts when ready for inline display.'}
                  </p>
                </div>
              )}

              {/* Metadata & Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="space-y-1">
                  {certificate.credentialId && (
                    <p className="break-all text-xs text-[#A0A6B2]">
                      <span className="font-semibold text-white">Credential ID:</span>{' '}
                      {certificate.credentialId}
                    </p>
                  )}
                  {certificate.skillsCovered && certificate.skillsCovered.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {certificate.skillsCovered.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-white/10 bg-[#171A21] px-2.5 py-0.5 text-[11px] text-[#A0A6B2]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {certificate.pdfUrl && (
                    <a
                      href={certificate.pdfUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-xl bg-[#007FFF] px-4 py-2.5 font-heading text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#006be0]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>DOWNLOAD PDF</span>
                    </a>
                  )}
                  {certificate.imageUrl && (
                    <a
                      href={certificate.imageUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-xl bg-[#007FFF] px-4 py-2.5 font-heading text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#006be0]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>DOWNLOAD IMAGE</span>
                    </a>
                  )}
                  {certificate.verificationUrl && (
                    <a
                      href={certificate.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171A21] px-4 py-2.5 font-heading text-xs font-semibold tracking-wider text-white transition-colors hover:border-[#007FFF]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>VERIFY CREDENTIAL</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
