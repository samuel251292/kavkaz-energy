import { useTranslation } from 'react-i18next';
import { NewsletterForm } from '../../components/NewsletterForm';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';
import { asset } from '../../lib/asset';

export function NewsletterSection() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby="nl-title" className="relative isolate overflow-hidden border-t border-line bg-[linear-gradient(180deg,var(--color-deep)_0%,color-mix(in_srgb,var(--color-mountain)_55%,var(--color-deep))_100%)] py-28 lg:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.18] [mask-image:linear-gradient(to_bottom,transparent,#000_40%,transparent)]" style={{ backgroundImage: `url(${asset('/images/mountains-right.webp')})` }} />
      <div className="shell grid-cols-layout gap-y-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <Eyebrow>{t('newsletter.eyebrow')}</Eyebrow>
          <h2 id="nl-title" data-reveal className="display mt-6 text-[clamp(3rem,7.5vw,6.5rem)]">{t('newsletter.title')}</h2>
          <p data-reveal className="mt-5 text-lg text-silver/80">{t('newsletter.sub')}</p>
        </div>
        <div data-reveal className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end">
          <NewsletterForm idPrefix="home-nl" />
        </div>
      </div>
    </section>
  );
}
