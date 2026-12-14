import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSelect } from './LanguageSelect';
import { NAV_ITEMS } from './nav';
import { lockScroll } from '../lib/motion';

export function Header() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const menu = menuRef.current;
    // wait one frame so the menu is no longer inert/hidden before moving focus into it
    const focusId = window.setTimeout(() => menu?.querySelector<HTMLElement>("a, button, select")?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === 'Tab' && menu) {
        const f = [toggleRef.current!, ...Array.from(menu.querySelectorAll<HTMLElement>('a, button, select'))];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { window.clearTimeout(focusId); document.removeEventListener('keydown', onKey); lockScroll(false); };
  }, [open]);

  const solid = scrolled || open;
  // header bar background + menu icon cross-fade use the shared smooth curve

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-smooth ${
        solid ? 'border-b border-line bg-kavkaz/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link to="/" aria-label={t('nav.home_aria')} className="relative z-10 shrink-0">
          <Logo alt="" eager className="w-[80px] motion-safe:animate-[logoReveal_1.6s_var(--ease-smooth)_both] lg:w-[96px]" />
        </Link>

        <nav aria-label={t('nav.main')} className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-11 items-center whitespace-nowrap font-alt text-[0.86rem] font-semibold uppercase tracking-[0.12em] transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:bg-primary after:transition-[width] after:duration-500 ${
                      isActive ? 'text-primary after:w-full' : 'text-silver after:w-0 hover:text-primary hover:after:w-full'
                    }`
                  }
                >
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><LanguageSelect id="lang-header" /></div>
          <Link
            to="/shop"
            className="hidden min-h-11 items-center gap-2 bg-primary px-4 font-alt text-sm font-bold uppercase tracking-[0.14em] text-deep transition-colors hover:bg-primary-hover active:bg-primary-active disabled:bg-disabled disabled:text-disabled-text md:inline-flex"
          >
            {t('nav.shop')}
            <span className="border-l border-deep/40 pl-2 text-[0.68rem] font-semibold tracking-[0.1em] opacity-80">{t('nav.comingSoon')}</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            className="relative z-10 inline-flex size-12 items-center justify-center text-ice xl:hidden"
          >
            <Menu aria-hidden className={`absolute size-6 transition-[opacity,transform] duration-500 ease-smooth ${open ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
            <X aria-hidden className={`absolute size-6 transition-[opacity,transform] duration-500 ease-smooth ${open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'}`} />
          </button>
        </div>
      </div>

    </header>
      {/* Mobile / tablet navigation */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-[var(--header-h)] z-50 overflow-y-auto overscroll-contain bg-kavkaz transition-[opacity,transform,visibility] duration-700 ease-smooth xl:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        <div className="shell flex min-h-full flex-col pb-10 pt-6">
          <nav aria-label={t('nav.main')}>
            <ol className="border-t border-line">
              {NAV_ITEMS.map((item, i) => (
                <li
                  key={item.to}
                  className={`border-b border-line transition-[opacity,transform] duration-700 ease-smooth ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-16 items-baseline gap-4 py-3 display text-[2.1rem] transition-colors ${isActive ? 'text-primary' : 'text-ice hover:text-primary'}`
                    }
                  >
                    <span className="font-alt text-xs not-italic tracking-[0.2em] text-muted">{String(i + 1).padStart(2, '0')}</span>
                    {t(`nav.${item.key}`)}
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LanguageSelect id="lang-mobile" />
            <Link to="/shop" className="inline-flex min-h-11 items-center gap-2 bg-primary px-4 font-alt text-sm font-bold uppercase tracking-[0.14em] text-deep transition-colors hover:bg-primary-hover active:bg-primary-active">
              {t('nav.shop')} · {t('nav.comingSoon')}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
