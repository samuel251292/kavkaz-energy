import { Eyebrow } from './Eyebrow';
import { Photo } from './CanImage';

/** Editorial hero for sub pages. */
export function PageHero({ eyebrow, title, lead, image, imageAlt = '', children }: { eyebrow: string; title: string; lead?: string; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative isolate flex min-h-[72svh] items-end overflow-hidden pb-16 pt-[calc(var(--header-h)+4rem)] lg:min-h-[78svh] lg:pb-24">
      {image && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div data-parallax="0.25" className="absolute -inset-y-[12%] inset-x-0">
            <Photo name={image} alt={imageAlt} eager className="block size-full" imgClassName="size-full object-cover opacity-70" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-kavkaz)_8%,rgb(8_15_20/0.55)_55%,rgb(8_15_20/0.75))]" />
        </div>
      )}
      <div className="shell">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 data-reveal className="display mt-6 max-w-[14ch] text-[clamp(3.2rem,9vw,8.5rem)]">{title}</h1>
        {lead && <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-silver/85 md:text-xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
