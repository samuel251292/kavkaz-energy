import { useTranslation } from 'react-i18next';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/CanImage';
import { Button } from '../components/Button';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

const IMAGES = ['mountains-left', 'heritage-eagle', 'mountains-mobile', 'nature'];

export default function Heritage() {
  const { t } = useTranslation();
  usePageMeta('heritage');
  const ref = useReveal<HTMLDivElement>();
  const sections = t('pages.heritage.sections', { returnObjects: true }) as { title: string; body: string }[];
  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.heritage.eyebrow')} title={t('pages.heritage.title')} lead={t('pages.heritage.lead')} image="heritage-eagle" imageAlt={t('heritage.imageAlt')} />
      <section className="shell space-y-24 py-24 lg:space-y-40 lg:py-40">
        {sections.map((s, i) => (
          <article key={s.title} className="grid-cols-layout items-center gap-y-8">
            <div data-reveal="mask" className={`relative col-span-4 aspect-[16/10] overflow-hidden md:col-span-8 lg:col-span-7 ${i % 2 ? 'lg:order-2 lg:col-start-6' : ''}`}>
              <div data-parallax="0.18" className="absolute -inset-y-[12%] inset-x-0">
                <Photo name={IMAGES[i % IMAGES.length]} alt="" className="block size-full" imgClassName="size-full object-cover" />
              </div>
            </div>
            <div className={`col-span-4 md:col-span-6 lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
              <p data-reveal className="font-alt text-sm font-bold tracking-[0.25em] text-gold">{String(i + 1).padStart(2, '0')}</p>
              <h2 data-reveal className="display mt-4 text-[clamp(2.6rem,5vw,4.5rem)]">{s.title}</h2>
              <p data-reveal className="mt-5 text-lg leading-relaxed text-silver/85">{s.body}</p>
            </div>
          </article>
        ))}
        <div data-reveal className="flex justify-center"><Button to="/energy-collection/tarchun">{t('featured.cta')}</Button></div>
      </section>
    </div>
  );
}
