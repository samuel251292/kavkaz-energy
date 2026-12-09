import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

const SITE = typeof __SITE_URL__ !== 'undefined' ? __SITE_URL__ : '';

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Updates title, description, canonical, Open Graph and optional JSON-LD per page. */
export function usePageMeta(key: string, opts: { title?: string; description?: string; image?: string; jsonLd?: object } = {}) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const ld = opts.jsonLd ? JSON.stringify(opts.jsonLd) : '';
  useEffect(() => {
    const title = opts.title ?? t(`meta.${key}.title`);
    const description = opts.description ?? t(`meta.${key}.description`);
    const url = `${SITE}${pathname === '/' ? '/' : pathname}`;
    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', i18n.language);
    if (opts.image) setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE}${opts.image}`);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (ld) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = id;
      s.textContent = ld;
      document.head.appendChild(s);
    }
  }, [key, pathname, i18n.language, opts.title, opts.description, opts.image, ld, t]);
}

export const siteUrl = SITE;
