import { useTranslation } from 'react-i18next';
import { Photo } from '../../components/CanImage';
import { Button } from '../../components/Button';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';

export function HeritageSection() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const points = t('heritage.points', { returnObjects: true }) as { title: string; body: string }[];
  return (
    <section ref={ref} aria-labelledby="heritage-title" className="grain relative isolate overflow-clip bg-deep">
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden">
        <div data-parallax="0.35" className="absolute -inset-y-[15%] inset-x-0">
          <Photo name="heritage-eagle" alt={t('heritage.imageAlt')} className="block size-full" imgClassName="size-full object-cover object-[60%_center]" />
        </div>
        <div data-parallax="-0.15" aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] opacity-70">
          <Photo name="mountains-left" alt="" className="block size-full" imgClassName="size-full object-cover object-bottom [mask-image:linear-gradient(to_top,#000_30%,transparent)]" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-deep)_0%,transparent_30%,transparent_45%,var(--color-deep)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(3_6_9/0.75),transparent_65%)]" />
        <div className="shell relative flex h-full flex-col justify-end pb-12">
          <Eyebrow>{t('heritage.eyebrow')}</Eyebrow>
          <h2 id="heritage-title" data-reveal className="display mt-6 max-w-[12ch] text-[clamp(3.4rem,10vw,9.5rem)]">
            <span className="text-ice [text-shadow:0_4px_40px_rgba(0,0,0,0.6)]">{t('heritage.title')}</span>
          </h2>
        </div>
      </div>
      <div className="shell grid-cols-layout gap-y-12 pb-28 pt-10 lg:pb-40">
        <p data-reveal className="col-span-4 text-xl leading-relaxed text-silver/90 md:col-span-6 lg:sticky lg:top-32 lg:col-span-5 lg:self-start lg:text-2xl">{t('heritage.lead')}</p>
        <ol className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {points.map((p, i) => (
            <li key={i} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6 last:border-b">
              <span className="font-alt text-sm font-bold tracking-[0.2em] text-primary">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="display text-3xl">{p.title}</h3>
                <p className="mt-2 text-silver/75">{p.body}</p>
              </div>
            </li>
          ))}
          <li className="pt-10" data-reveal><Button to="/heritage">{t('heritage.cta')}</Button></li>
        </ol>
      </div>
    </section>
  );
}
