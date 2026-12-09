import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ConsentCheckbox, SelectField, TextArea, TextField } from './Fields';
import { Button } from './Button';
import { isEmail, submitForm } from '../lib/forms';

type Status = 'idle' | 'sending' | 'success' | 'not-configured' | 'error';

interface Props {
  kind: 'contact' | 'partner';
  topic?: string;
  topics?: { value: string; label: string }[];
  channels?: string[];
}

export function ContactForm({ kind, topic, topics, channels }: Props) {
  const { t } = useTranslation();
  const [values, setValues] = useState<Record<string, string>>({ topic: topic ?? topics?.[0]?.value ?? '', channel: channels?.[0] ?? '' });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const set = (k: string) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const currentTopic = topic ?? values.topic;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const req = kind === 'partner' ? ['name', 'company', 'country', 'email', 'message'] : ['name', 'email', 'message'];
    const next: Record<string, string> = {};
    req.forEach((k) => { if (!values[k]?.trim()) next[k] = t('forms.fieldRequired'); });
    if (values.email && !isEmail(values.email)) next.email = t('forms.invalidEmail');
    if (!consent) next.consent = t('forms.consentRequired');
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${kind}-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    const res = await submitForm(kind, { ...values, topic: currentTopic, consent: true });
    setStatus(res);
  };

  const msg = status === 'success' ? t('forms.success') : status === 'not-configured' ? t('forms.notConfigured') : status === 'error' ? t('forms.error') : '';
  const id = (k: string) => `${kind}-${k}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 md:grid-cols-2">
      <TextField id={id('name')} label={t('forms.name')} requiredMark autoComplete="name" value={values.name ?? ''} onChange={set('name')} error={errors.name} />
      <TextField id={id('email')} type="email" label={t('forms.email')} requiredMark autoComplete="email" value={values.email ?? ''} onChange={set('email')} error={errors.email} />
      {kind === 'partner' && (
        <>
          <TextField id={id('company')} label={t('forms.company')} requiredMark autoComplete="organization" value={values.company ?? ''} onChange={set('company')} error={errors.company} />
          <TextField id={id('country')} label={t('forms.country')} requiredMark autoComplete="country-name" value={values.country ?? ''} onChange={set('country')} error={errors.country} />
          <SelectField id={id('channel')} label={t('pages.partnerships.channel')} value={values.channel} onChange={set('channel')} options={(channels ?? []).map((c) => ({ value: c, label: c }))} />
          <TextField id={id('volume')} label={t('pages.partnerships.volume')} value={values.volume ?? ''} onChange={set('volume')} />
          <TextField id={id('phone')} type="tel" label={t('forms.phone')} autoComplete="tel" value={values.phone ?? ''} onChange={set('phone')} />
        </>
      )}
      {kind === 'contact' && topics && !topic && (
        <SelectField id={id('topic')} label={t('forms.topic')} value={values.topic} onChange={set('topic')} options={topics} />
      )}
      <div className="md:col-span-2">
        <TextArea id={id('message')} label={t('forms.message')} requiredMark value={values.message ?? ''} onChange={set('message')} error={errors.message} />
      </div>
      <div className="md:col-span-2">
        <ConsentCheckbox id={id('consent')} i18nKey="forms.privacyConsent" checked={consent} onChange={setConsent} error={errors.consent} />
      </div>
      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center">
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t('forms.sending') : kind === 'partner' ? t('pages.partnerships.submit') : t('forms.send')}
        </Button>
        <div aria-live="polite">
          {msg && <p role="status" className={`border-l-2 pl-4 text-sm ${status === 'success' ? 'border-gold text-energy' : 'border-[#ff6b6b] text-silver'}`}>{msg}</p>}
        </div>
      </div>
    </form>
  );
}
