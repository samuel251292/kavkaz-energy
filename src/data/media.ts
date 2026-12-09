import { asset } from '../lib/asset';
/**
 * Brand film. Set `src` (and optionally `srcMobile`) once the final, compressed film is delivered,
 * e.g. '/media/kavkaz-brand-film.mp4'. While `src` is null the section shows the poster with an honest
 * "in production" note and no non-functional play button.
 */
export const brandFilm: { src: string | null; srcMobile: string | null; poster: string } = {
  src: null,
  srcMobile: null,
  poster: asset('/images/hero-scene.webp'),
};
