import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, MapPin, CheckCircle2 } from 'lucide-react';
import { REGIONAL_HUBS } from '../data/brandData';
import type { TrayItem } from '../utils/menuLogic';
import { GoldenArches } from './BrandMark';

import { ProductVisual } from './ProductVisual';

interface OrderTrayDrawerProps {
  isOpen: boolean;
  tray: TrayItem[];
  selectedHubId: string;
  onClose: () => void;
  onSelectHub: (hubId: string) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onClearTray: () => void;
  onExploreMenu: () => void;
}

export const OrderTrayDrawer: React.FC<OrderTrayDrawerProps> = ({
  isOpen,
  tray,
  selectedHubId,
  onClose,
  onSelectHub,
  onUpdateQuantity,
  onClearTray,
  onExploreMenu,
}) => {
  const [submittedOrderRef, setSubmittedOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSubmittedOrderRef(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeHub =
    REGIONAL_HUBS.find((h) => h.id === selectedHubId) ?? REGIONAL_HUBS[0];

  const handleConfirmPreview = () => {
    const code = `MCD-${String(1000 + tray.length * 137).slice(0, 4)}`;
    setSubmittedOrderRef(code);
    onClearTray();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#27251F]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-tray-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E6E3DC]">
        <div className="px-6 py-5 border-b border-[#E6E3DC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <GoldenArches className="w-7 h-6" />
            <h2 id="order-tray-title" className="font-display text-lg font-extrabold text-[#27251F]">
              Your Order Tray
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedOrderRef(null);
              onClose();
            }}
            aria-label="Close order tray"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E6E3DC] text-[#27251F] hover:bg-[#F3F1ED] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Pickup Region Selector */}
        <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E6E3DC]">
          <label
            htmlFor="tray-hub-select"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#5E5A52] mb-2"
          >
            <MapPin className="w-3.5 h-3.5 text-[#DA291C]" aria-hidden="true" />
            <span>Pickup Area in France</span>
          </label>
          <select
            id="tray-hub-select"
            value={activeHub.id}
            onChange={(e) => onSelectHub(e.target.value)}
            className="w-full bg-white border border-[#E6E3DC] rounded-md px-3 py-2.5 text-sm font-medium text-[#27251F] focus:outline-2 focus:outline-[#DA291C]"
          >
            {REGIONAL_HUBS.map((hub) => (
              <option key={hub.id} value={hub.id}>
                {hub.city} ({hub.postcodePrefix}) · {hub.region}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-[#5E5A52]">
            Local pricing and exact item availability are confirmed at your selected restaurant.
          </p>
        </div>

        {/* Tray Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedOrderRef ? (
            <div className="bg-[#FAF9F6] border border-[#E6E3DC] rounded-lg p-6 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#DA291C] mx-auto" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5E5A52]">
                  Order Preview Saved
                </p>
                <h3 className="font-display text-xl font-extrabold text-[#27251F] tabular-nums">
                  {submittedOrderRef}
                </h3>
              </div>
              <p className="text-sm text-[#5E5A52] leading-relaxed">
                Your Click &amp; Collect selection for <strong className="text-[#27251F]">{activeHub.city}</strong> is ready. Final checkout and local restaurant pricing are completed on the official McDonald&apos;s France ordering service.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="https://www.mcdonalds.fr/restaurants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center bg-[#DA291C] hover:bg-[#B51E13] text-white px-5 py-3 rounded-md text-sm font-bold transition-colors"
                >
                  Open McDonald&apos;s France Ordering
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedOrderRef(null);
                    onClose();
                    onExploreMenu();
                  }}
                  className="inline-flex justify-center items-center bg-[#F3F1ED] hover:bg-[#E6E3DC] text-[#27251F] px-5 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer"
                >
                  Browse More Products
                </button>
              </div>
            </div>
          ) : tray.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-display text-lg font-bold text-[#27251F]">
                Your tray is empty
              </p>
              <p className="text-sm text-[#5E5A52] max-w-xs mx-auto">
                Explore burgers, Chicken McNuggets, McWrap classics, breakfast muffins, or McFlurry desserts to build your Click &amp; Collect selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="inline-flex items-center justify-center bg-[#DA291C] hover:bg-[#B51E13] text-white px-6 py-3 rounded-md text-sm font-bold transition-colors cursor-pointer"
              >
                Explore Our Menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6E3DC]">
              {tray.map((item) => (
                <li key={item.key} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <ProductVisual
                      name={item.name}
                      category={item.category}
                      photoAsset={item.photoAsset}
                      variant="thumb"
                      aspectClass="w-14 h-14 shrink-0 rounded-md border border-[#E6E3DC]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#5E5A52] truncate">
                        {item.category} · {item.variationLabel}
                      </p>
                      <p className="font-display text-base font-bold text-[#27251F] mt-0.5 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5E5A52] mt-0.5">
                        Price set at restaurant
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, -1)}
                      aria-label={`Decrease quantity of ${item.name} (${item.variationLabel})`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E6E3DC] hover:bg-[#F3F1ED] text-[#27251F] cursor-pointer"
                    >
                      {item.quantity === 1 ? (
                        <Trash2 className="w-4 h-4 text-[#DA291C]" aria-hidden="true" />
                      ) : (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                    <span className="w-6 text-center text-sm font-bold tabular-nums text-[#27251F]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, 1)}
                      aria-label={`Increase quantity of ${item.name} (${item.variationLabel})`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E6E3DC] hover:bg-[#F3F1ED] text-[#27251F] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {tray.length > 0 && !submittedOrderRef && (
          <div className="p-6 border-t border-[#E6E3DC] bg-[#FAF9F6] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5E5A52]">Selected items</span>
              <span className="font-bold tabular-nums text-[#27251F]">
                {tray.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5E5A52]">Total</span>
              <span className="font-semibold text-[#27251F]">
                Confirmed at {activeHub.city} restaurant
              </span>
            </div>
            <button
              type="button"
              onClick={handleConfirmPreview}
              className="w-full bg-[#DA291C] hover:bg-[#B51E13] text-white py-3.5 px-6 rounded-md text-sm font-bold transition-colors cursor-pointer"
            >
              Confirm Click &amp; Collect Preview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
