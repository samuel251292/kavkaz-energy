import { useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap, prefersReducedMotion, EASE, SCRUB } from '../../lib/motion';

export function Manifesto() {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const words = t('manifesto.words', { returnObjects: true }) as string[];
  const values = t('manifesto.values', { returnObjects: true }) as string[];

  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-word]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0.08, xPercent: -4 }, {
          opacity: 1, xPercent: 0, ease: 'sine.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: SCRUB },
        });
      });
      gsap.fromTo('[data-manifesto-body]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, scrollTrigger: { trigger: '[data-manifesto-body]', start: 'top 85%', once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="manifesto-title" className="relative overflow-hidden bg-kavkaz py-28 lg:py-44">
      <div className="shell grid-cols-layout gap-y-14">
        <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-8">
          <p className="eyebrow mb-10 flex items-center justify-center gap-3 md:justify-start"><span aria-hidden className="h-px w-8 bg-primary" />{t('manifesto.eyebrow')}</p>
          <h2 id="manifesto-title" className="display mx-auto w-fit text-[16vw] leading-[0.84] max-md:[&:lang(ru)]:text-[12.4vw] md:mx-0 md:w-auto md:text-[clamp(2.6rem,12vw,10.5rem)]">
            {words.map((w, i) => (
              <span key={i} data-word className={`-my-[0.08em] block w-fit py-[0.08em] pr-[0.12em] ${i === 1 ? 'ml-[0.3em] text-primary md:ml-[6%]' : i === 2 ? 'ml-[0.6em] metal-text md:ml-[12%]' : 'metal-text'}`}>{w}</span>
            ))}
          </h2>
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:self-end" data-manifesto-body>
          <p className="text-lg leading-relaxed text-silver/85">{t('manifesto.body')}</p>
          <ul className="mt-10 grid grid-cols-2 border-t border-line">
            {values.map((v, i) => (
              <li key={i} className="flex items-baseline gap-3 border-b border-line py-4 font-alt text-sm font-semibold uppercase tracking-[0.2em] text-silver/80">
                <span className="text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>{v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
