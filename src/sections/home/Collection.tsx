import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { products, accentStyle } from '../../data/products';
import { CanImage } from '../../components/CanImage';
import { Button } from '../../components/Button';
import { Eyebrow } from '../../components/Eyebrow';
import { useReveal } from '../../hooks/useReveal';

interface Props { index: number; onChange: (i: number) => void }

function useSlideWidth() {
  const [w, setW] = useState(170);
  useEffect(() => {
    const calc = () => setW(window.innerWidth < 640 ? 112 : window.innerWidth < 1024 ? 150 : 190);
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);
  return w;
}

export function Collection({ index, onChange }: Props) {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const slideW = useSlideWidth();
  const total = products.length;
  const active = products[index];
  const drag = useRef<{ x: number; dx: number; id: number } | null>(null);
  const [dragX, setDragX] = useState(0);
  const moved = useRef(false);

  const go = (i: number) => onChange(Math.max(0, Math.min(total - 1, i)));

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(total - 1); }
  };

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { x: e.clientX, dx: 0, id: e.pointerId };
    moved.current = false;
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) return;
    drag.current.dx = e.clientX - drag.current.x;
    if (Math.abs(drag.current.dx) > 6) moved.current = true;
    if (moved.current) (e.currentTarget as HTMLElement).setPointerCapture?.(drag.current.id);
    setDragX(drag.current.dx);
  };
  const onUp = () => {
    if (!drag.current) return;
    const steps = Math.round(-drag.current.dx / (slideW * 0.8));
    if (steps !== 0) go(index + steps);
    drag.current = null;
    setDragX(0);
  };

  return (
    <section
      ref={ref}
      id="collection"
      aria-labelledby="collection-title"
      style={accentStyle(active)}
      className="relative isolate overflow-hidden bg-deep py-24 lg:py-36"
    >
      {/* flavour-driven background — one layer per flavour, crossfaded (CSS can't tween gradients) */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {products.map((p, i) => (
          <div
            key={p.slug}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-smooth"
            style={{
              opacity: i === index ? 1 : 0,
              background: `radial-gradient(ellipse 60% 55% at 50% 58%, rgb(${p.accentRgb} / 0.28), transparent 70%), linear-gradient(180deg, var(--color-deep), ${p.accentDeep} 60%, var(--color-deep))`,
            }}
          />
        ))}
      </div>
      <div aria-hidden className="absolute inset-x-0 top-[38%] -z-10 select-none overflow-hidden text-center">
        <span key={active.slug} className="display inline-block whitespace-nowrap text-[clamp(6rem,22vw,22rem)] text-transparent opacity-40 [-webkit-text-stroke:1px_rgb(var(--accent-rgb)/0.5)] motion-safe:swap-in">
          {t(`products.${active.slug}.name`)}
        </span>
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{t('collection.eyebrow')}</Eyebrow>
            <h2 id="collection-title" data-reveal className="display mt-5 max-w-[12ch] text-[clamp(3rem,7vw,6.5rem)]">{t('collection.title')}</h2>
          </div>
          <p data-reveal className="max-w-sm text-silver/80">{t('collection.sub')}</p>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t('collection.carouselLabel')}
        tabIndex={0}
        onKeyDown={onKey}
        className="relative mt-14 select-none focus-visible:outline-offset-[-6px] lg:mt-8"
      >
        <div
          className="relative h-[clamp(360px,62vw,640px)] cursor-grab touch-pan-y active:cursor-grabbing"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <ul
            className="absolute left-1/2 top-0 flex h-full items-center"
            style={{
              transform: `translateX(${-(index + 0.5) * slideW + dragX}px)`,
              transition: dragX !== 0 ? 'none' : 'transform 1.1s var(--ease-smooth)',
            }}
          >
            {products.map((p, i) => {
              const d = Math.abs(i - index);
              const isActive = i === index;
              return (
                <li
                  key={p.slug}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={t('collection.slideLabel', { index: i + 1, total, name: t(`products.${p.slug}.name`) })}
                  aria-current={isActive || undefined}
                  className="flex shrink-0 justify-center"
                  style={{ width: slideW }}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => { if (!moved.current) go(i); }}
                    className="block transition-[transform,opacity,filter] duration-[1100ms] ease-smooth"
                    style={{
                      transform: `scale(${isActive ? 1.3 : d === 1 ? 0.9 : 0.78}) translateY(${isActive ? '-2%' : '6%'})`,
                      opacity: isActive ? 1 : d === 1 ? 0.6 : d === 2 ? 0.35 : 0.15,
                      filter: isActive ? 'none' : 'saturate(0.6) brightness(0.7)',
                      zIndex: isActive ? 2 : 1,
                    }}
                    aria-label={t(`products.${p.slug}.name`)}
                  >
                    <CanImage slug={p.slug} alt="" className="pointer-events-none mx-auto w-[74%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="shell relative mt-4 grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div aria-live="polite" key={active.slug} className="min-h-[120px] motion-safe:swap-in">
            <p className="eyebrow !text-[color:var(--accent)] transition-colors">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {t(`families.${active.family}`)}
            </p>
            <h3 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">
              {t(`products.${active.slug}.name`)} <span className="text-silver/50">{t('common.edition')}</span>
            </h3>
            <p className="mt-2 max-w-md text-silver/80">{t(`products.${active.slug}.short`)}</p>
            <Link
              to={`/energy-collection/${active.slug}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-alt font-bold uppercase tracking-[0.16em] text-energy underline decoration-[color:var(--accent)] decoration-2 underline-offset-8 hover:text-gold"
            >
              {t('collection.discover', { name: t(`products.${active.slug}.name`) })}
            </Link>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex gap-2">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={t('common.previous')}
                className="inline-flex size-14 items-center justify-center border border-silver/30 text-energy transition-colors hover:border-gold hover:text-gold disabled:opacity-30">
                <ArrowLeft className="size-5" />
              </button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === total - 1} aria-label={t('common.next')}
                className="inline-flex size-14 items-center justify-center border border-silver/30 text-energy transition-colors hover:border-gold hover:text-gold disabled:opacity-30">
                <ArrowRight className="size-5" />
              </button>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">{t('collection.hint')}</p>
          </div>
        </div>

        {/* flavour index */}
        <div className="shell mt-10">
          <ol className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none]">
            {products.map((p, i) => (
              <li key={p.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={t(`products.${p.slug}.name`)}
                  aria-pressed={i === index}
                  className="group flex min-h-11 min-w-11 flex-col items-center justify-end gap-2 px-1"
                >
                  <span className="h-1 w-8 transition-[background-color] duration-700 ease-smooth md:w-12" style={{ background: i === index ? p.accent : 'rgb(201 209 219 / 0.2)' }} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="shell mt-12">
        <Button to="/energy-collection" variant="outline">{t('collection.viewAll')}</Button>
      </div>
    </section>
  );
}
