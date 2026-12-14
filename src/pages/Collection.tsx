import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { products, families, type FlavourFamily } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PageHero } from '../components/PageHero';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

export default function Collection() {
  const { t } = useTranslation();
  usePageMeta('collection');
  const [params, setParams] = useSearchParams();
  const filter = (params.get('family') as FlavourFamily | null) ?? null;
  const list = useMemo(() => (filter ? products.filter((p) => p.family === filter) : products), [filter]);
  const ref = useReveal<HTMLDivElement>([filter]);

  const setFilter = (f: FlavourFamily | null) => setParams(f ? { family: f } : {}, { replace: true, preventScrollReset: true });

  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.collection.eyebrow')} title={t('pages.collection.title')} lead={t('pages.collection.lead')} image="lineup-full" />
      <section className="shell pb-28 lg:pb-40">
        <div className="sticky top-[var(--header-h)] z-20 -mx-[var(--gutter)] mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line bg-kavkaz/90 px-[var(--gutter)] py-4 backdrop-blur-lg">
          <div role="group" aria-label={t('pages.collection.filterLabel')} className="flex flex-wrap gap-2">
            {[null, ...families].map((f) => (
              <button
                key={f ?? 'all'}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-11 border px-4 font-alt text-sm font-bold uppercase tracking-[0.14em] transition-colors ${
                  filter === f ? 'border-primary bg-primary text-deep' : 'border-line text-silver hover:border-line-hover hover:text-primary'
                }`}
              >
                {f ? t(`families.${f}`) : t('common.all')}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="font-alt text-sm uppercase tracking-[0.2em] text-muted">{t('pages.collection.count', { count: list.length })}</p>
        </div>
        {list.length ? (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-14 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <li key={p.slug} data-reveal><ProductCard product={p} /></li>)}
          </ul>
        ) : (
          <p>{t('pages.collection.empty')}</p>
        )}
      </section>
    </div>
  );
}
