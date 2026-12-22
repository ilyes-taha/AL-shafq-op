import { useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import BrandSignature from './components/home/BrandSignature';
import Home from './pages/Home';
import Collections from './pages/Collections';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import { gsap, prefersReducedMotion } from './animations/gsapAnimations';
import {
  holdScroll,
  jumpTo,
  scrollToElement,
  STICKY_OFFSET,
} from './utils/scroll';

const PAGE_TITLES = {
  '/': 'SHAFAQ — شفق | Before the Lights Fade',
  '/collections': 'Collections — SHAFAQ',
  '/about': 'About — SHAFAQ',
  '/privacy-policy': 'Privacy Policy — SHAFAQ',
};

const normalizePath = (pathname) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

/**
 * Scroll behaviour for navigation:
 * - new page → instantly to the top (or to the hash target if one exists)
 * - in-page hash links → smooth scroll with sticky-header offset
 * - in-page filter hash changes with no matching element are left alone
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    document.title = PAGE_TITLES[normalizePath(pathname)] || 'SHAFAQ';

    if (pathChanged) {
      // Wait one frame so the new route's DOM is in place before measuring a
      // hash target.
      let releaseHold = () => {};
      const raf = requestAnimationFrame(() => {
        let landing = 0;
        if (hash) {
          const target = document.getElementById(
            decodeURIComponent(hash.slice(1)),
          );
          if (target) {
            landing = Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET,
            );
          }
        }
        jumpTo(landing);
        releaseHold = holdScroll(landing);
      });

      return () => {
        cancelAnimationFrame(raf);
        releaseHold();
      };
    }

    if (hash) {
      // Same-page anchor: glide unless reduced motion is requested.
      const raf = requestAnimationFrame(() => {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1)),
        );
        if (target) scrollToElement(target);
      });
      return () => cancelAnimationFrame(raf);
    }

    return undefined;
  }, [pathname, hash]);

  return null;
}

/** Restrained cinematic fade between routes; disabled for reduced motion. */
function RouteFade({ children }) {
  const { pathname } = useLocation();
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(el, { clearProps: 'all' });
      return undefined;
    }

    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform',
      },
    );

    return () => {
      tween.kill();
    };
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = normalizePath(pathname) === '/';

  return (
    <>
      <ScrollManager />
      <Header />
      <main id="main" className="flex-1">
        <RouteFade>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteFade>
      </main>
      <Footer />
      {/* Closing signature band belonging to the Home page, after the footer
          exactly as composed in the reference export. */}
      {isHome && <BrandSignature />}
    </>
  );
}
