import { useMemo, useState } from 'react';
import {
  certificateCategories,
  certificatesData,
  type Certificate,
  type CertificateCategory,
} from '../data/certificates';
import { SectionHeading } from '../components/SectionHeading';
import { CertificateCard } from '../components/CertificateCard';
import { CertificateModal } from '../components/CertificateModal';

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const visibleCategories = useMemo(() => {
    return certificateCategories.filter(
      (cat) =>
        cat === 'All' ||
        certificatesData.some(
          (cert) => cert.category === cat || cert.secondaryCategories?.includes(cat)
        )
    );
  }, []);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'All') return certificatesData;
    return certificatesData.filter(
      (cert) =>
        cert.category === activeCategory ||
        cert.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="certificates"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Certifications & Professional Learning"
          title="CREDENTIALS THAT REFLECT MY GROWTH."
          subtitle="Verified regulatory, financial modeling, Excel business intelligence, and corporate finance certifications."
        />

        {/* Category Filters */}
        <div
          data-gsap="reveal"
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter certificates by category"
        >
          {visibleCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 font-heading text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-[#007FFF] text-white shadow-[0_0_20px_-4px_rgba(0,127,255,0.65)]'
                    : 'border border-white/10 bg-[#11141B] text-[#A0A6B2] hover:border-[#007FFF]/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div
          key={activeCategory}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredCertificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(c) => setSelectedCert(c)}
            />
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#11141B]/60 p-10 text-center text-sm text-[#A0A6B2]">
            No certificates currently listed under &ldquo;{activeCategory}&rdquo;. Add credentials
            in <code className="text-white">src/data/certificates.ts</code>.
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
