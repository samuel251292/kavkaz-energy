import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'outline' | 'ghost' | 'product';
const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 font-alt text-[0.95rem] font-bold uppercase tracking-[0.14em] transition-[color,background-color,border-color,transform] duration-500 ease-smooth active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100';
const variants: Record<Variant, string> = {
  primary: 'bg-primary text-deep hover:bg-primary-hover active:bg-primary-active disabled:bg-disabled disabled:text-disabled-text [clip-path:polygon(0_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%)]',
  outline: 'border border-silver text-silver hover:border-primary hover:text-primary active:border-primary-active active:text-primary-active disabled:border-line disabled:text-disabled-text',
  // Flavour CTA: uses the official edition colour set by accentStyle(product) on an ancestor.
  // Hover/active only lighten, so dark text keeps AA contrast in every state.
  product:
    'bg-[var(--product)] text-deep hover:bg-[color-mix(in_srgb,var(--product)_78%,white)] active:bg-[color-mix(in_srgb,var(--product)_90%,white)] focus-visible:outline-[var(--accent)] disabled:bg-disabled disabled:text-disabled-text [clip-path:polygon(0_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%)]',
  ghost: 'text-silver hover:bg-surface-hover hover:text-primary active:text-primary-active disabled:text-disabled-text',
};

interface Common { children: ReactNode; variant?: Variant; className?: string; arrow?: boolean }
type Props = Common & ({ to: string; href?: never; onClick?: never; type?: never } | { href: string; to?: never; onClick?: never; type?: never } | { onClick?: () => void; type?: 'button' | 'submit'; to?: never; href?: never; disabled?: boolean });

export function Button(props: Props) {
  const { children, variant = 'primary', className = '', arrow = true } = props;
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-1" />}
    </>
  );
  if ('to' in props && props.to) return <Link to={props.to} className={cls}>{inner}</Link>;
  if ('href' in props && props.href) return <a href={props.href} className={cls}>{inner}</a>;
  const p = props as { onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean };
  return <button type={p.type ?? 'button'} onClick={p.onClick} disabled={p.disabled} className={cls}>{inner}</button>;
}
