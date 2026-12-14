# KAVKAZ ENERGY — Official Website

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · React Router 7 · i18next · Lucide

```bash
npm install
npm run dev        # http://localhost:5173
SITE_URL=https://www.your-domain.com npm run build   # → dist/ (incl. sitemap.xml, robots.txt)
npm run assets     # re-generate logo, can cut-outs and images from assets-src/
```

## Before going live — open items (deliberately NOT invented)
| Item | Where |
|---|---|
| Production domain (canonical, OG, sitemap) | `SITE_URL` env at build time |
| Form backend (newsletter, contact, partner) | `VITE_FORM_ENDPOINT` — JSON POST. Without it, forms say honestly that nothing was sent. Newsletter needs double opt-in on the server side. |
| Brand film | `src/data/media.ts` → `src`, `srcMobile` (compressed MP4). Until then: poster + "in production" note, no dead play button. |
| Can size, ingredients, nutrition, availability | `src/data/products.ts` (currently `null` → "To be confirmed" / "Coming soon") |
| Imprint & privacy policy text | `pages.imprint` / `pages.privacy` in the locale files |
| Social media URLs | footer currently says "launch soon" — add links in `Footer.tsx` |
| High-resolution photography | Supplied images are low-res renders; replace files in `public/images/` (same names) |

## Structure
```
src/
  App.tsx                 routes, code splitting, page transitions, scroll setup
  i18n/                   index.ts + locales/{en,de,ru}.json  (no copy in JSX; add a language = new JSON + 1 line)
  data/products.ts        11 editions: slug, accent colours, family, confirmed-data fields
  data/media.ts           brand film config
  lib/motion.ts           GSAP/ScrollTrigger registration, Lenis, reduced-motion + low-power detection
  lib/seo.ts              per-page title/description/canonical/OG/JSON-LD
  lib/forms.ts            form submission + email validation
  hooks/useReveal.ts      data-reveal (fade/stagger), data-reveal="mask" (image mask), data-parallax
  components/             Header, Footer, Logo, CanImage/Photo, Button, Eyebrow, LanguageSelect,
                          NewsletterForm, ContactForm, Fields, ProductCard, PageHero, CookieDialog, ScrollUi
  sections/home/          Hero, Manifesto, Collection (carousel), ProductExperience (sticky),
                          Heritage, Performance, Featured (Tarchun), BrandFilm, Partners, Newsletter
  pages/                  Home, Collection, ProductDetail, Story, Heritage, Performance,
                          Partnerships, Contact, Shop (coming soon), Legal, NotFound
scripts/process-assets.cjs  asset pipeline (sharp)
assets-src/                 original supplied files (logo, screen design, can line-up)
```

## Assets
- `public/brand/kavkaz-logo.png|webp` — master logo with **transparent background** (black removed by un-multiplying, so edges and the blue glow stay intact; the mark itself is unchanged). Best on dark backgrounds — the silver mark is designed for dark grounds.
- `public/products/<slug>[@2x].{avif,webp}` — 11 can cut-outs from the supplied line-up.
- `public/images/*` — crops from the supplied line-up and screen design (AVIF + WebP).
- Fonts are self-hosted via Fontsource (no Google Fonts requests → GDPR-friendly). Roboto Condensed covers Cyrillic headlines, since Barlow Condensed has no Cyrillic.

## Design system
Colours: see `docs/color-system.md` (Glacier Blue `#009FE3` primary, Mountain Silver `#C9D1DB` secondary, KAVKAZ Black `#080F14` background; all tokens in `src/styles/index.css`).
Flavour accents are CSS custom properties (`--accent`, `--accent-rgb`, `--accent-deep`) set per product via `accentStyle()`.
Grid: `grid-cols-layout` = 4 / 8 / 12 columns; `shell` = max 1440 px with responsive gutters.

## Motion & accessibility
- `prefers-reduced-motion`: no Lenis, no GSAP reveals/parallax, CSS animations disabled; content is visible by default.
- No scroll hijacking: sticky storytelling uses CSS `position: sticky`; parallax is reduced on small/low-power devices.
- Skip link, visible focus states, keyboard carousel (←/→/Home/End), focus-trapped mobile menu (Esc closes), 44 px+ touch targets, 48 × 48 px scroll-to-top button.
- No ® used. No athlete names, prices, certifications or recipes invented.
