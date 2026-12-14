import { useTranslation } from 'react-i18next';
import { usePageMeta } from '../lib/seo';

/** Imprint & privacy shells. Final legal text must be supplied by the operating company. */
export default function Legal({ kind }: { kind: 'imprint' | 'privacy' }) {
  const { t } = useTranslation();
  usePageMeta(kind);
  const list = t(kind === 'imprint' ? 'pages.imprint.fields' : 'pages.privacy.summary', { returnObjects: true }) as string[];
  return (
    <section className="shell min-h-[80svh] pb-24 pt-[calc(var(--header-h)+5rem)]">
      <h1 className="display text-[clamp(3rem,8vw,6rem)]">{t(`pages.${kind}.title`)}</h1>
      <p role="note" className="mt-8 max-w-2xl border-l-2 border-primary pl-5 text-lg text-silver/85">{t(`pages.${kind}.notice`)}</p>
      {kind === 'privacy' && <h2 className="display mt-14 text-3xl">{t('pages.privacy.summaryTitle')}</h2>}
      <ul className="mt-8 max-w-2xl border-t border-line">
        {list.map((x, i) => <li key={i} className="border-b border-line py-4 text-silver/80">{x}</li>)}
      </ul>
    </section>
  );
}
