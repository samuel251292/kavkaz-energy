import { useTranslation } from 'react-i18next';
import { Button } from '../components/Button';
import { usePageMeta } from '../lib/seo';
import { asset } from '../lib/asset';

export default function NotFound() {
  const { t } = useTranslation();
  usePageMeta('notFound');
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-[var(--header-h)]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${asset('/images/mountains-left.webp')})` }} />
      <div className="shell">
        <p className="display text-[clamp(6rem,20vw,16rem)] text-transparent [-webkit-text-stroke:1px_rgb(201_209_219/0.4)]">404</p>
        <h1 className="display text-[clamp(2.6rem,6vw,5rem)]">{t('pages.notFound.title')}</h1>
        <p className="mt-4 text-lg text-silver/80">{t('pages.notFound.lead')}</p>
        <div className="mt-10"><Button to="/">{t('pages.notFound.cta')}</Button></div>
      </div>
    </section>
  );
}
