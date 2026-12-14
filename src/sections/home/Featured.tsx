import { useTranslation } from 'react-i18next';
import { CanImage } from '../../components/CanImage';
import { Button } from '../../components/Button';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';
import { accentStyle, getProduct } from '../../data/products';

const tarchun = getProduct('tarchun')!;

export function Featured() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const tags = t('featured.tags', { returnObjects: true }) as string[];
  return (
    <section ref={ref} aria-labelledby="featured-title" style={accentStyle(tarchun)} className="grain relative isolate overflow-hidden bg-deep py-28 lg:py-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_70%_50%,rgb(var(--accent-rgb)/0.22),transparent_70%),linear-gradient(135deg,var(--color-deep),var(--accent-deep)_55%,var(--color-deep))]" />
      <div aria-hidden data-parallax="0.5" className="absolute right-[-5%] top-[10%] -z-10 select-none">
        <span className="display block text-[clamp(8rem,26vw,26rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--accent-rgb)/0.3)]">{t('featured.native')}</span>
      </div>
      <div className="shell grid-cols-layout items-center gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <Eyebrow className="!text-[color:var(--accent)]">{t('featured.eyebrow')}</Eyebrow>
          <h2 id="featured-title" data-reveal className="display mt-6 text-[clamp(3.4rem,9vw,8rem)]">{t('featured.title')}</h2>
          <p data-reveal className="mt-8 font-alt text-2xl font-bold uppercase tracking-[0.18em] text-[color:var(--accent)]">
            {t('featured.name')} · <span lang="ru">{t('featured.native')}</span>
          </p>
          <p data-reveal className="mt-5 max-w-lg text-lg leading-relaxed text-silver/85">{t('featured.body')}</p>
          <ul data-reveal className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <li key={i} className="border border-[color:rgb(var(--accent-rgb)/0.45)] px-4 py-2 font-alt text-sm font-semibold uppercase tracking-[0.16em] text-ice">{tag}</li>
            ))}
          </ul>
          <div data-reveal className="mt-10"><Button variant="product" to="/energy-collection/tarchun">{t('featured.cta')}</Button></div>
        </div>
        <div className="relative col-span-4 flex justify-center md:col-span-8 lg:col-span-5 lg:col-start-8">
          <div aria-hidden className="absolute size-[80%] rounded-full bg-[color:rgb(var(--accent-rgb)/0.2)] blur-[100px]" />
          <div data-parallax="-0.25" className="relative">
            <CanImage slug="tarchun" alt={`${t('featured.name')} — ${t('featured.native')}`} className="w-[min(40vw,170px)] rotate-[4deg] drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] lg:w-[min(13vw,190px)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
