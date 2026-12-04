import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { GoldenArches } from './BrandMark';

export type AppRoute =
  | 'home'
  | 'menu'
  | 'product'
  | 'breakfast'
  | 'offers'
  | 'about'
  | 'contact'
  | 'not-found';

interface SiteHeaderProps {
  currentRoute: AppRoute;
  trayCount: number;
  onNavigate: (path: string) => void;
  onOpenTray: () => void;
}

const NAV_ITEMS: { label: string; route: AppRoute; path: string }[] = [
  { label: 'Home', route: 'home', path: '/' },
  { label: 'Menu', route: 'menu', path: '/menu' },
  { label: 'Offers', route: 'offers', path: '/offers' },
  { label: 'Breakfast', route: 'breakfast', path: '/breakfast' },
  { label: 'About Us', route: 'about', path: '/about' },
  { label: 'Contact', route: 'contact', path: '/contact' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  currentRoute,
  trayCount,
  onNavigate,
  onOpenTray,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center gap-2.5 text-[#27251F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DA291C]"
        >
          <GoldenArches className="w-8 h-7" />
          <span className="font-display text-lg font-extrabold tracking-tight">
            McDonald&apos;s
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'menu' && currentRoute === 'product');
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#DA291C] border-[#DA291C]'
                    : 'text-[#27251F] border-transparent hover:text-[#DA291C]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTray}
            className="inline-flex items-center gap-2 bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] px-4 py-2.5 rounded-md text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27251F]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Order Now</span>
            {trayCount > 0 && (
              <span className="tabular-nums font-extrabold text-[#DA291C]">
                ({trayCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E6E3DC] text-[#27251F] hover:bg-[#F3F1ED] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#E6E3DC] px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'menu' && currentRoute === 'product');
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-3 rounded-md text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FAF9F6] text-[#DA291C]'
                    : 'text-[#27251F] hover:bg-[#F3F1ED]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
