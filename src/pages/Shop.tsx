import { useTranslation } from 'react-i18next';
import { products } from '../data/products';
import { CanImage } from '../components/CanImage';
import { Button } from '../components/Button';
import { NewsletterForm } from '../components/NewsletterForm';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

/** Honest coming-soon state — prepared for a later e-commerce integration, no fake checkout. */
export default function Shop() {
  const { t } = useTranslation();
  usePageMeta('shop');
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="grain relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_80%,color-mix(in_srgb,var(--color-primary)_12%,transparent),transparent_70%)]" />
      <section className="shell grid-cols-layout min-h-svh items-center gap-y-12 pb-24 pt-[calc(var(--header-h)+4rem)]">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <p data-reveal className="eyebrow">{t('pages.shop.eyebrow')}</p>
          <h1 data-reveal className="display mt-6 text-[clamp(3.4rem,9vw,8rem)]">{t('pages.shop.title')}</h1>
          <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-silver/85">{t('pages.shop.lead')}</p>
          <p data-reveal className="mt-6 inline-flex items-center gap-3 border border-primary/50 px-4 py-2 font-alt text-sm font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-primary" />{t('pages.shop.status')}
          </p>
          <div data-reveal className="mt-10 max-w-md"><NewsletterForm idPrefix="shop-nl" /></div>
          <div data-reveal className="mt-8"><Button to="/energy-collection" variant="outline">{t('pages.shop.browse')}</Button></div>
        </div>
        <div aria-hidden className="col-span-4 md:col-span-8 lg:col-span-6 flex items-end justify-center gap-0 lg:col-start-7">
          {products.slice(0, 5).map((p, i) => (
            <div key={p.slug} className="-mx-1" style={{ transform: `translateY(${Math.abs(i - 2) * 18}px)`, zIndex: 5 - Math.abs(i - 2) }}>
              <CanImage slug={p.slug} alt="" className="w-[17vw] max-w-[110px] drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
