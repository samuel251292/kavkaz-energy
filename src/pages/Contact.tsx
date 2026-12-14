import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Briefcase, MessageSquare, Newspaper } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ContactForm } from '../components/ContactForm';
import { useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../lib/seo';

const TOPICS = [
  { key: 'general', Icon: MessageSquare },
  { key: 'business', Icon: Briefcase },
  { key: 'press', Icon: Newspaper },
] as const;

export default function Contact() {
  const { t } = useTranslation();
  usePageMeta('contact');
  const ref = useReveal<HTMLDivElement>();
  const [params, setParams] = useSearchParams();
  const topic = TOPICS.some((x) => x.key === params.get('topic')) ? (params.get('topic') as string) : 'general';

  return (
    <div ref={ref}>
      <PageHero eyebrow={t('pages.contact.eyebrow')} title={t('pages.contact.title')} lead={t('pages.contact.lead')} image="mountains-left" />
      <section className="shell grid-cols-layout gap-y-12 py-20 lg:py-28">
        <div role="radiogroup" aria-label={t('forms.topic')} className="col-span-4 flex flex-col gap-3 md:col-span-8 lg:col-span-4">
          {TOPICS.map(({ key, Icon }) => {
            const active = topic === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setParams({ topic: key }, { replace: true, preventScrollReset: true })}
                className={`flex items-start gap-4 border p-5 text-left transition-colors ${active ? 'border-primary bg-primary/[0.06]' : 'border-line hover:border-line-hover'}`}
              >
                <Icon aria-hidden strokeWidth={1.4} className={`mt-1 size-6 shrink-0 ${active ? 'text-primary' : 'text-silver/60'}`} />
                <span>
                  <span className="display block text-2xl">{t(`pages.contact.topics.${key}`)}</span>
                  <span className="mt-1 block text-sm text-silver/70">{t(`pages.contact.topicBodies.${key}`)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <h2 className="display mb-8 text-4xl">{t(`pages.contact.topics.${topic}`)}</h2>
          <ContactForm key={topic} kind="contact" topic={topic} />
        </div>
      </section>
    </div>
  );
}
