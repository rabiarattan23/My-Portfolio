import { CheckCircle2, Quote } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section id="about" className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32">
      <div
        aria-hidden="true"
        data-gsap="parallax"
        data-speed="30"
        className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-[#007FFF]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me · My Story"
          title={personalData.aboutHeadline}
          subtitle={personalData.professionalTitle}
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Compact Portrait & Executive Profile Dossier Card */}
          <div data-gsap="reveal" className="lg:col-span-4">
            <div className="card-surface rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-[#007FFF]/35 bg-[#171A21] shadow-lg sm:h-44 sm:w-44">
                  <img
                    src={personalData.profileImage.src}
                    alt={personalData.profileImage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  {personalData.fullName}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#007FFF]">
                  {personalData.specialization}
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-white/8 pt-4 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#A0A6B2]">Degree</dt>
                  <dd className="text-right font-medium text-white">MBA (Pursuing)</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#A0A6B2]">University</dt>
                  <dd className="text-right font-medium text-white">{personalData.university}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#A0A6B2]">Location</dt>
                  <dd className="text-right font-medium text-white">{personalData.location}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Narrative & Objective */}
          <div data-gsap="reveal" className="space-y-7 lg:col-span-8">
            {/* Objective Callout */}
            <blockquote className="relative rounded-2xl border border-[#007FFF]/30 bg-gradient-to-br from-[#007FFF]/10 via-[#11141B] to-[#11141B] p-6 sm:p-7">
              <Quote className="mb-3 h-6 w-6 text-[#007FFF]" aria-hidden="true" />
              <p className="font-manrope text-base leading-relaxed font-medium text-white sm:text-lg">
                &ldquo;{personalData.professionalObjective}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A0A6B2] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]" aria-hidden="true" />
                <span>Career Objective</span>
              </footer>
            </blockquote>

            {/* Story Paragraphs */}
            <div className="space-y-4 text-sm leading-relaxed text-[#A0A6B2] sm:text-base">
              {personalData.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Focus Pillars */}
            <div className="border-t border-white/8 pt-6">
              <h3 className="mb-4 font-heading text-xs font-semibold tracking-[0.2em] text-white uppercase">
                Core Areas of Focus
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {personalData.aboutFocusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#11141B] px-3.5 py-2.5 text-xs font-medium text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007FFF]" aria-hidden="true" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
