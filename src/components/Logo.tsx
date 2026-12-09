import { asset } from '../lib/asset';
/** The confirmed KAVKAZ master logo (transparent background). Never altered or recoloured. */
export function Logo({ className = '', alt = 'KAVKAZ ENERGY', eager = false }: { className?: string; alt?: string; eager?: boolean }) {
  return (
    <img
      src={asset('/brand/kavkaz-logo-480.webp')}
      srcSet={`${asset('/brand/kavkaz-logo-480.webp')} 480w, ${asset('/brand/kavkaz-logo.webp')} 1293w`}
      sizes="(min-width: 1024px) 220px, 160px"
      width={1293}
      height={919}
      alt={alt}
      className={`h-auto select-none ${className}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}
