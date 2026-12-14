import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { accentStyle, getProduct, products } from '../data/products';
import { CanImage, Photo } from '../components/CanImage';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta, siteUrl } from '../lib/seo';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFound />;
  return <Detail key={product.slug} slug={product.slug} />;
}

function Detail({ slug }: { slug: string }) {
  const { t } = useTranslation();
  const p = getProduct(slug)!;
  const name = t(`products.${slug}.name`);
  const native = t(`products.${slug}.native`, { defaultValue: '' });
  const profile = t(`products.${slug}.profile`, { returnObjects: true }) as string[];
  const ref = useReveal<HTMLDivElement>([slug]);
  const idx = products.findIndex((x) => x.slug === slug);
  const more = [1, 2, 3, 4].map((o) => products[(idx + o) % products.length]);

  usePageMeta('collection', {
    title: `${name} Edition — KAVKAZ ENERGY`,
    description: t(`products.${slug}.description`),
    image: `/products/${slug}@2x.webp`,
    // Only confirmed facts: no price, offers, nutrition or ratings.
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Product',
      name: `KAVKAZ ENERGY ${name} Edition`,
      brand: { '@type': 'Brand', name: 'KAVKAZ ENERGY' },
      image: `${siteUrl}/products/${slug}@2x.webp`,
      description: t(`products.${slug}.description`),
    },
  });

  const info: [string, string][] = [
    [t('pages.product.canSize'), p.canSizeMl ? `${p.canSizeMl} ml` : t('common.toBeConfirmed')],
    [t('pages.product.ingredients'), p.ingredients ?? t('common.toBeConfirmed')],
    [t('pages.product.nutrition'), p.nutrition ?? t('common.toBeConfirmed')],
    [t('pages.product.availability'), p.available ? '' : t('common.comingSoon')],
  ];

  return (
    <div ref={ref} style={accentStyle(p)}>
      <section className="grain relative isolate overflow-hidden pt-[var(--header-h)]">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse 50% 60% at 68% 50%, rgb(${p.accentRgb} / 0.3), transparent 70%), linear-gradient(180deg, var(--color-deep), ${p.accentDeep} 70%, var(--color-kavkaz))` }} />
        <div className="shell grid-cols-layout min-h-[calc(100svh-var(--header-h))] items-center gap-y-10 py-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 max-lg:order-2">
            <Link to="/energy-collection" className="inline-flex min-h-11 items-center gap-2 font-alt text-sm font-bold uppercase tracking-[0.16em] text-silver/80 hover:text-primary">
              <ArrowLeft className="size-4" /> {t('pages.product.back')}
            </Link>
            <p data-reveal className="eyebrow mt-8" style={{ color: p.accent }}>{t(`families.${p.family}`)} · {t('common.edition')}</p>
            <h1 data-reveal className="display mt-4 text-[clamp(3.6rem,11vw,9rem)]">{name}</h1>
            {native && native.toLowerCase() !== name.toLowerCase() && <p data-reveal lang="ru" className="display mt-2 text-4xl" style={{ color: p.accent }}>{native}</p>}
            <p data-reveal className="mt-6 max-w-lg text-xl leading-relaxed text-silver/90">{t(`products.${slug}.description`)}</p>
            <div data-reveal className="mt-10">
              <h2 className="eyebrow">{t('pages.product.profile')}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.map((x, i) => <li key={i} className="border px-4 py-2 font-alt text-sm font-semibold uppercase tracking-[0.14em]" style={{ borderColor: `rgb(${p.accentRgb} / 0.5)` }}>{x}</li>)}
              </ul>
            </div>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <span className="inline-flex min-h-12 items-center border border-primary/60 px-5 font-alt font-bold uppercase tracking-[0.14em] text-primary">{t('common.comingSoon')}</span>
              <Button to="/shop" variant="outline">{t('pages.product.notifyCta')}</Button>
            </div>
          </div>
          <div className="relative col-span-4 flex justify-center md:col-span-8 lg:col-span-5 lg:col-start-8 max-lg:order-1">
            <div aria-hidden className="absolute size-[70%] rounded-full blur-[90px]" style={{ background: `rgb(${p.accentRgb} / 0.35)` }} />
            <div className="relative motion-safe:[animation:float_8s_ease-in-out_infinite]">
              <CanImage slug={slug} eager alt={`KAVKAZ ENERGY ${name} Edition`} className="w-[min(36vw,150px)] drop-shadow-[0_50px_60px_rgba(0,0,0,0.7)] lg:w-[min(14vw,210px)]" />
            </div>
          </div>
        </div>
      </section>

      <section className="shell grid-cols-layout gap-y-12 py-24 lg:py-32">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 data-reveal className="display text-5xl">{t('pages.product.info')}</h2>
          <p data-reveal className="mt-4 text-silver/70">{t('pages.product.infoNote')}</p>
        </div>
        <dl className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {info.map(([k, v], i) => (
            <div key={i} data-reveal className="grid grid-cols-2 gap-4 border-t border-line py-5 last:border-b">
              <dt className="font-alt font-semibold uppercase tracking-[0.16em] text-silver/80">{k}</dt>
              <dd className="text-right text-silver/70">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="gallery-title" className="shell pb-24 lg:pb-32">
        <h2 id="gallery-title" data-reveal className="display text-5xl">{t('pages.product.gallery')}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_2fr]">
          <div data-reveal="mask" className="flex aspect-[4/5] items-center justify-center md:aspect-auto" style={{ background: `linear-gradient(160deg, ${p.accentDeep}, var(--color-deep))` }}>
            <CanImage slug={slug} alt={`KAVKAZ ENERGY ${name} Edition`} className="w-[34%] -rotate-6" />
          </div>
          <div data-reveal="mask" className="overflow-hidden">
            <Photo name="lineup-full" alt={t('pages.product.galleryAlt', { name })} className="block" imgClassName="w-full h-auto" />
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="border-t border-line bg-deep py-24 lg:py-32">
        <div className="shell">
          <h2 id="more-title" data-reveal className="display text-5xl">{t('pages.product.more')}</h2>
          <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 xs:grid-cols-2 lg:grid-cols-4">
            {more.map((m) => <li key={m.slug} data-reveal><ProductCard product={m} /></li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
