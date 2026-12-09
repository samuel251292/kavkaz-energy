import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Logo } from './Logo';
import { NAV_ITEMS } from './nav';
import { products } from '../data/products';
import { NewsletterForm } from './NewsletterForm';
import { LanguageSelect } from './LanguageSelect';
import { openCookieSettings } from './CookieDialog';
import { asset } from '../lib/asset';

const linkCls = 'inline-flex min-h-11 items-center text-[0.95rem] text-silver/75 transition-colors hover:text-gold lg:min-h-9';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-deep">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-cover bg-bottom opacity-[0.12] [mask-image:linear-gradient(to_top,#000,transparent)]" style={{ backgroundImage: `url(${asset('/images/mountains-left.webp')})` }} />
      <div className="shell relative py-16 lg:py-24">
        <div className="grid-cols-layout gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <Link to="/" aria-label={t('nav.home_aria')} className="inline-block">
              <Logo alt="" className="w-[180px]" />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-silver/70">{t('footer.tagline')}</p>
          </div>

          <nav aria-label={t('footer.navigation')} className="col-span-2 md:col-span-2 lg:col-span-2">
            <h2 className="eyebrow mb-5">{t('footer.navigation')}</h2>
            <ul>
              {NAV_ITEMS.map((n) => (
                <li key={n.to}><Link to={n.to} className={linkCls}>{t(`nav.${n.key}`)}</Link></li>
              ))}
              <li><Link to="/shop" className={linkCls}>{t('nav.shop')}</Link></li>
            </ul>
          </nav>

          <nav aria-label={t('footer.products')} className="col-span-2 md:col-span-2 lg:col-span-2">
            <h2 className="eyebrow mb-5">{t('footer.products')}</h2>
            <ul>
              {products.map((p) => (
                <li key={p.slug}><Link to={`/energy-collection/${p.slug}`} className={linkCls}>{t(`products.${p.slug}.name`)}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-4 md:col-span-4 lg:col-span-2">
            <h2 className="eyebrow mb-5">{t('footer.contact')}</h2>
            <p className="text-sm text-silver/70">{t('footer.contactText')}</p>
            <Link to="/contact" className={`${linkCls} text-energy`}>{t('nav.contact')} →</Link>
            <h2 className="eyebrow mb-3 mt-8">{t('footer.social')}</h2>
            <p className="text-sm text-silver/60">{t('footer.socialPending')}</p>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <h2 className="eyebrow mb-5">{t('newsletter.eyebrow')}</h2>
            <NewsletterForm idPrefix="footer-nl" compact />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted">© {year} KAVKAZ ENERGY. {t('footer.rights')}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/imprint" className={`${linkCls} text-sm`}>{t('footer.imprint')}</Link>
            <Link to="/privacy" className={`${linkCls} text-sm`}>{t('footer.privacy')}</Link>
            <button type="button" onClick={openCookieSettings} className={`${linkCls} text-sm`}>{t('footer.cookies')}</button>
            <LanguageSelect id="lang-footer" />
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted/80">{t('common.ageNotice')}</p>
      </div>
    </footer>
  );
}
