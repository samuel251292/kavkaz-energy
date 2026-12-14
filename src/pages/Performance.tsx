import { useTranslation } from 'react-i18next';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/CanImage';
import { Button } from '../components/Button';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

const IMAGES = ['sport', 'mindset', 'lifestyle', 'nature'];
// The photos carry their own label on the left; keep it fully in frame.
const POSITION: Record<string, string> = { lifestyle: 'object-left', nature: 'object-left' };

export default function Performance() {
  const { t } = useTranslation();
  usePageMeta('performance');
  const ref = useReveal<HTMLDivElement>();
  const sections = t('pages.performance.sections', { returnObjects: true }) as { title: string; body: string }[];
  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.performance.eyebrow')} title={t('pages.performance.title')} lead={t('pages.performance.lead')} image="sport" imageAlt={t('performance.imageAlt')} />
      <section className="shell py-24 lg:py-36">
        <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.title} className="flex flex-col">
              <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden">
                <Photo name={IMAGES[i]} alt="" className="block size-full" imgClassName={`size-full object-cover ${POSITION[IMAGES[i]] ?? 'object-center'} transition-transform duration-1000 hover:scale-105`} />
              </div>
              <p data-reveal className="mt-6 font-alt text-sm font-bold tracking-[0.25em] text-gold">{String(i + 1).padStart(2, '0')}</p>
              <h2 data-reveal className="display mt-3 text-5xl">{s.title}</h2>
              <p data-reveal className="mt-4 max-w-md text-lg leading-relaxed text-silver/85">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-t border-line bg-deep py-24 lg:py-32">
        <div className="shell grid-cols-layout gap-y-8">
          <h2 data-reveal className="display col-span-4 text-[clamp(2.8rem,6vw,5rem)] md:col-span-8 lg:col-span-6">{t('pages.performance.futureTitle')}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <p data-reveal className="text-lg leading-relaxed text-silver/85">{t('pages.performance.future')}</p>
            <div data-reveal className="mt-8"><Button to="/contact?topic=business">{t('pages.performance.futureCta')}</Button></div>
          </div>
        </div>
      </section>
    </div>
  );
}
