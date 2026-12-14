import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { scrollToElement } from '../lib/motion';

export interface SectionNavItem {
  /** id of the section's heading (the section is found via aria-labelledby) or of the section itself */
  target: string;
  /** key under `sectionNav.*` */
  label: string;
}

const findSection = (target: string) =>
  document.querySelector<HTMLElement>(`[aria-labelledby="${target}"]`) ?? document.getElementById(target);

/**
 * Vertical dot navigation on the right edge (from xl, where the gutter leaves room): one dot per section, the active one
 * highlighted, its name shown on hover or keyboard focus. Clicking scrolls smoothly to the section.
 */
export function SectionNav({ items }: { items: SectionNavItem[] }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.innerHeight * 0.45;
      let current = 0;
      items.forEach((item, i) => {
        const el = findSection(item.target);
        if (el && el.getBoundingClientRect().top <= probe) current = i;
      });
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [items]);

  // Portal to <body>: the page wrapper is transformed during route transitions, which would
  // otherwise turn `position: fixed` into positioning relative to that wrapper.
  return createPortal(
    <nav aria-label={t('sectionNav.label')} className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 motion-safe:animate-[fadeIn_1.2s_var(--ease-smooth)_0.6s_both] xl:block">
      <ol className="relative flex flex-col items-center">
        <span aria-hidden className="absolute inset-y-3.5 left-1/2 w-px -translate-x-1/2 bg-line" />
        {items.map((item, i) => {
          const isActive = i === active;
          const name = t(`sectionNav.${item.label}`);
          return (
            <li key={item.target} className="relative">
              <a
                href={`#${item.target}`}
                aria-current={isActive ? 'location' : undefined}
                aria-label={name}
                onClick={(e) => {
                  const el = findSection(item.target);
                  if (!el) return;
                  e.preventDefault();
                  scrollToElement(el);
                }}
                className="group relative flex size-7 items-center justify-center"
              >
                <span
                  aria-hidden
                  className={`block rounded-full border transition-[width,height,background-color,border-color] duration-500 ease-smooth ${
                    isActive
                      ? 'size-2.5 border-primary bg-primary'
                      : 'size-2 border-silver-active bg-kavkaz group-hover:border-primary group-focus-visible:border-primary'
                  }`}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-full mr-2 whitespace-nowrap border border-line bg-kavkaz/90 px-2.5 py-1 font-alt text-xs font-semibold uppercase tracking-[0.18em] text-silver opacity-0 backdrop-blur-md transition-[opacity,transform] duration-500 ease-smooth translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {name}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>,
    document.body,
  );
}
