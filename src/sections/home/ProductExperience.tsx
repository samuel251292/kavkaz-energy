import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { products, accentStyle } from '../../data/products';
import { CanImage } from '../../components/CanImage';
import { gsap, ScrollTrigger, prefersReducedMotion, SCRUB } from '../../lib/motion';

/**
 * Product storytelling.
 *  Desktop (lg+): the selected can stays pinned (CSS sticky, no scroll hijack) while the copy scrolls.
 *  Mobile/tablet: the can is shown once; the steps are swipeable cards with a dot indicator,
 *  so nothing sticks or overlaps while scrolling.
 */
export function ProductExperience({ index }: { index: number }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const p = products[index];
  const steps = t('experience.steps', { returnObjects: true }) as { title: string; body: string }[];

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      // scroll-driven step changes only where the vertical list is shown
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el, i) => {
          ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && setStep(i) });
        });
      });
      if (!prefersReducedMotion()) {
        gsap.fromTo('[data-exp-can]', { scale: 0.86, rotate: -4 }, {
          scale: 1.06, rotate: 3, ease: 'sine.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  /** scroll position at which card i is snapped (first card sits at 0) */
  const cardPos = (i: number) => { const c = cards(); return c[i] && c[0] ? c[i].offsetLeft - c[0].offsetLeft : 0; };
  const onSwipe = () => {
    const el = track.current;
    if (!el) return;
    let nearest = 0;
    cards().forEach((_, i) => { if (Math.abs(cardPos(i) - el.scrollLeft) < Math.abs(cardPos(nearest) - el.scrollLeft)) nearest = i; });
    setStep(nearest);
  };
  const goTo = (i: number) => track.current?.scrollTo({ left: cardPos(i), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

  return (
    <section ref={ref} aria-labelledby="exp-title" style={accentStyle(p)} className="relative bg-kavkaz">
      <div className="shell grid-cols-layout">
        {/* intro copy */}
        <div className="col-span-4 pt-20 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:flex lg:min-h-[60svh] lg:flex-col lg:justify-end lg:pb-10 lg:pt-0">
          <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-primary" />{t('experience.eyebrow')}</p>
          <h2 id="exp-title" className="display mt-5 text-[clamp(3rem,7vw,6rem)]">{t('experience.title')}</h2>
          <p className="mt-4 text-sm text-silver/70">
            {t('experience.selected')}: <strong className="text-ice" style={{ color: p.accent }}>{t(`products.${p.slug}.name`)}</strong>
          </p>
        </div>

        {/* product — shown once on mobile, sticky on desktop */}
        <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="relative flex h-[46svh] max-h-[420px] items-center justify-center lg:sticky lg:top-0 lg:h-svh lg:max-h-none">
            <div aria-hidden className="absolute size-[min(70vw,520px)] rounded-full blur-[100px] transition-[background] duration-1000"
              style={{ background: `rgb(${p.accentRgb} / 0.22)` }} />
            <div aria-hidden className="absolute size-[min(60vw,440px)] rounded-full border border-silver/10" />
            <div aria-hidden className="absolute size-[min(75vw,560px)] rounded-full border border-dashed border-silver/[0.07]" />
            <div data-exp-can className="relative">
              <CanImage key={p.slug} slug={p.slug} alt={t(`products.${p.slug}.name`)} className="w-[min(26vw,104px)] motion-safe:swap-in lg:w-[min(13vw,190px)] drop-shadow-[0_40px_60px_rgba(0,0,0,0.65)]" />
            </div>
            <ol aria-hidden className="absolute bottom-6 left-0 hidden gap-2 lg:flex">
              {steps.map((_, i) => (
                <li key={i} className="h-px w-10 transition-colors duration-500" style={{ background: i === step ? p.accent : 'var(--color-line)' }} />
              ))}
            </ol>
          </div>
        </div>

        {/* desktop: vertical steps driven by scroll */}
        <div className="hidden lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:block">
          <ol>
            {steps.map((s, i) => (
              <li key={i} data-step className="flex min-h-[70svh] flex-col justify-center border-t border-line py-12">
                <span className={`font-alt text-sm font-bold tracking-[0.25em] transition-colors duration-500 ${i === step ? 'text-primary' : 'text-muted'}`}>
                  {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </span>
                <h3 className={`display mt-4 text-[clamp(2.2rem,4vw,3.4rem)] hyphens-auto break-words transition-opacity duration-500 ${i === step ? 'opacity-100' : 'opacity-40'}`}>{s.title}</h3>
                <p className={`mt-4 max-w-md text-lg leading-relaxed transition-colors duration-500 ${i === step ? 'text-silver' : 'text-silver/40'}`}>{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="pb-20 text-xs text-muted">{t('experience.note')}</p>
        </div>

        {/* mobile / tablet: swipeable cards */}
        <div className="col-span-4 pb-20 md:col-span-8 lg:hidden">
          <div
            ref={track}
            // right padding = viewport − card − gutter, so the last card snaps to the same edge as the others
            onScroll={onSwipe}
            className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] pb-2 pl-[var(--gutter)] pr-[calc(22vw-var(--gutter))] md:pr-[calc(45vw-var(--gutter))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {steps.map((s, i) => (
              <article
                key={i}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${steps.length}`}
                className={`w-[78vw] shrink-0 snap-start border bg-surface p-6 transition-colors duration-500 md:w-[55vw] ${i === step ? 'border-[color:rgb(var(--accent-rgb)/0.55)]' : 'border-line'}`}
              >
                <span className="font-alt text-sm font-bold tracking-[0.25em] text-primary">
                  {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                </span>
                <h3 className="display mt-3 text-[clamp(1.75rem,8.5vw,2.2rem)] hyphens-auto break-words">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-silver">{s.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 flex justify-center">
            {steps.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${i + 1} / ${steps.length} — ${s.title}`}
                aria-current={i === step ? 'step' : undefined}
                className="group flex size-11 items-center justify-center"
              >
                <span aria-hidden className={`block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-smooth ${i === step ? 'w-6 bg-primary' : 'w-1.5 bg-silver-active group-hover:bg-primary'}`} />
              </button>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">{t('experience.note')}</p>
        </div>
      </div>
    </section>
  );
}
