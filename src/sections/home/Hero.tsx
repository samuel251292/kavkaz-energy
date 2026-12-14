import { useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CanImage, Photo } from '../../components/CanImage';
import { Button } from '../../components/Button';
import { gsap, isLowPower, prefersReducedMotion, EASE, SCRUB } from '../../lib/motion';

export function Hero() {
  const { t } = useTranslation();
  const root = useRef<HTMLElement>(null);
  const pillars = t('hero.pillars', { returnObjects: true }) as string[];

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // intro — every step eases in and out; layers overlap so nothing starts or stops abruptly
      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.fromTo('[data-hero="bg-intro"]', { scale: 1.14, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.8, ease: 'sine.inOut' })
        .fromTo('[data-hero="line"] > span', { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.18 }, 0.3)
        .fromTo('[data-hero="fade"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.12 }, 0.9)
        .fromTo('[data-hero="can"]', { opacity: 0, y: 70, rotate: -7 }, { opacity: 1, y: 0, rotate: -3, duration: 2.2 }, 0.4);

      // slow camera drift + multi-layer parallax on scroll
      const strength = isLowPower() ? 0.5 : 1;
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: SCRUB };
      gsap.to('[data-hero="bg"]', { yPercent: 14 * strength, scale: 1.08, ease: 'sine.inOut', scrollTrigger: st });
      // the bottom fade stays anchored (never moved) so no bright strip opens up below the hero
      gsap.fromTo('[data-hero="mist"]', { opacity: 0.85 }, { opacity: 1, ease: 'sine.inOut', scrollTrigger: st });
      gsap.to('[data-hero="can-wrap"]', { yPercent: -18 * strength, ease: 'sine.inOut', scrollTrigger: st });
      gsap.to('[data-hero="copy"]', { yPercent: 22 * strength, opacity: 0.2, ease: 'sine.inOut', scrollTrigger: st });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-title" className="grain relative isolate min-h-[100svh] overflow-hidden bg-deep">
      {/* Layer 1 — mountain backdrop */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero="bg" className="absolute inset-0 origin-[70%_40%]">
          <div data-hero="bg-intro" className="absolute inset-0 origin-[70%_40%]">
            <Photo name="mountains-right" alt="" eager className="block size-full" imgClassName="size-full object-cover object-[70%_center] opacity-80" />
          </div>
        </div>
      </div>
      {/* Layer 2 — light, mist and readability gradients */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_72%_55%,color-mix(in_srgb,var(--color-primary)_14%,transparent),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-deep)_0%,rgb(3_6_9/0.82)_32%,rgb(3_6_9/0.15)_70%,rgb(3_6_9/0.4)_100%)] max-lg:bg-[linear-gradient(180deg,rgb(3_6_9/0.6)_0%,rgb(3_6_9/0.25)_40%,var(--color-deep)_100%)]" />
        <div data-hero="mist" className="absolute inset-x-0 -bottom-px h-[55%] bg-[linear-gradient(to_top,var(--color-kavkaz)_0%,var(--color-kavkaz)_12%,rgb(8_15_20/0.6)_45%,transparent_100%)]" />
      </div>

      <div className="shell grid-cols-layout relative min-h-[100svh] items-center gap-y-6 pb-24 pt-[calc(var(--header-h)+2rem)] lg:pb-16">
        <div data-hero="copy" className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-1 max-lg:order-2">
          <p data-hero="fade" className="eyebrow">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(4.2rem,13vw,10.5rem)]">
            <span data-hero="line" className="block overflow-hidden pb-[0.04em]"><span className="metal-text block">{t('hero.line1')}</span></span>
            <span data-hero="line" className="block overflow-hidden pb-[0.06em]"><span className="metal-text block">{t('hero.line2')}</span></span>
          </h1>
          <p data-hero="fade" className="mt-6 max-w-md text-lg leading-relaxed text-silver/90 md:text-xl">{t('hero.sub')}</p>
          <div data-hero="fade" className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button to="/energy-collection">{t('hero.ctaPrimary')}</Button>
            <Button to="/our-story" variant="outline">{t('hero.ctaSecondary')}</Button>
          </div>
          <ul data-hero="fade" className="mt-12 hidden gap-8 border-t border-line pt-6 md:flex">
            {pillars.map((p, i) => (
              <li key={i} className="font-alt text-sm font-semibold uppercase tracking-[0.22em] text-silver/70">
                <span className="mr-2 text-primary">0{i + 1}</span>{p}
              </li>
            ))}
          </ul>
        </div>

        {/* Layer 3 — product */}
        <div data-hero="can-wrap" className="relative col-span-4 flex justify-center md:col-span-8 lg:col-span-5 lg:col-start-8 max-lg:order-1 max-lg:pt-4">
          <div aria-hidden className="absolute bottom-[4%] left-1/2 h-10 w-[55%] -translate-x-1/2 rounded-[50%] bg-black/80 blur-2xl" />
          <div aria-hidden className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mountain/60 blur-[90px]" />
          <div data-hero="can" className="relative">
            <div className="motion-safe:[animation:float_7s_ease-in-out_infinite]">
              <CanImage slug="original" eager alt={t('hero.canAlt')} className="w-[30vw] max-w-[118px] drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] sm:max-w-[190px] lg:w-[min(14vw,210px)] lg:max-w-none" />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-alt text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-silver/60">{t('common.scroll')}</span>
        <span className="relative block h-12 w-px overflow-hidden bg-silver/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-primary motion-safe:[animation:scroll-cue_2.2s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  );
}
