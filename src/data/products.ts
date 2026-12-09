import { asset } from '../lib/asset';
/**
 * Product catalogue. Only visual facts taken from the supplied can designs live here.
 * Ingredients, nutrition, can size, price and availability are deliberately `null`
 * until KAVKAZ ENERGY confirms them — the UI shows "to be confirmed" instead of inventing data.
 * All human-readable text lives in the locale files under `products.<slug>`.
 */
export type FlavourFamily = 'classic' | 'fruit' | 'fresh' | 'heritage';

export interface Product {
  slug: string;
  /** primary accent used for backgrounds, glows and UI highlights */
  accent: string;
  /** darker companion tone for gradients */
  accentDeep: string;
  /** RGB triplet of accent, used for rgba() */
  accentRgb: string;
  family: FlavourFamily;
  /** confirmed data — null means "not yet confirmed" */
  canSizeMl: number | null;
  ingredients: string | null;
  nutrition: string | null;
  available: boolean;
}

export const products: Product[] = [
  { slug: 'original', accent: '#8fa3b8', accentDeep: '#0b1219', accentRgb: '143 163 184', family: 'classic' },
  { slug: 'zero-sugar', accent: '#c9d1db', accentDeep: '#1a1f26', accentRgb: '201 209 219', family: 'classic' },
  { slug: 'ice', accent: '#2f7bff', accentDeep: '#04122e', accentRgb: '47 123 255', family: 'fresh' },
  { slug: 'pomegranate', accent: '#e0233f', accentDeep: '#2a0710', accentRgb: '224 35 63', family: 'fruit' },
  { slug: 'wild-berry', accent: '#9b3dff', accentDeep: '#1a0833', accentRgb: '155 61 255', family: 'fruit' },
  { slug: 'lemon-mint', accent: '#9bdc28', accentDeep: '#122406', accentRgb: '155 220 40', family: 'fresh' },
  { slug: 'black-cherry', accent: '#c21e5a', accentDeep: '#250514', accentRgb: '194 30 90', family: 'fruit' },
  { slug: 'mango-passion-fruit', accent: '#f39a12', accentDeep: '#2c1603', accentRgb: '243 154 18', family: 'fruit' },
  { slug: 'caucasus-herbs', accent: '#1fa36b', accentDeep: '#03201a', accentRgb: '31 163 107', family: 'heritage' },
  { slug: 'peach', accent: '#f0704a', accentDeep: '#2c0e07', accentRgb: '240 112 74', family: 'fruit' },
  { slug: 'tarchun', accent: '#22c55e', accentDeep: '#032012', accentRgb: '34 197 94', family: 'heritage' },
].map((p) => ({ ...p, family: p.family as FlavourFamily, canSizeMl: null, ingredients: null, nutrition: null, available: false }));

export const families: FlavourFamily[] = ['classic', 'fruit', 'fresh', 'heritage'];

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug);

export const productImage = (slug: string) => ({
  avif: `${asset(`/products/${slug}.avif`)} 1x, ${asset(`/products/${slug}@2x.avif`)} 2x`,
  webp: `${asset(`/products/${slug}.webp`)} 1x, ${asset(`/products/${slug}@2x.webp`)} 2x`,
  src: asset(`/products/${slug}@2x.webp`),
  width: 300,
  height: 894,
});

/** inline style that drives the flavour accent of any subtree */
export const accentStyle = (p: Product) =>
  ({ '--accent': p.accent, '--accent-deep': p.accentDeep, '--accent-rgb': p.accentRgb }) as React.CSSProperties;
