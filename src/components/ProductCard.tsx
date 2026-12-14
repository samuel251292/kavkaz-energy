import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { accentStyle, type Product } from '../data/products';
import { CanImage } from './CanImage';

export function ProductCard({ product }: { product: Product }) {
  const { t } = useTranslation();
  const name = t(`products.${product.slug}.name`);
  return (
    <Link
      to={`/energy-collection/${product.slug}`}
      style={accentStyle(product)}
      className="group relative flex flex-col overflow-hidden border-t border-line pt-6 outline-none"
    >
      <div className="relative flex aspect-[3/4] items-end justify-center overflow-hidden bg-[linear-gradient(180deg,transparent,var(--accent-deep))]">
        <div aria-hidden className="absolute bottom-0 h-1/2 w-3/4 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-80 group-focus-visible:opacity-80" style={{ background: product.accent }} />
        <CanImage slug={product.slug} alt={name} className="relative mb-[-4%] w-[42%] transition-transform duration-700 ease-smooth group-hover:-translate-y-3 group-hover:rotate-[-2deg] drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]" />
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <p className="font-alt text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: product.accent }}>{t(`families.${product.family}`)}</p>
          <h3 className="display mt-2 text-3xl transition-colors group-hover:text-primary group-focus-visible:text-primary">{name}</h3>
          <p className="mt-1 text-sm text-silver/70">{t(`products.${product.slug}.short`)}</p>
        </div>
        <ArrowUpRight aria-hidden className="mt-1 size-6 shrink-0 text-silver/50 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
      </div>
      <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-smooth group-hover:scale-x-100 group-focus-visible:scale-x-100" style={{ background: product.accent }} />
    </Link>
  );
}
