import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

const EVENT = 'kavkaz:cookie-settings';
export const openCookieSettings = () => window.dispatchEvent(new Event(EVENT));

/** Transparent cookie information: the site sets no tracking cookies, so there is nothing to opt into. */
export function CookieDialog() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = () => ref.current?.showModal();
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="cookie-title"
      className="m-auto w-[min(92vw,520px)] border border-line bg-kavkaz p-0 text-ice backdrop:bg-deep/80 backdrop:backdrop-blur-sm"
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
    >
      <div className="p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-title" className="display text-3xl">{t('cookie.title')}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label={t('cookie.close')} className="inline-flex size-11 items-center justify-center text-silver hover:text-primary">
            <X className="size-5" />
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-silver/80">{t('cookie.body')}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          <div className="flex items-start justify-between gap-4 py-4">
            <div><dt className="font-semibold">{t('cookie.necessary')}</dt><dd className="mt-1 text-sm text-silver/70">{t('cookie.necessaryBody')}</dd></div>
            <span className="mt-1 text-xs uppercase tracking-widest text-primary" aria-hidden>✓</span>
          </div>
          <div className="flex items-start justify-between gap-4 py-4">
            <div><dt className="font-semibold">{t('cookie.analytics')}</dt><dd className="mt-1 text-sm text-silver/70">{t('cookie.analyticsBody')}</dd></div>
            <span className="mt-1 text-xs uppercase tracking-widest text-muted">—</span>
          </div>
        </dl>
        <button type="button" onClick={() => ref.current?.close()} className="mt-6 min-h-12 w-full bg-primary font-alt font-bold uppercase tracking-[0.14em] text-deep hover:bg-primary-hover active:bg-primary-active disabled:bg-disabled disabled:text-disabled-text">
          {t('cookie.close')}
        </button>
      </div>
    </dialog>
  );
}
