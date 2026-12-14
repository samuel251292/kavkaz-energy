import { useTranslation } from 'react-i18next';
import { ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '../i18n';

export function LanguageSelect({ className = '', id = 'lang' }: { className?: string; id?: string }) {
  const { t, i18n } = useTranslation();
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <label htmlFor={id} className="sr-only">{t('nav.language')}</label>
      <Globe aria-hidden className="pointer-events-none absolute left-3 size-4 text-silver/70" />
      <select
        id={id}
        value={i18n.resolvedLanguage}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        className="min-h-11 cursor-pointer appearance-none border border-line bg-transparent py-2 pl-9 pr-8 font-alt text-sm font-semibold uppercase tracking-[0.15em] text-ice transition-colors hover:border-line-hover focus:border-primary"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code} title={l.label} className="bg-kavkaz text-ice">
            {l.short}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 size-4 text-silver/70" />
    </div>
  );
}
