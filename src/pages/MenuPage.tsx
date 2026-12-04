import React, { useMemo } from 'react';
import { Search, ArrowRight, Plus, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_PRODUCTS,
  IMAGE_ASSETS,
  type MenuCategory,
  type MenuProduct,
} from '../data/menuData';
import {
  filterAndSortProducts,
  type DietaryFilter,
  type SortOption,
} from '../utils/menuLogic';
import { ProductVisual } from '../components/ProductVisual';

interface MenuPageProps {
  selectedCategory: MenuCategory | 'All';
  searchQuery: string;
  sortBy: SortOption;
  dietaryFilter: DietaryFilter;
  onCategoryChange: (cat: MenuCategory | 'All') => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onDietaryChange: (diet: DietaryFilter) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: MenuProduct) => void;
}

const CATEGORY_SPOTLIGHT_PHOTO: Record<string, string> = {
  All: IMAGE_ASSETS.burgerHero,
  Burgers: IMAGE_ASSETS.burgerHero,
  Chicken: IMAGE_ASSETS.chickenFries,
  Fish: IMAGE_ASSETS.burgerHero,
  Vegetarian: IMAGE_ASSETS.wrapsSalads,
  Wraps: IMAGE_ASSETS.wrapsSalads,
  Salads: IMAGE_ASSETS.wrapsSalads,
  'Sides & Fries': IMAGE_ASSETS.chickenFries,
  Breakfast: IMAGE_ASSETS.breakfastCoffee,
  'Desserts & Ice Cream': IMAGE_ASSETS.dessertsSweets,
  'Cold Drinks': IMAGE_ASSETS.coldDrinks,
  'Hot Drinks': IMAGE_ASSETS.breakfastCoffee,
  'Happy Meal': IMAGE_ASSETS.chickenFries,
};

export const MenuPage: React.FC<MenuPageProps> = ({
  selectedCategory,
  searchQuery,
  sortBy,
  dietaryFilter,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onDietaryChange,
  onSelectProduct,
  onQuickAdd,
}) => {
  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(MENU_PRODUCTS, {
        category: selectedCategory,
        query: searchQuery,
        sortBy,
        dietaryFilter,
      }),
    [selectedCategory, searchQuery, sortBy, dietaryFilter]
  );

  const signatureClassics = useMemo(
    () => MENU_PRODUCTS.filter((p) => p.isFeatured).slice(0, 5),
    []
  );

  const spotlightProduct = filteredProducts[0];
  const gridProducts =
    filteredProducts.length > 3 ? filteredProducts.slice(1) : filteredProducts;

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    dietaryFilter !== 'all';

  return (
    <div className="bg-white">
      {/* Menu Header & Accuracy Notice */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-2">
                McDonald&apos;s France · Complete Catalogue
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#27251F] text-balance">
                {selectedCategory === 'All' ? 'Our Complete Menu' : selectedCategory}
              </h1>
              <p className="mt-3 text-base text-[#5E5A52] max-w-2xl leading-relaxed">
                Browse all 12 categories inspired by the official McDonald&apos;s France menu. Product availability, seasonal recipes, and prices vary by participating restaurant.
              </p>
            </div>
            <div className="lg:col-span-4 text-left lg:text-right">
              <p className="text-sm font-bold text-[#27251F] tabular-nums">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} shown
              </p>
              <p className="text-xs text-[#5E5A52] mt-1">
                Prices set individually by local restaurants
              </p>
            </div>
          </div>

          {/* Search, Sort & Dietary Controls */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="menu-search-input"
                className="block text-xs font-bold uppercase tracking-wide text-[#5E5A52] mb-1.5"
              >
                Search products or ingredients
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#5E5A52] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="menu-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Big Mac, McFlurry, Veggie, Croissant..."
                  className="w-full bg-white border border-[#E6E3DC] rounded-md pl-10 pr-9 py-2.5 text-sm text-[#27251F] placeholder:text-[#5E5A52]/70 focus:outline-2 focus:outline-[#DA291C]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5E5A52] hover:text-[#27251F] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="menu-sort-select"
                className="block text-xs font-bold uppercase tracking-wide text-[#5E5A52] mb-1.5"
              >
                Sort by
              </label>
              <select
                id="menu-sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm font-medium text-[#27251F] focus:outline-2 focus:outline-[#DA291C]"
              >
                <option value="featured">Featured First</option>
                <option value="alpha-asc">Name (A to Z)</option>
                <option value="alpha-desc">Name (Z to A)</option>
                <option value="category">By Category</option>
              </select>
            </div>

            <div className="md:col-span-4">
              <span className="block text-xs font-bold uppercase tracking-wide text-[#5E5A52] mb-1.5">
                Selection filter
              </span>
              <div className="flex items-center gap-1 p-1 bg-[#F3F1ED] rounded-md border border-[#E6E3DC]">
                {(
                  [
                    { id: 'all', label: 'All Items' },
                    { id: 'vegetarian', label: 'Vegetarian' },
                    { id: 'limited', label: 'Limited Time' },
                  ] as { id: DietaryFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onDietaryChange(tab.id)}
                    className={`flex-1 px-3 py-2 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      dietaryFilter === tab.id
                        ? 'bg-[#27251F] text-white'
                        : 'text-[#27251F] hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 12 Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => onCategoryChange('All')}
              className={`px-4 py-2.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#DA291C] text-white'
                  : 'bg-white border border-[#E6E3DC] text-[#27251F] hover:border-[#27251F]'
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#DA291C] text-white'
                    : 'bg-white border border-[#E6E3DC] text-[#27251F] hover:border-[#27251F]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#E6E3DC] rounded-lg p-12 text-center bg-[#FAF9F6] space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-[#27251F]">
              No matching menu products found
            </h2>
            <p className="text-sm text-[#5E5A52] max-w-md mx-auto">
              Try adjusting your search keywords or resetting the category and dietary filters.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onSearchChange('');
                onDietaryChange('all');
              }}
              className="bg-[#DA291C] hover:bg-[#B51E13] text-white px-6 py-3 rounded-md text-sm font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            {/* Editorial Category Split Spotlight */}
            {spotlightProduct && filteredProducts.length > 3 && (
              <section
                aria-label="Category spotlight"
                className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-[#27251F] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-6 relative min-h-[260px]">
                  <img
                    src={
                      spotlightProduct.photoAsset ||
                      CATEGORY_SPOTLIGHT_PHOTO[selectedCategory] ||
                      IMAGE_ASSETS.burgerHero
                    }
                    alt={spotlightProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>
                <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
                    Featured in {spotlightProduct.category}
                    {spotlightProduct.isLimitedTime ? ' · Limited Time' : ''}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                    {spotlightProduct.name}
                  </h2>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {spotlightProduct.fullDescription}
                  </p>
                  <p className="text-xs text-white/70">
                    {spotlightProduct.priceLabel} · {spotlightProduct.availabilityNote}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(spotlightProduct.id)}
                      className="inline-flex items-center gap-2 bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] px-6 py-3 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <span>View Product</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(spotlightProduct)}
                      className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white px-5 py-3 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Tray</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Horizontal Signature Showcase Strip (shown on unfiltered default view) */}
            {!hasActiveFilters && (
              <section aria-label="Popular signature classics">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display text-xl font-extrabold text-[#27251F]">
                    Most Ordered Classics
                  </h2>
                  <span className="text-xs font-medium text-[#5E5A52]">
                    Swipe or scroll horizontally
                  </span>
                </div>
                <div className="flex gap-5 overflow-x-auto pb-4">
                  {signatureClassics.map((item) => (
                    <article
                      key={`strip-${item.id}`}
                      className="w-72 shrink-0 border border-[#E6E3DC] rounded-lg overflow-hidden bg-[#FAF9F6] flex flex-col justify-between"
                    >
                      <ProductVisual
                        name={item.name}
                        category={item.category}
                        photoAsset={item.photoAsset}
                        illustration={item.illustration}
                        aspectClass="aspect-[4/3]"
                      />
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#5E5A52]">
                            {item.category}
                            {item.isLimitedTime ? ' · Limited Time' : ''}
                          </p>
                          <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-1">
                            {item.name}
                          </h3>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item.id)}
                            className="text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                          >
                            View Product
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            className="bg-white border border-[#E6E3DC] hover:border-[#27251F] text-[#27251F] px-3 py-1.5 rounded text-xs font-bold cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Main Product Catalogue Grid */}
            <section aria-label="Menu catalogue grid">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E6E3DC]">
                <h2 className="font-display text-2xl font-extrabold text-[#27251F]">
                  {selectedCategory === 'All'
                    ? 'Full Selection'
                    : `${selectedCategory} Selection`}
                </h2>
                <span className="text-xs font-semibold text-[#5E5A52] tabular-nums">
                  {gridProducts.length} {gridProducts.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <ProductVisual
                      name={product.name}
                      category={product.category}
                      photoAsset={product.photoAsset}
                      illustration={product.illustration}
                      aspectClass="aspect-[4/3]"
                      preferIllustration={!product.isFeatured}
                    />
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#5E5A52]">
                          {product.category}
                          {product.isLimitedTime ? ' · Limited Time' : ''}
                          {product.isVegetarian && product.category !== 'Vegetarian' ? ' · Vegetarian' : ''}
                        </p>
                        <h3 className="font-display text-xl font-extrabold text-[#27251F] mt-1">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#5E5A52] line-clamp-2 leading-relaxed">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E6E3DC] flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#5E5A52]">
                          {product.priceLabel}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            aria-label={`Add ${product.name} to order tray`}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E6E3DC] hover:bg-[#FFC72C] hover:border-[#FFC72C] text-[#27251F] transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product.id)}
                            className="bg-[#DA291C] hover:bg-[#B51E13] text-white px-4 py-2 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
                          >
                            View Product
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};
