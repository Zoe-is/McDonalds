import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERITAGE_MILESTONES } from '../data/brandData';
import { IMAGE_ASSETS } from '../data/menuData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Editorial Brand Hero */}
      <section className="bg-[#27251F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
              About McDonald&apos;s France
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06] text-balance">
              Rooted in French Agriculture Since 1979.
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Since opening the first French restaurant in Strasbourg on September 17, 1979, McDonald&apos;s France has built enduring partnerships with French farmers, modernized restaurant hospitality, and led the shift to reusable dine-in tableware.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/15 rounded-lg p-6">
              <p className="font-display text-3xl sm:text-4xl font-black tabular-nums text-[#FFC72C]">
                1979
              </p>
              <p className="text-xs text-white/80 mt-2">
                First McDonald&apos;s France restaurant opened in Strasbourg
              </p>
            </div>
            <div className="bg-white/5 border border-white/15 rounded-lg p-6">
              <p className="font-display text-3xl sm:text-4xl font-black tabular-nums text-[#FFC72C]">
                &gt;80%
              </p>
              <p className="text-xs text-white/80 mt-2">
                Core raw agricultural ingredients sourced in France
              </p>
            </div>
            <div className="bg-white/5 border border-white/15 rounded-lg p-6">
              <p className="font-display text-3xl sm:text-4xl font-black tabular-nums text-[#FFC72C]">
                2022
              </p>
              <p className="text-xs text-white/80 mt-2">
                Reusable dine-in tableware deployed nationwide
              </p>
            </div>
            <div className="bg-white/5 border border-white/15 rounded-lg p-6">
              <p className="font-display text-3xl sm:text-4xl font-black tabular-nums text-[#FFC72C]">
                100%
              </p>
              <p className="text-xs text-white/80 mt-2">
                Pure beef patties &amp; free-range eggs in McMuffin recipes
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-24">
        {/* 1. Milestones Timeline */}
        <section>
          <div className="pb-6 border-b border-[#E6E3DC]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
              Brand Heritage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#27251F]">
              Decades of French Hospitality
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HERITAGE_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="border border-[#E6E3DC] rounded-lg p-6 bg-[#FAF9F6] flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-3xl font-black tabular-nums text-[#DA291C]">
                    {milestone.year}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#27251F] mt-3">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5E5A52] leading-relaxed">
                    {milestone.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Food Quality & French Sourcing */}
        <section id="sourcing" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Ingredient Sourcing &amp; Quality
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#27251F] text-balance">
              Partnering With Thousands of French Farmers &amp; Ranchers
            </h2>
            <p className="text-base text-[#5E5A52] leading-relaxed">
              More than 80% of McDonald&apos;s France core raw agricultural ingredients—including beef, wheat for burger buns, potatoes for French fries, and salad greens—come from French agricultural sectors.
            </p>
            <ul className="space-y-3 text-sm text-[#27251F] pt-2">
              <li className="pb-3 border-b border-[#E6E3DC]">
                <strong>Boviwell Animal Welfare Program:</strong> Supporting French cattle breeders in evaluating and continuously improving pasture, housing, and herd welfare.
              </li>
              <li className="pb-3 border-b border-[#E6E3DC]">
                <strong>Free-Range Eggs &amp; 100% Pure Beef:</strong> Morning McMuffins feature freshly cracked French free-range eggs, while signature burgers use 100% pure beef seasoned on the grill.
              </li>
              <li>
                <strong>100% Chicken Breast &amp; Wild-Caught White Fish:</strong> Chicken McNuggets are made with 100% chicken breast meat, alongside wild-caught Alaskan pollock in Filet-O-Fish.
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-[#E6E3DC] bg-[#FAF9F6] p-6">
              <img
                src={IMAGE_ASSETS.wrapsSalads}
                alt="Official McDonald’s France Caesar salad with fresh greens"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-contain"
              />
            </div>
          </div>
        </section>

        {/* 3. Sustainability & Reusable Tableware */}
        <section
          id="sustainability"
          className="bg-[#FAF9F6] border border-[#E6E3DC] rounded-lg p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-lg overflow-hidden border border-[#E6E3DC] bg-white p-6">
              <img
                src={IMAGE_ASSETS.coldDrinks}
                alt="Official McDonald’s reusable beverage glass with chilled Coca-Cola"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-contain"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              Environmental Transition
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#27251F] text-balance">
              Leading the Transition to Reusable Dine-In Tableware
            </h2>
            <p className="text-base text-[#5E5A52] leading-relaxed">
              Beginning in 2022 ahead of France&apos;s circular-economy AGEC regulation, McDonald&apos;s France transformed dine-in service by replacing single-use cups, fry containers, and burger wrappers with durable, washable reusable tableware.
            </p>
            <p className="text-sm text-[#5E5A52] leading-relaxed">
              Alongside waste-sorting stations in dining rooms and paper-based takeaway solutions, this commitment reduces single-use packaging tonnage every year while keeping food warm and crisp from kitchen to table.
            </p>
          </div>
        </section>

        {/* 4. Restaurant Experience CTA */}
        <section className="bg-[#FFC72C] text-[#27251F] rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
              In-Restaurant Experience
            </p>
            <h2 className="font-display text-3xl font-black tracking-tight">
              Table Service, Digital Kiosks &amp; McCafé Hospitality
            </h2>
            <p className="text-sm text-[#27251F]/85 leading-relaxed">
              Order at self-service kiosks, take a seat, and let our restaurant teams deliver your meal straight to your table—or use Click &amp; Collect across participating locations in France.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/menu')}
              className="inline-flex items-center gap-2 bg-[#DA291C] hover:bg-[#B51E13] text-white px-6 py-3.5 rounded-md text-sm font-bold cursor-pointer"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="bg-[#27251F] hover:bg-black text-white px-6 py-3.5 rounded-md text-sm font-bold cursor-pointer"
            >
              Find a Restaurant
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
