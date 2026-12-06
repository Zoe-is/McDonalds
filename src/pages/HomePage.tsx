import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGE_ASSETS, MENU_PRODUCTS } from '../data/menuData';
import type { MenuProduct } from '../data/menuData';
import { ProductVisual } from '../components/ProductVisual';
import { FoodSlideshow } from '../components/FoodSlideshow';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
  onOpenTray: () => void;
  onQuickAdd: (product: MenuProduct) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenTray,
  onQuickAdd,
}) => {
  const bigMac = MENU_PRODUCTS.find((p) => p.id === 'big-mac') ?? MENU_PRODUCTS[0];
  const burger280 = MENU_PRODUCTS.find((p) => p.id === '280-original') ?? MENU_PRODUCTS[1] ?? MENU_PRODUCTS[0];
  const nuggets = MENU_PRODUCTS.find((p) => p.id === 'chicken-mcnuggets') ?? MENU_PRODUCTS[2] ?? MENU_PRODUCTS[0];
  const veggieNuggets = MENU_PRODUCTS.find((p) => p.id === 'veggie-mcplant-nuggets') ?? MENU_PRODUCTS[3] ?? MENU_PRODUCTS[0];

  return (
    <div>
      {/* 1. HERO CAMPAIGN */}
      <section className="relative bg-[#27251F] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[620px]">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col justify-center z-10">
            <p className="text-xs font-bold tracking-widest uppercase text-[#FFC72C] mb-4">
              McDonald&apos;s France · Signature Campaign
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.04] text-balance">
              GOOD FOOD.
              <br />
              GOOD TIMES.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-lg leading-relaxed">
              From the iconic Big Mac and 280 Original to freshly brewed McCafé espresso and plant-based Veggie McPlant Nuggets, crafted with over 80% French agricultural raw ingredients.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="inline-flex items-center gap-2 bg-[#DA291C] hover:bg-[#B51E13] text-white px-7 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenTray}
                className="inline-flex items-center gap-2 bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] px-7 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Order Now</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full">
            <img
              src={IMAGE_ASSETS.burgerHero}
              alt="Double-patty sesame seed cheeseburger with melted cheddar, crisp lettuce, and signature sauce"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#27251F] to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#27251F] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* PREMIUM FULL-WIDTH FOOD IMAGE SLIDESHOW */}
      <FoodSlideshow onNavigate={onNavigate} />

      {/* 2. FEATURED SIGNATURES — ASYMMETRICAL EDITORIAL SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E6E3DC]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-2">
              Signature Classics
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#27251F] text-balance">
              Icons of the French Menu
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DA291C] hover:text-[#B51E13] whitespace-nowrap cursor-pointer"
          >
            <span>View all 12 categories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Lead 2-column feature */}
          <article className="lg:col-span-7 group border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col justify-between">
            <ProductVisual
              name={bigMac.name}
              category={bigMac.category}
              photoAsset={bigMac.photoAsset}
              illustration={bigMac.illustration}
              aspectClass="aspect-[16/10]"
            />
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-[#5E5A52]">
                  {bigMac.category} · Permanent Icon
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#27251F] mt-1">
                  {bigMac.name}
                </h3>
                <p className="mt-2 text-sm text-[#5E5A52] max-w-md leading-relaxed">
                  {bigMac.shortDescription}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectProduct(bigMac.id)}
                  className="bg-[#27251F] hover:bg-black text-white px-5 py-2.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                >
                  View Product
                </button>
              </div>
            </div>
          </article>

          {/* Right stacked trio */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {[nuggets, burger280, veggieNuggets].map((item) => (
              <article
                key={item.id}
                className="group border border-[#E6E3DC] rounded-lg overflow-hidden bg-white grid grid-cols-12 items-stretch"
              >
                <div className="col-span-5">
                  <ProductVisual
                    name={item.name}
                    category={item.category}
                    photoAsset={item.photoAsset}
                    illustration={item.illustration}
                    aspectClass="h-full min-h-[140px]"
                  />
                </div>
                <div className="col-span-7 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5E5A52]">
                      {item.category}
                      {item.isVegetarian && item.category !== 'Vegetarian' ? ' · Vegetarian' : ''}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-1">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5E5A52] line-clamp-2 leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-xs font-bold text-[#DA291C] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      View Product
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="text-xs font-bold text-[#27251F] hover:text-[#DA291C] whitespace-nowrap cursor-pointer"
                    >
                      + Add to Tray
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROMOTIONAL CAMPAIGN BANNER */}
      <section className="bg-[#DA291C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
              Menu Combinations &amp; Limited Editions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-tight text-balance">
              Golden Fries. Crispy Chicken. Built Your Way.
            </h2>
            <p className="text-base text-white/90 leading-relaxed max-w-lg">
              Pair signature burgers, McCrispy fillets, or Chicken McNuggets with Classic French Fries or herb-seasoned Deluxe Potatoes in Menu Best Of and Maxi Best Of combinations.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/offers')}
                className="bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] px-6 py-3 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                Explore Offers &amp; Menus
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/menu?category=Sides%20%26%20Fries')}
                className="border border-white/40 hover:bg-white/10 text-white px-6 py-3 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                View Sides &amp; Fries
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-white/20">
              <img
                src={IMAGE_ASSETS.chickenFries}
                alt="Golden crispy french fries, Chicken McNuggets, and crispy chicken burger"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. BREAKFAST HIGHLIGHT */}
      <section className="bg-[#FFC72C] text-[#27251F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-lg overflow-hidden border border-[#27251F]/15">
              <img
                src={IMAGE_ASSETS.breakfastCoffee}
                alt="Egg and Bacon McMuffin with flaky butter croissant and cappuccino"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Morning P&apos;tit Déj&apos; &amp; McCafé
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-tight text-balance">
              Mornings Made with French Free-Range Eggs &amp; Butter Croissants.
            </h2>
            <p className="text-base text-[#27251F]/85 leading-relaxed max-w-lg">
              Start the day with an Egg &amp; Bacon McMuffin, warm Pain au Chocolat, or a freshly extracted 100% Arabica Cappuccino. Morning service hours vary by restaurant.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/breakfast')}
                className="inline-flex items-center gap-2 bg-[#27251F] hover:bg-black text-white px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Discover Breakfast</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DRINKS & DESSERTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col">
            <img
              src={IMAGE_ASSETS.coldDrinks}
              alt="Iced cola, citrus orange soda, and iced latte in chilled glasses"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#5E5A52]">
                  Cold Drinks &amp; McCafé Iced
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#27251F] mt-1">
                  Crisp Sodas, Smoothies &amp; Iced Lattes
                </h3>
                <p className="mt-2 text-sm text-[#5E5A52] leading-relaxed">
                  Coca-Cola, Oasis Tropical, Lipton Ice Tea, Évian mineral water, fruit smoothies, and chilled espresso drinks served in reusable dine-in cups.
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/menu?category=Cold%20Drinks')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#DA291C] hover:underline cursor-pointer"
                >
                  <span>Browse Cold Drinks</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          <article className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col">
            <img
              src={IMAGE_ASSETS.dessertsSweets}
              alt="Creamy McFlurry ice cream swirl, baked apple pie, and McPops pastries"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#5E5A52]">
                  Desserts, Ice Cream &amp; Bakery
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#27251F] mt-1">
                  McFlurry, Sundaes, Apple Pie &amp; McPops
                </h3>
                <p className="mt-2 text-sm text-[#5E5A52] leading-relaxed">
                  Swirled French milk ice cream topped with Oreo, M&amp;M&apos;s, or caramel, alongside warm Apple Pies, McCafé Macarons, and filled McPops.
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/menu?category=Desserts%20%26%20Ice%20Cream')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#DA291C] hover:underline cursor-pointer"
                >
                  <span>Browse Desserts &amp; Ice Cream</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* 6. ADJACENT BRAND PROOF STRIP */}
        <div className="mt-16 pt-12 border-t border-[#E6E3DC] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-3xl font-black tabular-nums text-[#DA291C]">
              1979
            </p>
            <p className="font-display text-base font-bold text-[#27251F] mt-1">
              Strasbourg Heritage
            </p>
            <p className="text-sm text-[#5E5A52] mt-1">
              Over four decades serving communities across France since our first French restaurant opened on September 17, 1979.
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-black tabular-nums text-[#DA291C]">
              &gt;80%
            </p>
            <p className="font-display text-base font-bold text-[#27251F] mt-1">
              French Agricultural Sourcing
            </p>
            <p className="text-sm text-[#5E5A52] mt-1">
              Long-term contracts with French cattle ranchers, potato growers, and wheat farmers backed by Boviwell welfare standards.
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-black tabular-nums text-[#DA291C]">
              2022
            </p>
            <p className="font-display text-base font-bold text-[#27251F] mt-1">
              Reusable Dine-In Tableware
            </p>
            <p className="text-sm text-[#5E5A52] mt-1">
              Washable cups, fry containers, and baskets across dine-in restaurants in France under circular-economy standards.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
