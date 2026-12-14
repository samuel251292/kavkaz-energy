import { useTranslation } from 'react-i18next';
import { PageHero } from '../components/PageHero';
import { ContactForm } from '../components/ContactForm';
import { CHANNEL_ICONS } from '../sections/home/Partners';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

export default function Partnerships() {
  const { t } = useTranslation();
  usePageMeta('partnerships');
  const ref = useReveal<HTMLDivElement>();
  const why = t('pages.partnerships.why', { returnObjects: true }) as { title: string; body: string }[];
  const channels = t('partners.channels', { returnObjects: true }) as string[];
  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.partnerships.eyebrow')} title={t('pages.partnerships.title')} lead={t('pages.partnerships.lead')} image="lineup-full" />
      <section className="shell py-24 lg:py-32">
        <h2 data-reveal className="display text-[clamp(2.8rem,6vw,5rem)]">{t('pages.partnerships.whyTitle')}</h2>
        <ul className="mt-12 grid gap-px bg-line md:grid-cols-3">
          {why.map((w, i) => (
            <li key={i} data-reveal className="bg-surface p-8 transition-colors hover:bg-surface-hover">
              <span className="font-alt text-sm font-bold tracking-[0.25em] text-primary">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display mt-5 text-3xl">{w.title}</h3>
              <p className="mt-3 text-silver/75">{w.body}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-16 flex flex-wrap gap-3">
          {channels.map((c, i) => {
            const Icon = CHANNEL_ICONS[i];
            return (
              <li key={i} data-reveal className="flex items-center gap-3 border border-line px-4 py-3 text-silver">
                <Icon aria-hidden strokeWidth={1.4} className="size-5 text-primary" /> {c}
              </li>
            );
          })}
        </ul>
      </section>
      <section id="partner-form" aria-labelledby="pf-title" className="border-t border-line bg-deep py-24 lg:py-32">
        <div className="shell grid-cols-layout gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="pf-title" data-reveal className="display text-[clamp(2.8rem,5vw,4.5rem)]">{t('pages.partnerships.formTitle')}</h2>
            <p data-reveal className="mt-4 text-silver/80">{t('pages.partnerships.formLead')}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <ContactForm kind="partner" channels={channels} />
          </div>
        </div>
      </section>
    </div>
  );
}
