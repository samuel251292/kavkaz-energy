import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { ConsentCheckbox } from './Fields';
import { isEmail, submitForm } from '../lib/forms';

export function NewsletterForm({ idPrefix = 'nl', compact = false }: { idPrefix?: string; compact?: boolean }) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; consent?: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'not-configured' | 'error'>('idle');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email)) next.email = t('forms.invalidEmail');
    if (!consent) next.consent = t('forms.consentRequired');
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('sending');
    const res = await submitForm('newsletter', { email, consent: true });
    setStatus(res);
    if (res === 'success') { setEmail(''); setConsent(false); }
  };

  const message =
    status === 'success' ? t('forms.newsletterSuccess') : status === 'not-configured' ? t('forms.notConfigured') : status === 'error' ? t('forms.error') : '';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <label htmlFor={`${idPrefix}-email`} className={compact ? 'sr-only' : 'mb-2 block font-alt text-sm font-semibold uppercase tracking-[0.14em] text-silver'}>
          {t('newsletter.label')}
        </label>
        <div className="flex">
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('newsletter.placeholder')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className="min-h-12 w-full min-w-0 border border-r-0 border-line bg-deep/60 px-4 text-ice placeholder:text-muted/70 focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 bg-primary px-5 font-alt font-bold uppercase tracking-[0.14em] text-deep transition-colors hover:bg-primary-hover active:bg-primary-active disabled:bg-disabled disabled:text-disabled-text"
          >
            <span className={compact ? 'sr-only' : 'hidden sm:inline'}>{status === 'sending' ? t('forms.sending') : t('newsletter.submit')}</span>
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
        {errors.email && <p id={`${idPrefix}-email-err`} className="mt-2 text-sm text-error">{errors.email}</p>}
      </div>
      <ConsentCheckbox id={`${idPrefix}-consent`} i18nKey="newsletter.consent" checked={consent} onChange={setConsent} error={errors.consent} />
      <div aria-live="polite">
        {message && (
          <p role="status" className={`border-l-2 pl-4 text-sm ${status === 'success' ? 'border-success text-ice' : 'border-error text-silver'}`}>{message}</p>
        )}
      </div>
    </form>
  );
}
