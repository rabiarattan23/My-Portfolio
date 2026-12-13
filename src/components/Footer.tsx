import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { navigationItems, personalData } from '../data/personal';
import { scrollToTarget } from '../animations/scrollAnimations';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = navigationItems.map((item) =>
    item.id === 'certificates' ? { ...item, label: 'Certifications' } : item
  );

  return (
    <footer className="relative border-t border-white/10 bg-[#08090C] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {personalData.firstName} {personalData.lastName}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#FF1744]" aria-hidden="true" />
            </div>
            <p className="max-w-sm font-manrope text-sm leading-relaxed text-[#A0A6B2]">
              {personalData.footerTagline}
            </p>
            <p className="text-xs text-[#A0A6B2]/80">
              {personalData.degree} · {personalData.specialization} · {personalData.university}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h4 className="font-heading text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Navigation
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.href);
                    }}
                    className="text-sm text-[#A0A6B2] transition-colors hover:text-[#007FFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Connect & Back to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="space-y-3 md:text-right">
              <h4 className="font-heading text-xs font-semibold tracking-[0.2em] text-white uppercase">
                Connect
              </h4>
              <div className="flex flex-wrap gap-2.5 md:justify-end">
                <a
                  href={`mailto:${personalData.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141B] px-3.5 py-2 text-xs font-medium text-[#A0A6B2] transition-colors hover:border-[#007FFF]/50 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                  <span>Email</span>
                </a>
                <a
                  href={personalData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141B] px-3.5 py-2 text-xs font-medium text-[#A0A6B2] transition-colors hover:border-[#007FFF]/50 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToTarget('#home')}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/12 bg-[#11141B] px-4 py-2.5 font-heading text-xs font-semibold tracking-wider text-white transition-all hover:border-[#007FFF] hover:bg-[#007FFF]/15"
              aria-label="Back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A0A6B2]">
          <p>
            &copy; {currentYear} {personalData.fullName}. All rights reserved.
          </p>
          <p className="text-[#A0A6B2]/75">
            Designed for Finance &amp; Banking Recruitment · Punjab, India
          </p>
        </div>
      </div>
    </footer>
  );
}
