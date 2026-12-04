import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, ShoppingBag, AlertCircle } from 'lucide-react';
import { MENU_PRODUCTS, type MenuProduct } from '../data/menuData';
import { getRelatedProducts } from '../utils/menuLogic';
import { ProductVisual } from '../components/ProductVisual';

interface ProductDetailPageProps {
  productId: string;
  onBackToMenu: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToTray: (product: MenuProduct, variationLabel: string) => void;
  onOpenTray: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onBackToMenu,
  onSelectProduct,
  onAddToTray,
  onOpenTray,
}) => {
  const product =
    MENU_PRODUCTS.find((p) => p.id === productId) ?? MENU_PRODUCTS[0];

  const [selectedVariation, setSelectedVariation] = useState(
    product.variations[0]?.label ?? 'Standard'
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariation(product.variations[0]?.label ?? 'Standard');
    setJustAdded(false);
  }, [product]);

  const related = getRelatedProducts(product, MENU_PRODUCTS, 4);

  const handleAdd = () => {
    onAddToTray(product, selectedVariation);
    setJustAdded(true);
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        {/* Back Navigation */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#27251F] hover:text-[#DA291C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Menu</span>
          </button>
          <span className="text-xs font-semibold text-[#5E5A52]">
            {product.category}
          </span>
        </div>

        {/* Editorial 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="border border-[#E6E3DC] rounded-lg overflow-hidden">
              <ProductVisual
                name={product.name}
                category={product.category}
                photoAsset={product.photoAsset}
                illustration={product.illustration}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
                {product.category}
                {product.isLimitedTime ? ' · Limited Time' : ''}
                {product.isVegetarian ? ' · Vegetarian Option' : ''}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#27251F] mt-2 text-balance">
                {product.name}
              </h1>
              <p className="mt-4 text-base text-[#5E5A52] leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Size / Format Variations */}
            <div className="pt-6 border-t border-[#E6E3DC] space-y-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#27251F]">
                Select Format or Size
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.variations.map((variation) => {
                  const active = selectedVariation === variation.label;
                  return (
                    <button
                      key={variation.label}
                      type="button"
                      onClick={() => {
                        setSelectedVariation(variation.label);
                        setJustAdded(false);
                      }}
                      className={`p-4 rounded-md border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#27251F] bg-[#FFC72C] text-[#27251F]'
                          : 'border-[#E6E3DC] bg-white hover:border-[#27251F] text-[#27251F]'
                      }`}
                    >
                      <p className="font-display text-sm font-extrabold">
                        {variation.label}
                      </p>
                      <p className="text-xs text-[#27251F]/80 mt-0.5">
                        {variation.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pricing Transparency & Primary Action */}
            <div className="p-6 bg-[#FAF9F6] border border-[#E6E3DC] rounded-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-display text-base font-extrabold text-[#27251F]">
                    {product.priceLabel}
                  </p>
                  <p className="text-xs text-[#5E5A52] mt-0.5">
                    {product.availabilityNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#DA291C] hover:bg-[#B51E13] text-white px-6 py-3.5 rounded-md text-sm font-bold transition-colors cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Order Tray</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Order Tray</span>
                    </>
                  )}
                </button>

                {justAdded && (
                  <button
                    type="button"
                    onClick={onOpenTray}
                    className="bg-[#27251F] hover:bg-black text-white px-5 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    Open Tray
                  </button>
                )}
              </div>
            </div>

            {/* Verified Ingredients & Allergens */}
            <div className="space-y-6 pt-2">
              <div className="border-t border-[#E6E3DC] pt-6">
                <h2 className="font-display text-base font-extrabold text-[#27251F] mb-3">
                  Key Ingredients
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#5E5A52]">
                  {product.verifiedIngredients.map((ingredient) => (
                    <li key={ingredient} className="flex items-start gap-2">
                      <span className="text-[#DA291C] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E6E3DC] pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-[#DA291C]" aria-hidden="true" />
                  <h2 className="font-display text-base font-extrabold text-[#27251F]">
                    Declared Allergens
                  </h2>
                </div>
                <p className="text-sm font-medium text-[#27251F]">
                  {product.allergens.join(' · ')}
                </p>
                <p className="text-xs text-[#5E5A52] mt-2 leading-relaxed">
                  Shared kitchen preparation areas may introduce trace allergens. Consult official in-restaurant allergen charts or mcdonalds.fr before ordering if you have severe food allergies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-12 border-t border-[#E6E3DC]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-extrabold text-[#27251F]">
              Pair It With
            </h2>
            <button
              type="button"
              onClick={onBackToMenu}
              className="text-sm font-bold text-[#DA291C] hover:underline cursor-pointer"
            >
              View Full Menu
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <article
                key={item.id}
                className="group border border-[#E6E3DC] rounded-lg overflow-hidden bg-white flex flex-col justify-between"
              >
                <ProductVisual
                  name={item.name}
                  category={item.category}
                  photoAsset={item.photoAsset}
                  illustration={item.illustration}
                  aspectClass="aspect-[4/3]"
                  preferIllustration={!item.isFeatured}
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5E5A52]">
                      {item.category}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-1">
                      {item.name}
                    </h3>
                  </div>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                    >
                      View Product
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
