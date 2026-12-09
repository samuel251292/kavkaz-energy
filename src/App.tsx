import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollProgress, ScrollToTop } from './components/ScrollUi';
import { CookieDialog } from './components/CookieDialog';
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToTop, startSmoothScroll } from './lib/motion';
import Home from './pages/Home';

// Code splitting: every sub page is its own chunk
const Collection = lazy(() => import('./pages/Collection'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Story = lazy(() => import('./pages/Story'));
const Heritage = lazy(() => import('./pages/Heritage'));
const Performance = lazy(() => import('./pages/Performance'));
const Partnerships = lazy(() => import('./pages/Partnerships'));
const Contact = lazy(() => import('./pages/Contact'));
const Shop = lazy(() => import('./pages/Shop'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    scrollToTop(true);
    if (prefersReducedMotion() || !ref.current) return;
    gsap.fromTo(ref.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.inOut', clearProps: 'opacity,transform' });
  }, [pathname]);
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return <div ref={ref}>{children}</div>;
}

export default function App() {
  const { t } = useTranslation();
  const location = useLocation();
  useEffect(() => {
    startSmoothScroll();
    // keep ScrollTrigger positions correct when lazy images / fonts change the page height
    let id = 0;
    const ro = new ResizeObserver(() => { window.clearTimeout(id); id = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
    ro.observe(document.body);
    return () => { ro.disconnect(); window.clearTimeout(id); };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">{t('nav.skip')}</a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageTransition>
          <Suspense fallback={<div className="min-h-svh" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/energy-collection" element={<Collection />} />
              <Route path="/energy-collection/:slug" element={<ProductDetail />} />
              <Route path="/our-story" element={<Story />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/partnerships" element={<Partnerships />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/imprint" element={<Legal kind="imprint" />} />
              <Route path="/privacy" element={<Legal kind="privacy" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>
      <Footer />
      <ScrollToTop />
      <CookieDialog />
    </>
  );
}
