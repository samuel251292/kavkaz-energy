import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { products, accentStyle } from '../../data/products';
import { CanImage } from '../../components/CanImage';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';

/** Sticky storytelling: the selected can stays pinned (CSS sticky, no scroll hijack) while the copy changes. */
export function ProductExperience({ index }: { index: number }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const p = products[index];
  const steps = t('experience.steps', { returnObjects: true }) as { title: string; body: string }[];

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && setStep(i) });
      });
      if (!prefersReducedMotion()) {
        gsap.fromTo('[data-exp-can]', { scale: 0.86, rotate: -4 }, {
          scale: 1.06, rotate: 3, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="exp-title" style={accentStyle(p)} className="relative bg-kavkaz">
      <div className="shell grid-cols-layout">
        {/* sticky product */}
        <div className="col-span-4 md:col-span-8 lg:col-span-6 max-lg:sticky max-lg:top-[var(--header-h)] max-lg:z-10 max-lg:bg-kavkaz/90 max-lg:backdrop-blur-md">
          <div className="lg:sticky lg:top-0 flex h-[34svh] items-center justify-center lg:h-svh">
            <div aria-hidden className="absolute size-[min(70vw,520px)] rounded-full blur-[100px] transition-[background] duration-700"
              style={{ background: `rgb(${p.accentRgb} / 0.22)` }} />
            <div aria-hidden className="absolute size-[min(60vw,440px)] rounded-full border border-silver/10" />
            <div aria-hidden className="absolute size-[min(75vw,560px)] rounded-full border border-dashed border-silver/[0.07]" />
            <div data-exp-can className="relative">
              <CanImage key={p.slug} slug={p.slug} alt={t(`products.${p.slug}.name`)} className="w-[min(22vw,76px)] motion-safe:animate-[fadeIn_0.6s_ease] lg:w-[min(13vw,190px)] drop-shadow-[0_40px_60px_rgba(0,0,0,0.65)]" />
            </div>
            <ol aria-hidden className="absolute bottom-6 left-0 hidden gap-2 lg:flex">
              {steps.map((_, i) => (
                <li key={i} className="h-px w-10 transition-colors duration-500" style={{ background: i === step ? p.accent : 'rgb(201 209 219 / 0.2)' }} />
              ))}
            </ol>
          </div>
        </div>

        {/* scrolling copy */}
        <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
          <div className="pb-10 pt-16 lg:flex lg:min-h-[60svh] lg:flex-col lg:justify-end lg:pt-0">
            <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-gold" />{t('experience.eyebrow')}</p>
            <h2 id="exp-title" className="display mt-5 text-[clamp(3rem,7vw,6rem)]">{t('experience.title')}</h2>
            <p className="mt-4 text-sm text-silver/70">
              {t('experience.selected')}: <strong className="text-energy" style={{ color: p.accent }}>{t(`products.${p.slug}.name`)}</strong>
            </p>
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} data-step className="flex min-h-[48svh] flex-col justify-center border-t border-line py-12 lg:min-h-[70svh]">
                <span className={`font-alt text-sm font-bold tracking-[0.25em] transition-colors duration-500 ${i === step ? 'text-gold' : 'text-muted'}`}>
                  {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </span>
                <h3 className={`display mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)] transition-opacity duration-500 ${i === step ? 'opacity-100' : 'opacity-40'}`}>{s.title}</h3>
                <p className={`mt-4 max-w-md text-lg leading-relaxed transition-colors duration-500 ${i === step ? 'text-silver' : 'text-silver/40'}`}>{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="pb-20 text-xs text-muted">{t('experience.note')}</p>
        </div>
      </div>
    </section>
  );
}
