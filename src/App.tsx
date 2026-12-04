import React, { useState, useEffect, useCallback } from 'react';
import { MENU_CATEGORIES, MENU_PRODUCTS, type MenuCategory, type MenuProduct } from './data/menuData';
import {
  addItemToTray,
  getTrayTotalCount,
  updateTrayItemQuantity,
  type DietaryFilter,
  type SortOption,
  type TrayItem,
} from './utils/menuLogic';
import { SiteHeader, type AppRoute } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { OrderTrayDrawer } from './components/OrderTrayDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BreakfastPage } from './pages/BreakfastPage';
import { OffersPage } from './pages/OffersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

interface ParsedRoute {
  route: AppRoute;
  productId?: string;
  category?: MenuCategory | 'All';
}

function parseBrowserUrl(): ParsedRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const rawCategory = params.get('category');
  const matchedCategory = MENU_CATEGORIES.find((c) => c === rawCategory);

  if (pathname === '/' || pathname === '') {
    return { route: 'home' };
  }
  if (pathname === '/menu') {
    return { route: 'menu', category: matchedCategory ?? 'All' };
  }
  if (pathname.startsWith('/menu/')) {
    const slug = decodeURIComponent(pathname.slice('/menu/'.length));
    const exists = MENU_PRODUCTS.some((p) => p.id === slug);
    return { route: 'product', productId: exists ? slug : MENU_PRODUCTS[0].id };
  }
  if (pathname === '/breakfast') {
    return { route: 'breakfast' };
  }
  if (pathname === '/offers') {
    return { route: 'offers' };
  }
  if (pathname === '/about') {
    return { route: 'about' };
  }
  if (pathname === '/contact') {
    return { route: 'contact' };
  }
  return { route: 'home' };
}

export default function App() {
  const initial = parseBrowserUrl();

  const [currentRoute, setCurrentRoute] = useState<AppRoute>(initial.route);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initial.productId ?? MENU_PRODUCTS[0].id
  );
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>(
    initial.category ?? 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const [tray, setTray] = useState<TrayItem[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [selectedHubId, setSelectedHubId] = useState('paris');
  const [trayAnnouncement, setTrayAnnouncement] = useState<string | null>(null);

  const syncFromLocation = useCallback(() => {
    const parsed = parseBrowserUrl();
    setCurrentRoute(parsed.route);
    if (parsed.productId) {
      setSelectedProductId(parsed.productId);
    }
    if (parsed.category) {
      setSelectedCategory(parsed.category);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', syncFromLocation);
    return () => window.removeEventListener('popstate', syncFromLocation);
  }, [syncFromLocation]);

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, '', path);
    const parsed = parseBrowserUrl();
    setCurrentRoute(parsed.route);
    if (parsed.productId) {
      setSelectedProductId(parsed.productId);
    }
    if (parsed.category) {
      setSelectedCategory(parsed.category);
    } else if (parsed.route === 'menu') {
      setSelectedCategory('All');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleSelectProduct = useCallback(
    (productId: string) => {
      navigate(`/menu/${encodeURIComponent(productId)}`);
    },
    [navigate]
  );

  const handleCategoryChange = useCallback((cat: MenuCategory | 'All') => {
    setSelectedCategory(cat);
    const nextUrl =
      cat === 'All' ? '/menu' : `/menu?category=${encodeURIComponent(cat)}`;
    window.history.replaceState({}, '', nextUrl);
  }, []);

  const handleAddToTray = useCallback(
    (product: MenuProduct, variationLabel: string) => {
      setTray((prev) => addItemToTray(prev, product, variationLabel));
      setTrayAnnouncement(`${product.name} (${variationLabel}) added to tray`);
    },
    []
  );

  const handleQuickAdd = useCallback(
    (product: MenuProduct) => {
      const defaultVar = product.variations[0]?.label ?? 'Standard';
      handleAddToTray(product, defaultVar);
    },
    [handleAddToTray]
  );

  useEffect(() => {
    if (!trayAnnouncement) return;
    const timer = window.setTimeout(() => setTrayAnnouncement(null), 3200);
    return () => window.clearTimeout(timer);
  }, [trayAnnouncement]);

  const trayCount = getTrayTotalCount(tray);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#27251F]">
      <SiteHeader
        currentRoute={currentRoute}
        trayCount={trayCount}
        onNavigate={navigate}
        onOpenTray={() => setTrayOpen(true)}
      />

      {/* Subtle confirmation bar when items are quick-added */}
      {trayAnnouncement && !trayOpen && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#27251F] text-white border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 text-xs">
            <span>
              <strong className="text-[#FFC72C]">Added:</strong> {trayAnnouncement}
            </span>
            <button
              type="button"
              onClick={() => setTrayOpen(true)}
              className="font-bold text-[#FFC72C] hover:underline whitespace-nowrap cursor-pointer"
            >
              View Tray ({trayCount})
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onOpenTray={() => setTrayOpen(true)}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentRoute === 'menu' && (
          <MenuPage
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            dietaryFilter={dietaryFilter}
            onCategoryChange={handleCategoryChange}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onDietaryChange={setDietaryFilter}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentRoute === 'product' && (
          <ProductDetailPage
            productId={selectedProductId}
            onBackToMenu={() => navigate('/menu')}
            onSelectProduct={handleSelectProduct}
            onAddToTray={handleAddToTray}
            onOpenTray={() => setTrayOpen(true)}
          />
        )}

        {currentRoute === 'breakfast' && (
          <BreakfastPage
            onSelectProduct={handleSelectProduct}
            onAddToTray={handleAddToTray}
            onNavigate={navigate}
          />
        )}

        {currentRoute === 'offers' && (
          <OffersPage
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
            onOpenTray={() => setTrayOpen(true)}
          />
        )}

        {currentRoute === 'about' && <AboutPage onNavigate={navigate} />}

        {currentRoute === 'contact' && (
          <ContactPage
            selectedHubId={selectedHubId}
            onSelectHub={setSelectedHubId}
          />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />

      <OrderTrayDrawer
        isOpen={trayOpen}
        tray={tray}
        selectedHubId={selectedHubId}
        onClose={() => setTrayOpen(false)}
        onSelectHub={setSelectedHubId}
        onUpdateQuantity={(key, delta) =>
          setTray((prev) => updateTrayItemQuantity(prev, key, delta))
        }
        onClearTray={() => setTray([])}
        onExploreMenu={() => navigate('/menu')}
      />
    </div>
  );
}
