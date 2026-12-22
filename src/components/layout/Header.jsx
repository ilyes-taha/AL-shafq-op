import { useCallback, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brand, hasImage } from '../../data/images';
import { navigation, site } from '../../data/site';
import Icon from '../ui/Icon';
import MobileDrawer from './MobileDrawer';

const navLinkClass = ({ isActive }) =>
  [
    'border-b pb-1 font-label text-label-lg uppercase transition-colors duration-state-change',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
    isActive
      ? 'border-secondary text-on-surface'
      : 'border-transparent text-on-surface-variant hover:text-on-surface',
  ].join(' ');

/** Sticky shared header and mobile drawer. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const { pathname } = useLocation();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-gutter-lg px-gutter-lg md:px-gutter-xl">
          <Link
            to="/"
            aria-label={`${site.name} — Home`}
            className="flex items-center gap-gutter-md rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {hasImage(brand.emblemCream) && (
              <img
                src={brand.emblemCream.src}
                alt=""
                width="1600"
                height="756"
                className="h-7 w-auto object-contain"
                draggable="false"
              />
            )}
            <span className="font-title text-title-md uppercase tracking-widest text-on-surface">
              SHAFAQ
            </span>
            <span
              lang="ar"
              dir="rtl"
              className="hidden font-label text-label-lg text-secondary sm:inline"
            >
              شفق
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-gutter-xl md:flex"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-controls="mobile-nav-drawer"
            aria-expanded={menuOpen}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-sm border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:hidden"
          >
            <Icon name="menu" className="text-[20px]" />
          </button>
        </div>
      </header>

      <MobileDrawer open={menuOpen} onClose={closeMenu} />
      {/* Announce route changes to assistive technology. */}
      <span className="sr-only" aria-live="polite">
        {pathname === '/'
          ? 'Home'
          : pathname === '/collections'
            ? 'Collections'
            : pathname === '/about'
              ? 'About'
              : pathname === '/privacy-policy'
                ? 'Privacy Policy'
                : ''}
      </span>
    </>
  );
}
