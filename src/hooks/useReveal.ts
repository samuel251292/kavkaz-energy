import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, EASE, SCRUB } from '../lib/motion';

/**
 * Scroll-triggered reveals for every [data-reveal] element inside the returned ref.
 *  data-reveal          → fade + rise (staggered in batches)
 *  data-reveal="mask"   → image mask reveal (clip-path)
 *  data-parallax="0.2"  → vertical parallax, value = speed factor
 */
export function useReveal<T extends HTMLElement = HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const fades = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="mask"])', root);
      ScrollTrigger.batch(fades, {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.1, overwrite: true }),
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="mask"]', root).forEach((el) => {
        gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: EASE, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
      const small = window.matchMedia('(max-width: 767px)').matches;
      gsap.utils.toArray<HTMLElement>('[data-parallax]', root).forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.2') * (small ? 0.4 : 1);
        // Image layers are taller than their frame (negative inset). Never move them further than
        // that overhang, otherwise an empty strip opens at the frame's edge.
        const frame = el.parentElement;
        const overhang = frame ? (el.offsetHeight - frame.offsetHeight) / 2 : 0;
        let range = Math.abs(speed) * 50;
        if (overhang > 0) range = Math.min(range, (overhang / el.offsetHeight) * 100 * 0.95);
        const dir = Math.sign(speed) || 1;
        gsap.fromTo(el, { yPercent: -range * dir }, {
          yPercent: range * dir, ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
        });
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}
