import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import CollectionsHero from '../components/collections/CollectionsHero';
import CategoryNav from '../components/collections/CategoryNav';
import Catalogue from '../components/collections/Catalogue';
import CollectionsClosing from '../components/collections/CollectionsClosing';
import { isCategoryId } from '../data/products';
import {
  heroEntrance,
  parallaxBands,
  prefersReducedMotion,
  revealOnScroll,
} from '../animations/gsapAnimations';
import { useGsapScope } from '../hooks/useGsapScope';
import { jumpTo } from '../utils/scroll';

const readCategory = (hash) => {
  const value = decodeURIComponent((hash || '').replace(/^#/, '')).toLowerCase();
  return isCategoryId(value) ? value : 'all';
};

export default function Collections() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(() =>
    readCategory(location.hash),
  );

  // Keep the filter in sync with the URL (deep links such as /collections#ties).
  useEffect(() => {
    setActiveCategory(readCategory(location.hash));
  }, [location.hash]);

  const handleSelect = useCallback(
    (categoryId) => {
      const next = isCategoryId(categoryId) ? categoryId : 'all';

      setActiveCategory((current) => (current === next ? current : next));

      navigate(
        {
          pathname: '/collections',
          search: location.search,
          hash: next === 'all' ? '' : `#${next}`,
        },
        { replace: true, state: location.state },
      );

      // If the visitor is deep in the grid, bring the new results into view
      // just below the sticky navigation.
      const anchor = document.getElementById('catalogue');
      if (!anchor) return;
      const top = anchor.getBoundingClientRect().top + window.scrollY - 112;
      if (window.scrollY > top + 4) {
        if (prefersReducedMotion()) jumpTo(top);
        else window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    [location.search, location.state, navigate],
  );

  const heroScopeRef = useGsapScope((root) => {
    heroEntrance(root);
    revealOnScroll(root);
    parallaxBands(root);
  });

  return (
    <div>
      <div ref={heroScopeRef}>
        <CollectionsHero />
      </div>
      <CategoryNav activeCategory={activeCategory} onSelect={handleSelect} />
      <Catalogue activeCategory={activeCategory} />
      <CollectionsClosing />
    </div>
  );
}
