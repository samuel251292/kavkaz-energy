import { productImage } from '../data/products';
import { asset } from '../lib/asset';

interface Props {
  slug: string;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}

/** Official can cut-out from the supplied product line-up, served as AVIF/WebP at 1x/2x. */
export function CanImage({ slug, alt, className = '', eager = false }: Props) {
  const img = productImage(slug);
  return (
    <picture>
      <source type="image/avif" srcSet={img.avif} />
      <source type="image/webp" srcSet={img.webp} />
      <img
        src={img.src}
        width={img.width}
        height={img.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        draggable={false}
        className={`h-auto select-none ${className}`}
      />
    </picture>
  );
}

/** Editorial photo with AVIF + WebP sources. */
export function Photo({ name, alt, className = '', eager = false, imgClassName = '' }: { name: string; alt: string; className?: string; eager?: boolean; imgClassName?: string }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={asset(`/images/${name}.avif`)} />
      <img src={asset(`/images/${name}.webp`)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={imgClassName} draggable={false} />
    </picture>
  );
}
