import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation } from '../../data/site';
import Icon from '../ui/Icon';

/**
 * Mobile navigation drawer. Uses the native <dialog> pattern from the
 * reference design (focus trap, Escape to close, backdrop) and closes
 * itself whenever the route changes.
 */
export default function MobileDrawer({ open, onClose }) {
  const dialogRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  // Close on navigation.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash]);

  const handleBackdrop = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-drawer"
      aria-labelledby="mobile-drawer-title"
      onClose={onClose}
      onClick={handleBackdrop}
      className="m-0 ml-auto h-full max-h-none min-h-screen w-full max-w-sm overscroll-contain border-0 border-l border-outline-variant bg-surface p-gutter-lg text-on-surface"
    >
      <div className="flex min-h-full flex-col">
        <header className="flex items-center justify-between border-b border-outline-variant pb-gutter-lg">
          <h2
            id="mobile-drawer-title"
            className="font-title text-title-lg text-on-surface"
          >
            SHAFAQ <span lang="ar">— شفق</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-sm border border-outline-variant text-on-surface transition-colors duration-state-change hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </header>

        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col gap-gutter-lg pt-gutter-xl"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `w-fit font-headline text-headline-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isActive
                    ? 'text-secondary'
                    : 'text-on-surface hover:text-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-outline-variant pt-gutter-lg">
          <p className="font-label text-label-sm uppercase text-secondary">
            Before the Lights Fade
          </p>
          <p className="mt-gutter-xs font-label text-label-sm uppercase text-on-surface-variant">
            Independent Fashion Archive
          </p>
        </div>
      </div>
    </dialog>
  );
}
