import { useTranslation } from 'react-i18next';
import { Building2, Dumbbell, Fuel, Globe2, ShoppingCart, Swords, UtensilsCrossed } from 'lucide-react';
import { Button } from '../../components/Button';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';

export const CHANNEL_ICONS = [ShoppingCart, Fuel, Dumbbell, Swords, UtensilsCrossed, Building2, Globe2];

export function Partners() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const channels = t('partners.channels', { returnObjects: true }) as string[];
  return (
    <section ref={ref} aria-labelledby="partners-title" className="relative bg-kavkaz py-28 lg:py-40">
      <div className="shell grid-cols-layout gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <Eyebrow>{t('partners.eyebrow')}</Eyebrow>
          <h2 id="partners-title" data-reveal className="display mt-6 text-[clamp(3rem,7vw,6rem)]">{t('partners.title')}</h2>
          <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-silver/85">{t('partners.lead')}</p>
          <div data-reveal className="mt-10"><Button to="/partnerships">{t('partners.cta')}</Button></div>
        </div>
        <ul className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {channels.map((c, i) => {
            const Icon = CHANNEL_ICONS[i] ?? Globe2;
            return (
              <li key={i} data-reveal className="group flex items-center gap-5 border-t border-line py-5 last:border-b">
                <span className="w-8 font-alt text-sm font-bold tracking-[0.2em] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <Icon aria-hidden strokeWidth={1.4} className="size-6 text-primary" />
                <span className="display text-[clamp(1.6rem,3vw,2.4rem)] transition-transform duration-500 ease-smooth group-hover:translate-x-2">{c}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
