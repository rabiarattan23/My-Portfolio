import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { personalData } from '../data/personal';
import { scrollToTarget } from '../animations/scrollAnimations';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Subtle financial telemetry particle field
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = width < 768 ? 20 : 38;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 1.5 + 0.6,
      alpha: Math.random() * 0.4 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 127, 255, ${p.alpha})`;
        ctx.fill();
      }
      animationFrameId = window.requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  // GSAP Hero Entrance
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero="stagger"]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#08090C] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Animated Grid & Ambient Cerulean / Neon Red Lighting */}
      <div className="bg-financial-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax"
        data-speed="50"
        className="pointer-events-none absolute -top-40 left-[-10%] h-[520px] w-[520px] rounded-full bg-[#007FFF]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax"
        data-speed="-40"
        className="pointer-events-none absolute right-[-8%] bottom-[-12%] h-[420px] w-[420px] rounded-full bg-[#007FFF]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[22%] right-[24%] h-48 w-48 rounded-full bg-[#FF1744]/[0.05] blur-[90px]"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Monumental Typography & Actions */}
          <div className="space-y-7 lg:col-span-7">
            {/* Top Label */}
            <div data-hero="stagger" className="inline-flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#FF1744]" aria-hidden="true" />
              <span className="rounded-full border border-white/12 bg-[#11141B]/90 px-3.5 py-1.5 font-heading text-[11px] font-semibold tracking-[0.24em] text-[#A0A6B2] uppercase">
                {personalData.heroTopLabel}
              </span>
            </div>

            {/* Monumental Name */}
            <div data-hero="stagger">
              <h1 className="font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-white sm:text-7xl xl:text-[5.5rem]">
                <span className="block">{personalData.firstName}</span>
                <span className="mt-1 block bg-gradient-to-r from-white via-white to-[#007FFF] bg-clip-text text-transparent">
                  {personalData.lastName}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              data-hero="stagger"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 border-l-2 border-[#007FFF] pl-4"
            >
              <span className="font-heading text-sm font-bold tracking-[0.22em] text-white sm:text-base">
                {personalData.heroSubtitleLine1}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#FF1744]" aria-hidden="true" />
              <span className="font-heading text-sm font-bold tracking-[0.22em] text-[#007FFF] sm:text-base">
                {personalData.heroSubtitleLine2}
              </span>
            </div>

            {/* Intro Statement */}
            <p
              data-hero="stagger"
              className="max-w-2xl font-manrope text-base leading-relaxed text-[#A0A6B2] sm:text-lg"
            >
              {personalData.heroIntroduction}
            </p>

            {/* Key Credentials Strip */}
            <div data-hero="stagger" className="flex flex-wrap gap-2.5">
              {personalData.heroDetails.map((detail, idx) => (
                <span
                  key={detail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141B]/85 px-3.5 py-2 text-xs font-medium text-white/90"
                >
                  {idx === 2 ? (
                    <MapPin className="h-3.5 w-3.5 text-[#FF1744]" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[#007FFF]" aria-hidden="true" />
                  )}
                  <span>{detail}</span>
                </span>
              ))}
            </div>

            {/* Primary CTA Buttons */}
            <div data-hero="stagger" className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToTarget('#about')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#007FFF] px-6 py-3.5 font-heading text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#006be0] hover:shadow-[0_0_30px_-4px_rgba(0,127,255,0.7)]"
              >
                <span>EXPLORE MY JOURNEY</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget('#resume')}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#11141B] px-6 py-3.5 font-heading text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:border-[#007FFF]/60 hover:bg-[#171A21]"
              >
                <FileText className="h-4 w-4 text-[#007FFF]" aria-hidden="true" />
                <span>VIEW MY RESUME</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3.5 font-heading text-xs font-semibold tracking-wider text-[#A0A6B2] transition-colors hover:text-white"
              >
                <span>LET&apos;S CONNECT</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Abstract Financial Geometry */}
          <div data-hero="stagger" className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[230px] sm:max-w-[260px] lg:max-w-[285px]">
              {/* Abstract floating geometric wireframe behind portrait */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-2xl border border-[#007FFF]/30 bg-[#007FFF]/[0.04] backdrop-blur-sm"
              />
              <motion.div
                animate={reducedMotion ? undefined : { y: [6, -6, 6] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-4 h-16 w-16 rounded-full border border-[#FF1744]/25 bg-[#FF1744]/[0.03]"
              />

              {/* Portrait Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#11141B] p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)]">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-[#171A21]">
                  <img
                    src={personalData.profileImage.src}
                    alt={personalData.profileImage.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C]/90 via-transparent to-[#007FFF]/10 opacity-75"
                  />

                  {/* Subtle Financial Data-Inspired Overlay */}
                  <div className="absolute right-2.5 bottom-2.5 left-2.5 rounded-lg border border-white/12 bg-[#08090C]/85 px-3 py-2 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-heading text-[11px] font-bold tracking-wider text-white uppercase">
                          {personalData.fullName}
                        </p>
                        <p className="truncate text-[10px] text-[#A0A6B2]">
                          {personalData.specialization} · LPU
                        </p>
                      </div>
                      {/* Minimalist Ascending Chart SVG */}
                      <svg
                        width="44"
                        height="20"
                        viewBox="0 0 64 26"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <path
                          d="M2 22L16 17L28 19L42 10L62 4"
                          stroke="#007FFF"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="62" cy="4" r="3" fill="#FF1744" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <button
            type="button"
            onClick={() => scrollToTarget('#about')}
            className="group inline-flex flex-col items-center gap-2 text-[#A0A6B2] transition-colors hover:text-white"
            aria-label="Scroll down to About section"
          >
            <span className="font-heading text-[10px] font-semibold tracking-[0.26em] uppercase">
              Scroll to explore
            </span>
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-[#007FFF]">
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-1 rounded-full bg-[#007FFF]"
              />
            </span>
            <ArrowDown className="h-3.5 w-3.5 text-[#007FFF] opacity-75" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
