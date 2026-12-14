import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Site-wide motion tokens — every animation eases in AND out. */
export const EASE = 'power3.inOut';      // entrances, reveals, masks
export const EASE_SOFT = 'sine.inOut';   // long, gentle moves
export const SCRUB = 1.2;                // seconds of smoothing for scroll-linked motion
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

gsap.defaults({ ease: EASE, duration: 1.1 });

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** low-power heuristic: few cores or data saver → reduce parallax intensity */
export const isLowPower = () => {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return (navigator.hardwareConcurrency ?? 8) <= 4 || nav.connection?.saveData === true || (nav.deviceMemory ?? 8) <= 2;
};

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToTop(immediate = false) {
  if (lenis) lenis.scrollTo(0, immediate ? { immediate: true } : { duration: 1.6, easing: easeInOutCubic });
  else window.scrollTo({ top: 0, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' });
}

/** Smoothly scroll so `el` sits just below the fixed header. */
export function scrollToElement(el: HTMLElement) {
  const offset = -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0);
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.6, easing: easeInOutCubic });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

export function lockScroll(locked: boolean) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export { gsap, ScrollTrigger };
