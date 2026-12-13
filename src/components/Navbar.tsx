import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { navigationItems, personalData } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToTarget } from '../animations/scrollAnimations';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(navigationItems.map((item) => item.id));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#08090C]/80 py-3 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex items-center gap-2.5 text-white focus-visible:outline-none"
          aria-label="Rabia Rattan — Return to top"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#11141B] font-display text-sm font-bold tracking-tight transition-colors duration-300 group-hover:border-[#007FFF]/60">
            <span>RR</span>
            <span className="text-[#007FFF]">.</span>
            <span
              className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#FF1744]"
              aria-hidden="true"
            />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-heading text-xs font-bold tracking-[0.18em] text-white">
              RABIA RATTAN
            </span>
            <span className="text-[10px] tracking-[0.16em] text-[#A0A6B2] uppercase">
              Finance &amp; Banking
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative rounded-lg px-3 py-2 font-manrope text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A0A6B2] hover:text-[#007FFF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-[#007FFF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={personalData.resume.filePath}
            download={personalData.resume.fileName}
            className="hidden items-center gap-2 rounded-lg border border-[#007FFF]/60 bg-[#007FFF]/12 px-4 py-2 font-heading text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:border-[#007FFF] hover:bg-[#007FFF] hover:shadow-[0_0_25px_-4px_rgba(0,127,255,0.65)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DOWNLOAD RESUME</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#11141B] text-white transition-colors hover:border-[#007FFF]/50 xl:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            data-lenis-prevent
            className="fixed inset-x-0 top-[65px] bottom-0 z-50 overflow-y-auto border-t border-white/10 bg-[#08090C]/98 px-5 py-6 backdrop-blur-2xl xl:hidden"
          >
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
              {navigationItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 font-heading text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[#007FFF]/50 bg-[#007FFF]/12 text-white'
                        : 'border-white/5 bg-[#11141B]/70 text-[#A0A6B2] hover:border-[#007FFF]/30 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#007FFF] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-white/10 pt-6">
              <a
                href={personalData.resume.filePath}
                download={personalData.resume.fileName}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#007FFF] px-5 py-3.5 font-heading text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#006be0]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
