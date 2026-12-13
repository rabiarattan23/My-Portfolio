import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#007FFF]/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="11"
          eyebrow="Contact"
          title="LET'S START A CONVERSATION."
          subtitle="Interested in connecting, discussing opportunities, or exploring professional collaborations? I'd be happy to connect."
        />

        <div data-gsap="reveal" className="grid gap-6 md:grid-cols-3">
          <a
            href={`mailto:${personalData.email}`}
            className="card-surface group flex items-start justify-between gap-4 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#007FFF]/35 bg-[#007FFF]/12 text-[#007FFF]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="font-heading text-[11px] font-semibold tracking-[0.18em] text-[#A0A6B2] uppercase">
                  Email
                </span>
                <p className="mt-1 font-heading text-sm font-bold break-words text-white sm:text-[15px]">
                  {personalData.email}
                </p>
                <p className="mt-1.5 text-xs text-[#A0A6B2]">Direct professional correspondence</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A6B2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#007FFF]" />
          </a>

          <a
            href={personalData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-surface group flex items-start justify-between gap-4 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#007FFF]/35 bg-[#007FFF]/12 text-[#007FFF]">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="font-heading text-[11px] font-semibold tracking-[0.18em] text-[#A0A6B2] uppercase">
                  LinkedIn
                </span>
                <p className="mt-1 font-heading text-sm font-bold break-words text-white sm:text-[15px]">
                  {personalData.linkedinHandle}
                </p>
                <p className="mt-1.5 text-xs text-[#A0A6B2]">Professional network &amp; updates</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A6B2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#007FFF]" />
          </a>

          <div className="card-surface flex items-start gap-4 rounded-2xl p-6 sm:p-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF4D6D]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="font-heading text-[11px] font-semibold tracking-[0.18em] text-[#A0A6B2] uppercase">
                Location
              </span>
              <p className="mt-1 font-heading text-base font-bold text-white">
                {personalData.location}
              </p>
              <p className="mt-1.5 text-xs text-[#A0A6B2]">
                {personalData.university} · Open to internships &amp; financial analyst roles
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
