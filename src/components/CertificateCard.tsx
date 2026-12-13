import { motion } from 'motion/react';
import { Award, Download, ExternalLink, Eye, FileText, ShieldCheck } from 'lucide-react';
import type { Certificate } from '../data/certificates';

interface CertificateCardProps {
  certificate: Certificate;
  onPreview: (certificate: Certificate) => void;
}

export function CertificateCard({ certificate, onPreview }: CertificateCardProps) {
  const hasMedia = Boolean(certificate.imageUrl || certificate.pdfUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      whileHover={{ y: -4 }}
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 ${
        certificate.isPlaceholder
          ? 'border border-dashed border-white/15 bg-[#11141B]/50 hover:border-[#007FFF]/40'
          : 'card-surface'
      }`}
    >
      <div>
        {/* Visual Preview Header */}
        <div
          onClick={() => onPreview(certificate)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPreview(certificate);
            }
          }}
          aria-label={`Preview certificate: ${certificate.title}`}
          className="relative mb-5 flex h-44 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#08090C]"
        >
          {certificate.imageUrl ? (
            <img
              src={certificate.imageUrl}
              alt={`${certificate.title} certificate preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : certificate.pdfUrl ? (
            <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#11141B] via-[#0A0E17] to-[#08090C] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#007FFF]/35 bg-[#007FFF]/12 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#66B2FF] uppercase">
                  <FileText className="h-3 w-3" aria-hidden="true" />
                  Verified PDF
                </span>
                <span className="text-[10px] font-medium text-[#A0A6B2]">
                  {certificate.completionDate}
                </span>
              </div>
              <div className="my-auto text-center">
                <Award className="mx-auto mb-2 h-8 w-8 text-[#007FFF]/85" aria-hidden="true" />
                <p className="line-clamp-2 font-heading text-xs font-semibold text-white">
                  {certificate.title}
                </p>
                <p className="mt-1 text-[11px] text-[#A0A6B2]">{certificate.organization}</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/8 pt-2 text-[10px] text-[#A0A6B2]">
                <span className="truncate">
                  {certificate.credentialId
                    ? `ID: ${certificate.credentialId.slice(0, 14)}...`
                    : 'Click to inspect PDF'}
                </span>
                <span className="font-semibold text-[#007FFF]">Preview →</span>
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#11141B] to-[#08090C] p-4 text-center">
              <ShieldCheck
                className={`mb-2 h-8 w-8 ${
                  certificate.isPlaceholder ? 'text-[#A0A6B2]/50' : 'text-[#007FFF]'
                }`}
                aria-hidden="true"
              />
              <p className="font-heading text-xs font-semibold text-white/90">
                {certificate.organization}
              </p>
              <p className="mt-1 text-[11px] text-[#A0A6B2]">
                {certificate.isPlaceholder ? 'Editable Certificate Slot' : 'Verified on Academic CV'}
              </p>
            </div>
          )}

          {/* Hover overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#08090C]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#007FFF] px-3.5 py-1.5 font-heading text-xs font-semibold text-white shadow-lg">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasMedia ? 'Inspect Credential' : 'View Details'}</span>
            </span>
          </div>
        </div>

        {/* Category & Date */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#007FFF]/30 bg-[#007FFF]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#66B2FF] uppercase">
            {certificate.category}
          </span>
          <span className="text-[11px] text-[#A0A6B2]">{certificate.completionDate}</span>
        </div>

        <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white">
          {certificate.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#007FFF]">{certificate.organization}</p>
        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#A0A6B2]">
          {certificate.description}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => onPreview(certificate)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#171A21] px-3 py-2 font-heading text-[11px] font-semibold tracking-wider text-white transition-colors hover:border-[#007FFF]/60 hover:text-[#007FFF]"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>VIEW</span>
        </button>

        {certificate.pdfUrl && (
          <a
            href={certificate.pdfUrl}
            download
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#007FFF]/40 bg-[#007FFF]/12 px-3 py-2 font-heading text-[11px] font-semibold tracking-wider text-white transition-colors hover:bg-[#007FFF]"
            aria-label={`Download ${certificate.title} PDF`}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF</span>
          </a>
        )}

        {certificate.verificationUrl && (
          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-heading text-[11px] font-semibold tracking-wider text-[#A0A6B2] transition-colors hover:border-[#007FFF]/50 hover:text-white"
            aria-label={`Verify ${certificate.title} credential`}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>VERIFY</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
