import { useTranslation } from 'react-i18next';
import { Photo } from '../../components/CanImage';
import { Button } from '../../components/Button';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';

export function PerformanceSection() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const areas = t('performance.areas', { returnObjects: true }) as { title: string; body: string }[];
  return (
    <section ref={ref} aria-labelledby="perf-title" className="relative overflow-clip bg-kavkaz py-28 lg:py-40">
      <div className="shell grid-cols-layout gap-y-14">
        <div className="col-span-4 md:col-span-8 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
          <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
            <div data-parallax="0.2" className="absolute -inset-y-[6%] inset-x-0">
              <Photo name="perf-arena" alt={t('performance.arenaAlt')} className="block size-full" imgClassName="size-full object-cover object-[center_35%]" />
            </div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_15_20/0.85),transparent_50%)]" />
            <p className="display absolute bottom-6 left-6 text-[clamp(2rem,4vw,3.2rem)] text-ice/90">01 — {areas[0]?.title}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div data-reveal="mask" className="relative aspect-[4/5] overflow-hidden lg:aspect-square">
              <Photo name="perf-road" alt="" className="block size-full" imgClassName="size-full object-cover object-[center_75%]" />
            </div>
            <div data-reveal="mask" className="relative aspect-[4/5] overflow-hidden lg:aspect-square">
              <Photo name="perf-village" alt="" className="block size-full" imgClassName="size-full object-cover object-center" />
            </div>
          </div>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-10">
          <Eyebrow>{t('performance.eyebrow')}</Eyebrow>
          <h2 id="perf-title" data-reveal className="display mt-6 text-[clamp(3.2rem,8vw,7rem)]">{t('performance.title')}</h2>
          <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-silver/85">{t('performance.lead')}</p>
          <dl className="mt-12">
            {areas.map((a, i) => (
              <div key={i} data-reveal className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-5 last:border-b">
                <span className="pt-1 font-alt text-sm font-bold tracking-[0.2em] text-primary">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <dt className="display text-2xl transition-colors group-hover:text-primary md:text-3xl">{a.title}</dt>
                  <dd className="mt-1 text-silver/70">{a.body}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div data-reveal className="mt-10"><Button to="/performance">{t('performance.cta')}</Button></div>
        </div>
      </div>
    </section>
  );
}
