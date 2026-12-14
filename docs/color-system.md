# KAVKAZ ENERGY — Color System

The palette is taken from the KAVKAZ master logo: silver, white, ice blue and dark black-blue tones.
Glacier Blue replaces all former gold/yellow/orange corporate accents. All values live in
`src/styles/index.css`. Components only use token classes (`bg-primary`, `text-muted`, `border-line` …),
never raw hex values.

## Corporate tokens (Tailwind `@theme`)

| Tailwind token | Value | Brief name / role |
|---|---|---|
| `primary` | #009FE3 | Glacier Blue — CTAs, active nav, links, indicators, focus, accents |
| `primary-hover` | #33B5ED | Primary hover |
| `primary-active` | #007DB5 | Primary active (pressed) |
| `primary-focus` | #66CCFF | Focus outline |
| `silver` | #C9D1DB | Mountain Silver — secondary buttons, nav text, icons, secondary text |
| `silver-hover` | #E2E8F0 | Secondary hover |
| `silver-active` | #A7B3C1 | Secondary active |
| `kavkaz` | #080F14 | KAVKAZ Black — main background, header, mobile menu, dialogs |
| `deep` | #030609 | Deep Black — footer, cinematic sections |
| `mountain` | #123047 | Deep Mountain Blue — secondary backgrounds, subtle gradients |
| `surface` | #101A23 | Cards |
| `surface-hover` | #162531 | Card / ghost button hover |
| `ice` | #F5F7FA | Ice White — headings and primary text (formerly `energy`) |
| `muted` | #7C8A99 | Slate Grey — descriptions, metadata, placeholders |
| `line` | #263746 | Default border |
| `line-hover` | #009FE3 | Border hover |
| `disabled` | #1B2630 | Disabled background |
| `disabled-text` | #64748B | Disabled text |
| `success` / `warning` / `error` / `info` | #22C55E / #F59E0B / #EF4444 / #009FE3 | Functional status only |

The brief's names (`--brand-primary`, `--background`, `--text-muted`, `--border-default`, `--primary-hover` …)
exist in `:root` as aliases of these tokens, so both naming schemes resolve to one value.

Renamed classes: `gold` → `primary`, `electric` → `primary`, `energy` → `ice`.

## Product colours

`--product-original` … `--product-tarchun` in `:root` and `PRODUCT_COLORS` in `src/data/products.ts`
(keep both in sync). Each product exposes:

- `color` — the official edition colour (unchanged brief value)
- `accent` — a legible tint of that colour, lightened only as far as needed for 4.5:1 on KAVKAZ Black
  (used for text, lines and indicators; mango, peach and zero sugar stay unchanged)
- `accentDeep` — dark companion of `color` for gradients
- `accentRgb` — rgb triplet for glows (Original uses its tint, as #111111 would be invisible)

Product colours are applied only through `accentStyle(product)` in flavour areas: carousel, product
experience, product cards, product pages and the Tarchun feature. Header, footer, navigation and
general CTAs always stay on corporate tokens.

## Buttons

| Variant | Default | Hover | Active | Disabled |
|---|---|---|---|---|
| Primary | bg #009FE3, text #030609 | bg #33B5ED | bg #007DB5 | bg #1B2630, text #64748B |
| Secondary (`outline`) | transparent, border + text #C9D1DB | border + text #009FE3 | #007DB5 | border #263746, text #64748B |
| Ghost | transparent, text #C9D1DB | bg #162531, text #009FE3 | text #007DB5 | text #64748B |

| Product (`product`) | bg = edition colour (`--product`), text #030609 | 22% lighter | 10% lighter | bg #1B2630, text #64748B |

The `product` variant is only for flavour CTAs (e.g. the Tarchun Special Edition button); it reads the edition
colour from `accentStyle(product)`. Tarchun: #168B32 with dark text = 4.62:1.

Focus everywhere: 2px outline #66CCFF (product buttons use the edition tint).

## Contrast (WCAG 2.2 AA, measured)

| Pair | Ratio |
|---|---|
| Ice White on KAVKAZ Black | 17.97 |
| Mountain Silver on KAVKAZ Black | 12.52 |
| Slate Grey on KAVKAZ Black / Deep / Surface | 5.47 / 5.76 / 4.99 |
| Glacier Blue on KAVKAZ Black | 6.49 |
| Deep Black on Glacier Blue (button text) | 6.84 |
| Deep Black on Primary Hover | 8.68 |
| Deep Black on Primary Active | 4.45 — pressed state only, value fixed by the brief |
| Error on KAVKAZ Black | 5.13 |
| Product tints on KAVKAZ Black | ≥ 4.51 |

## Files changed in this update

- `src/components/Button.tsx`
- `src/components/ContactForm.tsx`
- `src/components/CookieDialog.tsx`
- `src/components/Eyebrow.tsx`
- `src/components/Fields.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/LanguageSelect.tsx`
- `src/components/NewsletterForm.tsx`
- `src/components/ProductCard.tsx`
- `src/components/ScrollUi.tsx`
- `src/data/products.ts`
- `src/pages/Collection.tsx`
- `src/pages/Contact.tsx`
- `src/pages/Heritage.tsx`
- `src/pages/Legal.tsx`
- `src/pages/NotFound.tsx`
- `src/pages/Partnerships.tsx`
- `src/pages/Performance.tsx`
- `src/pages/ProductDetail.tsx`
- `src/pages/Shop.tsx`
- `src/pages/Story.tsx`
- `src/sections/home/BrandFilm.tsx`
- `src/sections/home/Collection.tsx`
- `src/sections/home/Featured.tsx`
- `src/sections/home/Heritage.tsx`
- `src/sections/home/Hero.tsx`
- `src/sections/home/Manifesto.tsx`
- `src/sections/home/Newsletter.tsx`
- `src/sections/home/Partners.tsx`
- `src/sections/home/Performance.tsx`
- `src/sections/home/ProductExperience.tsx`
- `src/styles/index.css`
- `README.md`
- `docs/color-system.md` (new)
