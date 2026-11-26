import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GET_STARTED_URL, NAV_LINKS } from '../config/links';
import { assetUrl } from '../utils/assetUrl';

const LOGO_SRC = assetUrl('images/bittoken-horizonal-logo.png');

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';

      const firstFocusable = drawerRef.current?.querySelector('a, button');
      firstFocusable?.focus();

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false);
          return;
        }
        if (event.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll(
            'a[href], button:not([disabled])',
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    document.body.style.overflow = '';
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
    return undefined;
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101827]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Horizontal BitToken brand logo (includes brand name) */}
        <a
          href="#home"
          aria-label="BitToken Home"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg transition-opacity hover:opacity-90"
        >
          <img
            src={LOGO_SRC}
            alt="BitToken"
            className="h-8 w-auto shrink-0 object-contain sm:h-9 lg:h-10"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-medium text-[#B8C2D1] transition-colors hover:bg-[#172235] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile/Tablet menu toggle */}
        <div className="flex items-center gap-2">
          <a
            href={GET_STARTED_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center justify-center rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-bold text-[#101827] shadow-[0_6px_20px_rgba(255,121,0,0.28)] transition-all hover:bg-[#FFA126] lg:inline-flex"
          >
            Get Started
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#172235] text-white transition-colors hover:border-[#FF7900]/50 hover:text-[#FFA126] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-[69px] z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/80 backdrop-blur-xs"
          />
          <nav
            id="mobile-nav-drawer"
            ref={drawerRef}
            aria-label="Mobile navigation links"
            className="relative z-10 border-b border-white/15 bg-[#101827] px-4 pt-4 pb-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-4 py-3 text-base font-medium text-[#B8C2D1] transition-colors hover:bg-[#172235] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href={GET_STARTED_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#FF7900] px-5 py-3 text-base font-bold text-[#101827] transition-colors hover:bg-[#FFA126]"
              >
                Get Started
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
