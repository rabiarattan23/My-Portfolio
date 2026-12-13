import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
    if (!isDesktopPointer) return;

    const glowEl = glowRef.current;
    if (!glowEl) return;

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      glowEl.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 hidden h-[480px] w-[480px] rounded-full opacity-55 lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(0, 127, 255, 0.085) 0%, rgba(0, 127, 255, 0.02) 42%, transparent 72%)',
        willChange: 'transform',
      }}
    />
  );
}
