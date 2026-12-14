import { useTranslation } from 'react-i18next';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/CanImage';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

export default function Story() {
  const { t } = useTranslation();
  usePageMeta('story');
  const ref = useReveal<HTMLDivElement>();
  const values = t('pages.story.values', { returnObjects: true }) as { title: string; body: string }[];
  const manifesto = t('pages.story.manifesto', { returnObjects: true }) as string[];
  const blocks = [
    ['originTitle', 'origin'],
    ['visionTitle', 'vision'],
    ['missionTitle', 'mission'],
  ] as const;
  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.story.eyebrow')} title={t('pages.story.title')} lead={t('pages.story.lead')} image="mountains-right" />

      <section className="shell py-24 lg:py-36">
        {blocks.map(([h, b], i) => (
          <article key={i} className="grid-cols-layout gap-y-6 border-t border-line py-12 lg:py-16">
            <p data-reveal className="col-span-4 font-alt text-sm font-bold tracking-[0.25em] text-primary md:col-span-2 lg:col-span-2">{String(i + 1).padStart(2, '0')}</p>
            <h2 data-reveal className="display col-span-4 text-5xl md:col-span-6 lg:col-span-4 lg:text-6xl">{t(`pages.story.${h}`)}</h2>
            <p data-reveal className="col-span-4 text-lg leading-relaxed text-silver/85 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8">{t(`pages.story.${b}`)}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="values-title" className="bg-deep py-24 lg:py-36">
        <div className="shell">
          <h2 id="values-title" data-reveal className="display text-[clamp(3rem,7vw,6rem)]">{t('pages.story.valuesTitle')}</h2>
          <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={i} data-reveal className="bg-surface p-8 transition-colors hover:bg-surface-hover lg:p-10">
                <span className="font-alt text-sm font-bold tracking-[0.25em] text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display mt-6 text-4xl">{v.title}</h3>
                <p className="mt-3 text-silver/75">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="manifest-title" className="grain relative isolate overflow-hidden py-28 lg:py-44">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-30">
          <Photo name="heritage-eagle" alt="" className="block size-full" imgClassName="size-full object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-kavkaz/80" />
        <div className="shell text-center">
          <h2 id="manifest-title" className="eyebrow justify-center">{t('pages.story.manifestoTitle')}</h2>
          <div className="mt-10 space-y-2">
            {manifesto.map((line, i) => (
              <p key={i} data-reveal className={`display text-[clamp(2.2rem,6vw,5rem)] ${i === manifesto.length - 1 ? 'text-primary' : ''}`}>{line}</p>
            ))}
          </div>
          <div data-reveal className="mt-16 flex justify-center"><Logo className="w-[220px]" /></div>
          <div data-reveal className="mt-12 flex justify-center"><Button to="/energy-collection">{t('hero.ctaPrimary')}</Button></div>
        </div>
      </section>
    </div>
  );
}
