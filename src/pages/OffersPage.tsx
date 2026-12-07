import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { IMAGE_ASSETS, MENU_PRODUCTS } from '../data/menuData';
import { ProductVisual } from '../components/ProductVisual';

interface OffersPageProps {
  onSelectProduct: (productId: string) => void;
  onNavigate: (path: string) => void;
  onOpenTray: () => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({
  onSelectProduct,
  onNavigate,
  onOpenTray,
}) => {
  const limitedItems = MENU_PRODUCTS.filter((p) => p.isLimitedTime);
  const happyMealItems = MENU_PRODUCTS.filter((p) => p.category === 'Happy Meal');

  return (
    <div className="bg-white">
      {/* Bold Advertising Campaign Hero */}
      <section className="bg-[#DA291C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
              Menu Combinations &amp; Sample Campaign Showcase
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-balance">
              Big Flavors. Complete Menus.
            </h1>
            <p className="text-base text-white/90 leading-relaxed max-w-lg">
              Discover McDonald&apos;s France signature Best Of &amp; Maxi Best Of combinations, rotating seasonal recipes, and family Happy Meal moments.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                Explore Complete Menu
              </button>
              <button
                type="button"
                onClick={onOpenTray}
                className="border border-white/40 hover:bg-white/10 text-white px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                Open Order Tray
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-white/20 bg-[#27251F]/25 p-6">
              <img
                src={IMAGE_ASSETS.chickenFries}
                alt="Official McDonald’s 10-piece Chicken McNuggets Meal with golden French fries and iced Coca-Cola"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Sample Campaign Notice */}
      <div className="bg-[#FAF9F6] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs text-[#5E5A52]">
          <Info className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#27251F]">Campaign &amp; Pricing Notice:</strong> This page presents illustrative campaign showcases and official McDonald&apos;s France menu formats (Best Of, Maxi Best Of, Happy Meal). Live promotional discounts and restaurant-specific pricing are managed directly by local participating restaurants on{' '}
            <a
              href="https://www.mcdonalds.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#27251F]"
            >
              mcdonalds.fr
            </a>
            .
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* 1. Menu Combinations: Best Of & Maxi Best Of */}
        <section>
          <div className="pb-6 border-b border-[#E6E3DC]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
              Sample Menu Format Spotlight
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#27251F]">
              Menu Best Of &amp; Maxi Best Of
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-[#E6E3DC] rounded-lg p-8 bg-[#FAF9F6] flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#DA291C]">
                  Everyday Favorite Format
                </p>
                <h3 className="font-display text-2xl font-black text-[#27251F] mt-2">
                  Menu Best Of
                </h3>
                <p className="mt-3 text-sm text-[#5E5A52] leading-relaxed">
                  Pair any qualifying signature sandwich, McWrap, or 6/9 Chicken or Veggie McPlant Nuggets with a Medium side (Classic Fries, Deluxe Potatoes, or Side Salad) and a 40cl cold drink.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E6E3DC] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5E5A52]">
                  Price varies by restaurant
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/menu?category=Burgers')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DA291C] hover:underline cursor-pointer"
                >
                  <span>Choose Your Burger</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="border border-[#27251F] rounded-lg p-8 bg-[#27251F] text-white flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFC72C]">
                  Generous Format
                </p>
                <h3 className="font-display text-2xl font-black text-white mt-2">
                  Menu Maxi Best Of
                </h3>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  Upgrade your complete menu with a Large portion of Classic French Fries or Deluxe Potatoes and a 50cl cold beverage of your choice.
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70">
                  Price varies by restaurant
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/menu?category=Chicken')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFC72C] hover:underline cursor-pointer"
                >
                  <span>Browse Chicken &amp; Burgers</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Seasonal & Rotating Limited-Time Products */}
        <section>
          <div className="pb-6 border-b border-[#E6E3DC] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
                Seasonal &amp; Rotating Recipes
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#27251F]">
                Limited-Time Highlights
              </h2>
            </div>
            <p className="text-xs text-[#5E5A52]">
              Subject to local restaurant stock and campaign dates
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {limitedItems.map((item) => (
              <article
                key={item.id}
                className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col justify-between"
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
                    <p className="text-xs font-bold text-[#DA291C]">
                      Limited Time · {item.category}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-1">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#5E5A52] leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E6E3DC]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-xs font-bold text-[#27251F] hover:text-[#DA291C] cursor-pointer"
                    >
                      View Product Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Happy Meal Spotlight */}
        <section className="bg-[#FFC72C] text-[#27251F] rounded-lg p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Family Campaign
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-balance">
              Happy Meal: A Book or a Toy in Every Menu.
            </h2>
            <p className="text-sm text-[#27251F]/85 leading-relaxed">
              Every Happy Meal includes a kid-sized main (Cheeseburger, Chicken McNuggets, or Veggie McPlant Nuggets), a side, a 25cl drink, a fruit or dairy dessert, and the choice between an illustrated children&apos;s book or toy.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/menu?category=Happy%20Meal')}
              className="inline-flex items-center gap-2 bg-[#27251F] hover:bg-black text-white px-6 py-3 rounded-md text-sm font-bold cursor-pointer"
            >
              <span>View Happy Meal Options</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {happyMealItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-lg border border-[#27251F]/10 overflow-hidden flex flex-col justify-between"
              >
                <ProductVisual
                  name={item.name}
                  category="Happy Meal"
                  photoAsset={item.photoAsset}
                  illustration={item.illustration}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-display text-sm font-extrabold text-[#27251F]">
                    {item.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="mt-3 text-left text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                  >
                    See Ingredients
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. McCafé Sweet Pause */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E6E3DC] rounded-lg overflow-hidden">
          <div className="lg:col-span-6 bg-[#FAF9F6] p-6">
            <img
              src={IMAGE_ASSETS.dessertsSweets}
              alt="Official McDonald’s OREO McFlurry swirled ice cream cup"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full aspect-[4/3] object-contain"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Afternoon McCafé &amp; Desserts
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#27251F] text-balance">
              McFlurry, Macarons &amp; Freshly Brewed Coffee
            </h2>
            <p className="text-sm text-[#5E5A52] leading-relaxed">
              Pair 100% Rainforest Alliance certified Arabica espresso or iced latte with McCafé macarons, warm Apple Pie, or filled McPops.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectProduct('mcflurry')}
                className="bg-[#DA291C] hover:bg-[#B51E13] text-white px-5 py-3 rounded-md text-sm font-bold cursor-pointer"
              >
                View McFlurry
              </button>
              <button
                type="button"
                onClick={() => onSelectProduct('mcpops')}
                className="border border-[#E6E3DC] hover:border-[#27251F] text-[#27251F] px-5 py-3 rounded-md text-sm font-bold cursor-pointer"
              >
                View McPops
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
