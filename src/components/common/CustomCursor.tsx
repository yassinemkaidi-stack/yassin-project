import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Adapted from MIT-licensed red1-for-hek/portfolio-website (Cursor.tsx)
// Adds desktop fine-pointer detection, GSAP quickTo smoothness, and complete event cleanup.
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.22, ease: 'power3.out' });

    const onPointerMove = (event: PointerEvent) => {
      cursorEl.classList.remove('is-hidden');
      xTo(event.clientX);
      yTo(event.clientY);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [data-cursor="interactive"]'
      );
      if (interactive) {
        cursorEl.classList.add('is-interactive');
      } else {
        cursorEl.classList.remove('is-interactive');
      }
    };

    const onMouseLeave = () => {
      cursorEl.classList.add('is-hidden');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <div ref={cursorRef} aria-hidden="true" className="yp-cursor is-hidden" />;
}
