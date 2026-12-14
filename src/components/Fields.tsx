import { Trans } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

const control =
  'w-full min-h-12 border border-line bg-deep/60 px-4 py-3 text-ice placeholder:text-muted transition-colors hover:border-silver-active focus:border-primary focus:outline-none disabled:bg-disabled disabled:text-disabled-text aria-[invalid=true]:border-error';

interface Base { label: string; error?: string; id: string; requiredMark?: boolean }

export function TextField({ label, error, id, requiredMark, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-alt text-sm font-semibold uppercase tracking-[0.14em] text-silver">
        {label}{requiredMark && <span aria-hidden className="text-primary"> *</span>}
      </label>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={control} {...rest} />
      {error && <p id={`${id}-err`} className="text-sm text-error">{error}</p>}
    </div>
  );
}

export function TextArea({ label, error, id, requiredMark, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-alt text-sm font-semibold uppercase tracking-[0.14em] text-silver">
        {label}{requiredMark && <span aria-hidden className="text-primary"> *</span>}
      </label>
      <textarea id={id} rows={5} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`${control} resize-y`} {...rest} />
      {error && <p id={`${id}-err`} className="text-sm text-error">{error}</p>}
    </div>
  );
}

export function SelectField({ label, error, id, requiredMark, options, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-alt text-sm font-semibold uppercase tracking-[0.14em] text-silver">
        {label}{requiredMark && <span aria-hidden className="text-primary"> *</span>}
      </label>
      <select id={id} aria-invalid={!!error} className={`${control} cursor-pointer`} {...rest}>
        {options.map((o) => <option key={o.value} value={o.value} className="bg-kavkaz">{o.label}</option>)}
      </select>
      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}

/** Unchecked-by-default consent checkbox with link to the privacy policy (GDPR). */
export function ConsentCheckbox({ id, i18nKey, checked, onChange, error }: { id: string; i18nKey: string; checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary"
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-silver/80">
          <Trans i18nKey={i18nKey} components={{ privacy: <Link to="/privacy" className="text-ice underline underline-offset-4 hover:text-primary" /> }} />
        </label>
      </div>
      {error && <p id={`${id}-err`} className="mt-2 text-sm text-error">{error}</p>}
    </div>
  );
}

export function FormStatus({ status, successText }: { status: string; successText: string }) {
  if (status === 'idle' || status === 'sending') return null;
  const map: Record<string, string> = { success: successText };
  return (
    <p role="status" className={`border-l-2 pl-4 text-sm ${status === 'success' ? 'border-success text-ice' : 'border-error text-silver'}`}>
      {map[status] ?? status}
    </p>
  );
}
