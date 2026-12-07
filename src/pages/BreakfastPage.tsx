import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGE_ASSETS, MENU_PRODUCTS, type MenuProduct } from '../data/menuData';
import { ProductVisual } from '../components/ProductVisual';

interface BreakfastPageProps {
  onSelectProduct: (productId: string) => void;
  onAddToTray: (product: MenuProduct, variationLabel: string) => void;
  onNavigate: (path: string) => void;
}

export const BreakfastPage: React.FC<BreakfastPageProps> = ({
  onSelectProduct,
  onAddToTray,
  onNavigate,
}) => {
  const breakfastSavory = MENU_PRODUCTS.filter((p) =>
    ['egg-bacon-mcmuffin', 'egg-cheese-mcmuffin', 'bacon-beef-mcmuffin', 'mcgriddles-bacon-egg'].includes(p.id)
  );
  const viennoiseries = MENU_PRODUCTS.filter((p) =>
    ['croissant-beurre', 'pain-au-chocolat', 'donuts-breakfast', 'mcpops'].includes(p.id)
  );
  const hotDrinks = MENU_PRODUCTS.filter((p) => p.category === 'Hot Drinks');

  const [selectedFoodId, setSelectedFoodId] = useState(breakfastSavory[0]?.id ?? '');
  const [selectedDrinkId, setSelectedDrinkId] = useState(hotDrinks[1]?.id ?? hotDrinks[0]?.id ?? '');
  const [comboAdded, setComboAdded] = useState(false);

  const handleAddMorningPairing = () => {
    const food = MENU_PRODUCTS.find((p) => p.id === selectedFoodId);
    const drink = MENU_PRODUCTS.find((p) => p.id === selectedDrinkId);
    if (food) {
      onAddToTray(food, food.variations[0]?.label ?? 'Breakfast');
    }
    if (drink) {
      onAddToTray(drink, drink.variations[0]?.label ?? 'Regular');
    }
    setComboAdded(true);
  };

  return (
    <div className="bg-white">
      {/* Breakfast Hero */}
      <section className="bg-[#FFC72C] text-[#27251F] border-b border-[#27251F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Le P&apos;tit Déj&apos; &amp; McCafé
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-balance">
              Fresh Mornings Start Here.
            </h1>
            <p className="text-base text-[#27251F]/85 leading-relaxed max-w-lg">
              Toasted McMuffin sandwiches crafted with French free-range eggs, flaky butter croissants, Pain au Chocolat, and freshly ground 100% Arabica coffee. Morning service hours vary by restaurant (typically until 10:30 AM).
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#morning-builder"
                className="bg-[#27251F] hover:bg-black text-white px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors"
              >
                Build Your Morning Pairing
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/menu?category=Breakfast')}
                className="bg-white hover:bg-[#FAF9F6] text-[#27251F] px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                Filter Breakfast in Menu
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-[#27251F]/15 bg-white/75 p-6">
              <img
                src={IMAGE_ASSETS.breakfastCoffee}
                alt="Official McDonald’s Egg McMuffin breakfast sandwich"
                referrerPolicy="no-referrer"
                loading="eager"
                className="w-full aspect-[4/3] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* McMuffin & McGriddles Section */}
        <section>
          <div className="pb-6 border-b border-[#E6E3DC] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
                Savory Morning Classics
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#27251F]">
                McMuffin &amp; McGriddles
              </h2>
            </div>
            <p className="text-xs text-[#5E5A52]">
              Prepared with freshly cracked French free-range eggs
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {breakfastSavory.map((item) => (
              <article
                key={item.id}
                className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col justify-between"
              >
                <ProductVisual
                  name={item.name}
                  category={item.category}
                  photoAsset={item.photoAsset}
                  aspectClass="aspect-[4/3]"
                  loading="eager"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5E5A52]">
                      {item.isLimitedTime ? 'Breakfast · Limited Time' : 'Breakfast'}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-1">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#5E5A52] leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E6E3DC] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                    >
                      View Product
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToTray(item, item.variations[0]?.label ?? 'Standard')}
                      className="text-xs font-bold text-[#27251F] hover:text-[#DA291C] cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* French Viennoiserie & Bakery */}
        <section>
          <div className="pb-6 border-b border-[#E6E3DC] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
                Baked Warm Daily
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#27251F]">
                Croissants, Pain au Chocolat &amp; Sweets
              </h2>
            </div>
            <p className="text-xs text-[#5E5A52]">
              Available during breakfast and McCafé hours
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {viennoiseries.map((item) => (
              <article
                key={item.id}
                className="border border-[#E6E3DC] rounded-lg overflow-hidden bg-[#FAF9F6] flex flex-col justify-between"
              >
                <ProductVisual
                  name={item.name}
                  category={item.category}
                  photoAsset={item.photoAsset}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#5E5A52] leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E6E3DC] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                    >
                      View Product
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToTray(item, item.variations[0]?.label ?? 'Standard')}
                      className="text-xs font-bold text-[#27251F] hover:text-[#DA291C] cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Morning Pairing Builder + McCafé Hot Drinks */}
        <section
          id="morning-builder"
          className="bg-[#27251F] text-white rounded-lg p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
              Menu P&apos;tit Déj&apos; Builder
            </p>
            <h2 className="font-display text-3xl font-black tracking-tight text-balance">
              Pair Your Morning Classic with McCafé Coffee
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Choose a breakfast sandwich or viennoiserie alongside 100% Arabica espresso, creamy cappuccino, hot chocolate, or organic leaf tea.
            </p>

            <div className="pt-4 space-y-4">
              <div>
                <label
                  htmlFor="breakfast-food-select"
                  className="block text-xs font-bold uppercase tracking-wide text-[#FFC72C] mb-1.5"
                >
                  1. Choose Breakfast Item
                </label>
                <select
                  id="breakfast-food-select"
                  value={selectedFoodId}
                  onChange={(e) => {
                    setSelectedFoodId(e.target.value);
                    setComboAdded(false);
                  }}
                  className="w-full bg-white text-[#27251F] rounded-md px-3.5 py-2.5 text-sm font-semibold"
                >
                  {[...breakfastSavory, ...viennoiseries].map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="breakfast-drink-select"
                  className="block text-xs font-bold uppercase tracking-wide text-[#FFC72C] mb-1.5"
                >
                  2. Choose Hot Beverage
                </label>
                <select
                  id="breakfast-drink-select"
                  value={selectedDrinkId}
                  onChange={(e) => {
                    setSelectedDrinkId(e.target.value);
                    setComboAdded(false);
                  }}
                  className="w-full bg-white text-[#27251F] rounded-md px-3.5 py-2.5 text-sm font-semibold"
                >
                  {hotDrinks.map((drink) => (
                    <option key={drink.id} value={drink.id}>
                      {drink.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleAddMorningPairing}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FFC72C] hover:bg-[#E0AB16] text-[#27251F] py-3.5 px-6 rounded-md text-sm font-bold transition-colors cursor-pointer"
              >
                {comboAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Morning Pairing Added to Tray</span>
                  </>
                ) : (
                  <>
                    <span>Add Morning Pairing to Tray</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {hotDrinks.map((drink) => (
              <div
                key={drink.id}
                className="group border border-white/15 rounded-lg p-5 bg-white/5 flex flex-col justify-between"
              >
                <div>
                  <ProductVisual
                    name={drink.name}
                    category={drink.category}
                    photoAsset={drink.photoAsset}
                    variant="dark"
                    aspectClass="aspect-[4/3]"
                    className="rounded-md mb-4 border border-white/10"
                  />
                  <p className="text-xs font-semibold text-[#FFC72C]">
                    McCafé Hot Drinks
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mt-1">
                    {drink.name}
                  </h3>
                  <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                    {drink.shortDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(drink.id)}
                    className="text-xs font-bold text-[#FFC72C] hover:underline cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToTray(drink, drink.variations[0]?.label ?? 'Regular')}
                    className="text-xs font-bold text-white hover:text-[#FFC72C] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
