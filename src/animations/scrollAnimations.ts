import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(target: string | HTMLElement) {
  if (typeof window === 'undefined') return;
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -72, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function initSmoothScroll(reducedMotion: boolean): () => void {
  if (typeof window === 'undefined' || reducedMotion) {
    return () => {};
  }

  // Only enable Lenis on fine-pointer desktop/laptop devices so native touch scroll stays 100% responsive
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (isTouchDevice) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  lenisInstance = lenis;

  const onScroll = () => {
    ScrollTrigger.update();
  };

  lenis.on('scroll', onScroll);

  const tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tickerCallback);
    lenis.off('scroll', onScroll);
    lenis.destroy();
    lenisInstance = null;
  };
}

export function initGlobalScrollTriggers(root: HTMLElement | null, reducedMotion: boolean): () => void {
  if (!root || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    // Scroll-triggered reveals for sections and staggered cards
    gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        }
      );
    });

    // Subtle parallax accents
    gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
      const speed = Number(el.dataset.speed ?? '35');
      gsap.fromTo(
        el,
        { y: -speed * 0.4 },
        {
          y: speed * 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    });

    // Timeline vertical beam fill
    gsap.utils.toArray<HTMLElement>('[data-gsap="timeline-beam"]').forEach((el) => {
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.6,
          },
        }
      );
    });
  }, root);

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad, { once: true });

  return () => {
    window.removeEventListener('load', onLoad);
    ctx.revert();
  };
}
