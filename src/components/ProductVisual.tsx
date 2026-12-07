import React, { useEffect, useState } from 'react';

export type ProductVisualVariant = 'card' | 'dark' | 'hero' | 'thumb';

interface ProductVisualProps {
  name: string;
  category: string;
  photoAsset: string;
  alt?: string;
  className?: string;
  aspectClass?: string;
  variant?: ProductVisualVariant;
  loading?: 'lazy' | 'eager';
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  category,
  photoAsset,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  variant = 'card',
  loading = 'lazy',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoAsset]);

  const isDark = variant === 'dark';
  const isThumb = variant === 'thumb';

  const containerBgClass = isDark ? 'bg-[#1F1D18]' : 'bg-white';

  const imgPaddingClass = isThumb ? 'p-1.5' : isDark ? 'p-3' : 'p-4';
  const shadowClass =
    isDark && !isThumb ? 'drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]' : '';

  const accessibleAlt = alt ?? `McDonald’s ${name} — ${category}`;

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${containerBgClass} ${aspectClass} ${className}`}
    >
      {!imgFailed && photoAsset ? (
        <img
          src={photoAsset}
          alt={accessibleAlt}
          referrerPolicy="no-referrer"
          loading={loading}
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-contain ${imgPaddingClass} ${shadowClass} select-none transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-4 text-center ${
            isDark ? 'text-white/80' : 'text-[#5E5A52]'
          }`}
        >
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#DA291C]">
            {category}
          </span>
          <span
            className={`mt-1 font-display text-sm font-extrabold ${
              isDark ? 'text-white' : 'text-[#27251F]'
            }`}
          >
            {name}
          </span>
        </div>
      )}
    </div>
  );
};
