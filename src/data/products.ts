import { asset } from '../lib/asset';
/**
 * Product catalogue. Only visual facts taken from the supplied can designs live here.
 * Can size is confirmed by KAVKAZ ENERGY (250 ml, all editions). Ingredients, nutrition, price and
 * availability are deliberately `null` until KAVKAZ ENERGY confirms them — the UI shows "to be confirmed" instead of inventing data.
 * All human-readable text lives in the locale files under `products.<slug>`.
 */
/** confirmed can size for all editions */
export const CAN_SIZE_ML = 250;

export type FlavourFamily = 'classic' | 'fruit' | 'fresh' | 'heritage';

export interface Product {
  slug: string;
  /** official edition colour (mirrors the --product-* CSS tokens) */
  color: string;
  /** legible tint of `color` for text, lines and indicators on dark backgrounds (WCAG AA ≥ 4.5:1) */
  accent: string;
  /** darker companion tone of `color` for gradients */
  accentDeep: string;
  /** RGB triplet of the official colour, used for rgba() glows */
  accentRgb: string;
  family: FlavourFamily;
  /** confirmed data — null means "not yet confirmed" */
  canSizeMl: number | null;
  ingredients: string | null;
  nutrition: string | null;
  available: boolean;
}

/** Official edition colours (KAVKAZ product colour system). Kept in sync with --product-* in index.css. */
const PRODUCT_COLORS: [string, string, FlavourFamily][] = [
  ['original', '#111111', 'classic'],
  ['zero-sugar', '#f0f0f0', 'classic'],
  ['ice', '#0059b3', 'fresh'],
  ['pomegranate', '#a71930', 'fruit'],
  ['wild-berry', '#632c91', 'fruit'],
  ['lemon-mint', '#327b42', 'fresh'],
  ['black-cherry', '#650d24', 'fruit'],
  ['mango-passion-fruit', '#eca018', 'fruit'],
  ['caucasus-herbs', '#123b2d', 'heritage'],
  ['peach', '#e99470', 'fruit'],
  ['tarchun', '#168b32', 'heritage'],
];

const BG = [8, 15, 20]; // KAVKAZ Black
const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const lum = (c: number[]) => {
  const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
/** Lighten the official colour toward white only as far as needed for AA text contrast on KAVKAZ Black. */
const legibleTint = (c: number[]) => {
  for (let t = 0; t <= 1; t += 0.02) { const m = mix(c, [255, 255, 255], t); if (contrast(m, BG) >= 4.5) return m; }
  return [255, 255, 255];
};

export const products: Product[] = PRODUCT_COLORS.map(([slug, color, family]) => {
  const rgb = hexToRgb(color);
  // very dark editions (Original) need a visible glow, so their rgb glow uses the legible tint
  const glow = lum(rgb) < 0.02 ? legibleTint(rgb) : rgb;
  return {
    slug,
    color,
    accent: toHex(legibleTint(rgb)),
    accentDeep: toHex(mix(rgb, [3, 6, 9], 0.78)),
    accentRgb: glow.map(Math.round).join(' '),
    family,
    canSizeMl: CAN_SIZE_ML,
    ingredients: null,
    nutrition: null,
    available: false,
  };
});

export const families: FlavourFamily[] = ['classic', 'fruit', 'fresh', 'heritage'];

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug);

export const productImage = (slug: string) => ({
  avif: `${asset(`/products/${slug}.avif`)} 1x, ${asset(`/products/${slug}@2x.avif`)} 2x`,
  webp: `${asset(`/products/${slug}.webp`)} 1x, ${asset(`/products/${slug}@2x.webp`)} 2x`,
  src: asset(`/products/${slug}@2x.webp`),
  width: 300,
  height: 978,
});

/** inline style that drives the flavour accent of any subtree */
export const accentStyle = (p: Product) =>
  ({ '--product': p.color, '--accent': p.accent, '--accent-deep': p.accentDeep, '--accent-rgb': p.accentRgb }) as React.CSSProperties;
