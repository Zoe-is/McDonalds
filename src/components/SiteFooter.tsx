import React from 'react';
import { GoldenArches } from './BrandMark';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#27251F] text-white border-t border-[#27251F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/15">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <GoldenArches className="w-9 h-8" />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                McDonald&apos;s France
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Good Food. Good Times. Over 80% of core raw ingredients sourced from French agriculture, served across France since 1979.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-[#FFC72C] mb-4">
              Explore Menu
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/menu?category=Burgers" onClick={(e) => handleLink(e, '/menu?category=Burgers')} className="hover:text-[#FFC72C] transition-colors">
                  Burgers &amp; Signatures
                </a>
              </li>
              <li>
                <a href="/menu?category=Chicken" onClick={(e) => handleLink(e, '/menu?category=Chicken')} className="hover:text-[#FFC72C] transition-colors">
                  Chicken &amp; Fish
                </a>
              </li>
              <li>
                <a href="/menu?category=Vegetarian" onClick={(e) => handleLink(e, '/menu?category=Vegetarian')} className="hover:text-[#FFC72C] transition-colors">
                  Vegetarian Selection
                </a>
              </li>
              <li>
                <a href="/breakfast" onClick={(e) => handleLink(e, '/breakfast')} className="hover:text-[#FFC72C] transition-colors">
                  Breakfast &amp; McCafé
                </a>
              </li>
              <li>
                <a href="/menu?category=Happy%20Meal" onClick={(e) => handleLink(e, '/menu?category=Happy%20Meal')} className="hover:text-[#FFC72C] transition-colors">
                  Happy Meal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-[#FFC72C] mb-4">
              Brand &amp; Commitments
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-[#FFC72C] transition-colors">
                  Our French Story (1979)
                </a>
              </li>
              <li>
                <a href="/about#sourcing" onClick={(e) => handleLink(e, '/about#sourcing')} className="hover:text-[#FFC72C] transition-colors">
                  French Agricultural Sourcing
                </a>
              </li>
              <li>
                <a href="/about#sustainability" onClick={(e) => handleLink(e, '/about#sustainability')} className="hover:text-[#FFC72C] transition-colors">
                  Reusable Dine-In Tableware
                </a>
              </li>
              <li>
                <a href="/offers" onClick={(e) => handleLink(e, '/offers')} className="hover:text-[#FFC72C] transition-colors">
                  Campaigns &amp; Menus
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-[#FFC72C] mb-4">
              Restaurants &amp; Help
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-[#FFC72C] transition-colors">
                  Find a Restaurant in France
                </a>
              </li>
              <li>
                <a href="/contact#faq" onClick={(e) => handleLink(e, '/contact#faq')} className="hover:text-[#FFC72C] transition-colors">
                  Allergens &amp; Pricing FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://www.mcdonalds.fr/nos-produits"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFC72C] transition-colors"
                >
                  Official McDonald&apos;s France
                </a>
              </li>
              <li>
                <a
                  href="https://www.mcdonalds.fr/restaurants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFC72C] transition-colors"
                >
                  Official Restaurant Locator
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            Product availability, recipes, and prices vary by participating McDonald&apos;s France restaurant. Allergen information reflects official published guidelines.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://www.instagram.com/mcdonaldsfrance/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFC72C] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.youtube.com/user/McDonaldsFrance"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFC72C] transition-colors"
            >
              YouTube
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.mcdonalds.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFC72C] transition-colors"
            >
              mcdonalds.fr
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
