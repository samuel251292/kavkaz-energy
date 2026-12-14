import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { brandFilm } from '../../data/media';
import { useReveal } from '../../hooks/useReveal';

export function BrandFilm() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true); // never auto-play sound
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => setIsMobile(window.matchMedia('(max-width: 767px)').matches), []);
  const src = isMobile && brandFilm.srcMobile ? brandFilm.srcMobile : brandFilm.src;

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { v.pause(); setPlaying(false); }
  };

  return (
    <section ref={ref} aria-labelledby="film-title" className="relative isolate overflow-hidden bg-deep">
      <div data-reveal="mask" className="relative h-[80svh] min-h-[480px] w-full">
        {src ? (
          <video
            ref={video}
            className="absolute inset-0 size-full object-cover"
            poster={brandFilm.poster}
            muted={muted}
            playsInline
            preload="none"
            onEnded={() => setPlaying(false)}
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : (
          <img src={brandFilm.poster} alt={t('film.posterAlt')} loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_40%] opacity-80" />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--color-deep),transparent_30%,transparent_60%,var(--color-deep))]" />
        <div className="shell pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-primary" />{t('film.eyebrow')}</p>
            <h2 id="film-title" className="display mt-4 text-[clamp(3.4rem,10vw,9rem)]"><span className="metal-text">{t('film.title')}</span></h2>
          </div>
          {src ? (
            <div className="pointer-events-auto flex gap-2">
              <button type="button" onClick={toggle} aria-label={playing ? t('film.pause') : t('film.play')}
                className="inline-flex min-h-14 items-center gap-3 bg-primary px-6 font-alt font-bold uppercase tracking-[0.14em] text-deep hover:bg-primary-hover active:bg-primary-active disabled:bg-disabled disabled:text-disabled-text">
                {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                {playing ? t('film.pause') : t('film.play')}
              </button>
              <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? t('film.unmute') : t('film.mute')} aria-pressed={!muted}
                className="inline-flex size-14 items-center justify-center border border-line text-ice hover:border-primary hover:text-primary">
                {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
              </button>
            </div>
          ) : (
            <p className="max-w-xs border-l-2 border-primary pl-4 text-sm text-silver/85">{t('film.pending')}</p>
          )}
        </div>
      </div>
    </section>
  );
}
