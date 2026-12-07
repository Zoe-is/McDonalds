import React, { useEffect, useState } from 'react';
import type { IllustrationKind } from '../data/menuData';

interface ProductVisualProps {
  name: string;
  category: string;
  photoAsset?: string;
  illustration: IllustrationKind;
  className?: string;
  aspectClass?: string;
  preferIllustration?: boolean;
}

const StudioIllustration: React.FC<{
  kind: IllustrationKind;
  name: string;
  category: string;
}> = ({ kind, name, category }) => {
  const renderArtwork = () => {
    switch (kind) {
      case 'burger-double':
      case 'burger-classic':
      case 'burger-ciabatta':
      case 'chicken-burger':
      case 'fish-sandwich':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="152" rx="74" ry="10" fill="#27251F" fillOpacity="0.1" />
            {/* Bottom bun */}
            <path d="M56 124C56 116 62 112 70 112H170C178 112 184 116 184 124V132C184 140 176 144 166 144H74C64 144 56 140 56 132V124Z" fill="#FFC72C" />
            {/* Patty */}
            <rect x="50" y="96" width="140" height="16" rx="8" fill={kind === 'chicken-burger' ? '#E0AB16' : kind === 'fish-sandwich' ? '#FFC72C' : '#27251F'} />
            {kind === 'burger-double' && (
              <rect x="52" y="76" width="136" height="14" rx="7" fill="#27251F" />
            )}
            {/* Cheese */}
            <path d="M58 94H182L166 106L142 94L120 107L96 94L74 105L58 94Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            {/* Signature sauce / tomato */}
            <rect x="64" y={kind === 'burger-double' ? 68 : 88} width="112" height="6" rx="3" fill="#DA291C" />
            {/* Top bun */}
            <path
              d={
                kind === 'burger-ciabatta'
                  ? 'M54 66C54 42 74 34 120 34C166 34 186 42 186 66V72H54V66Z'
                  : 'M56 70C56 40 84 26 120 26C156 26 184 40 184 70H56Z'
              }
              fill="#FFC72C"
              stroke="#27251F"
              strokeWidth="2.5"
            />
            {kind !== 'fish-sandwich' && kind !== 'burger-ciabatta' && (
              <g fill="#FFFFFF">
                <ellipse cx="92" cy="46" rx="4" ry="2" />
                <ellipse cx="118" cy="40" rx="4" ry="2" />
                <ellipse cx="144" cy="46" rx="4" ry="2" />
                <ellipse cx="105" cy="56" rx="4" ry="2" />
                <ellipse cx="132" cy="55" rx="4" ry="2" />
              </g>
            )}
          </svg>
        );
      case 'fries':
      case 'potatoes':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="156" rx="60" ry="8" fill="#27251F" fillOpacity="0.1" />
            {/* Fries sticks */}
            <rect x="80" y="28" width="12" height="72" rx="3" transform="rotate(-8 80 28)" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="96" y="22" width="12" height="76" rx="3" transform="rotate(-3 96 22)" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="114" y="18" width="12" height="80" rx="3" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="132" y="22" width="12" height="76" rx="3" transform="rotate(4 132 22)" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            <rect x="148" y="30" width="12" height="68" rx="3" transform="rotate(9 148 30)" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
            {/* Red carton */}
            <path d="M72 74C96 86 144 86 168 74L156 148H84L72 74Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M104 126C104 106 110 96 115 96C119 96 120 105 120 112C120 105 121 96 125 96C130 96 136 106 136 126" stroke="#FFC72C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'chicken-nuggets':
      case 'veggie-nuggets':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="152" rx="70" ry="9" fill="#27251F" fillOpacity="0.1" />
            <rect x="52" y="88" width="136" height="56" rx="6" fill={kind === 'veggie-nuggets' ? '#27251F' : '#DA291C'} />
            <rect x="64" y="54" width="44" height="34" rx="14" transform="rotate(-10 64 54)" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="102" y="44" width="46" height="36" rx="15" transform="rotate(6 102 44)" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <rect x="138" y="58" width="42" height="34" rx="14" transform="rotate(14 138 58)" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
            <text x="120" y="122" textAnchor="middle" fill="#FFC72C" fontSize="14" fontWeight="800" fontFamily="Archivo, sans-serif">
              {kind === 'veggie-nuggets' ? 'VEGGIE' : 'MCNUGGETS'}
            </text>
          </svg>
        );
      case 'mcflurry':
      case 'pastry-sweet':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="54" ry="8" fill="#27251F" fillOpacity="0.1" />
            {kind === 'mcflurry' ? (
              <>
                <path d="M96 64C96 42 120 28 120 28C120 28 144 42 144 64H96Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
                <path d="M84 70H156L146 146H94L84 70Z" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
                <rect x="86" y="70" width="68" height="16" fill="#DA291C" />
                <rect x="126" y="16" width="8" height="58" rx="3" transform="rotate(14 126 16)" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
                <circle cx="112" cy="52" r="3" fill="#27251F" />
                <circle cx="126" cy="46" r="3" fill="#DA291C" />
                <circle cx="120" cy="58" r="2.5" fill="#FFC72C" />
              </>
            ) : (
              <>
                <rect x="62" y="76" width="116" height="56" rx="22" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
                <circle cx="98" cy="102" r="6" fill="#27251F" />
                <circle cx="136" cy="96" r="7" fill="#DA291C" />
                <circle cx="122" cy="116" r="5" fill="#27251F" />
              </>
            )}
          </svg>
        );
      case 'cold-drink':
      case 'hot-drink':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="156" rx="48" ry="8" fill="#27251F" fillOpacity="0.1" />
            {kind === 'cold-drink' ? (
              <>
                <rect x="118" y="18" width="7" height="44" rx="3" transform="rotate(10 118 18)" fill="#DA291C" />
                <path d="M86 58H154L144 148H96L86 58Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
                <rect x="82" y="48" width="76" height="12" rx="4" fill="#FFFFFF" stroke="#27251F" strokeWidth="2.5" />
                <rect x="96" y="88" width="48" height="28" rx="4" fill="#DA291C" />
              </>
            ) : (
              <>
                <path d="M82 58H152L142 146H92L82 58Z" fill="#27251F" />
                <path d="M150 74H164C172 74 176 82 176 92C176 102 172 110 164 110H147" stroke="#27251F" strokeWidth="5" fill="none" />
                <rect x="86" y="86" width="62" height="22" fill="#FFC72C" />
                <path d="M104 42C104 34 110 34 110 26M124 42C124 34 130 34 130 26" stroke="#DA291C" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
          </svg>
        );
      case 'mcmuffin':
      case 'viennoiserie':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="150" rx="68" ry="9" fill="#27251F" fillOpacity="0.1" />
            {kind === 'mcmuffin' ? (
              <>
                <rect x="64" y="114" width="112" height="24" rx="10" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
                <rect x="60" y="96" width="120" height="16" rx="6" fill="#FFFFFF" stroke="#27251F" strokeWidth="2" />
                <rect x="66" y="82" width="108" height="12" rx="4" fill="#DA291C" />
                <rect x="64" y="54" width="112" height="26" rx="12" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path d="M56 122C64 76 96 54 120 54C144 54 176 76 184 122C162 132 78 132 56 122Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
                <path d="M88 64L80 124M120 54V128M152 64L160 124" stroke="#27251F" strokeWidth="2" />
              </>
            )}
          </svg>
        );
      case 'wrap':
      case 'salad':
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="152" rx="68" ry="9" fill="#27251F" fillOpacity="0.1" />
            {kind === 'wrap' ? (
              <>
                <path d="M74 62L142 36L172 116L104 142L74 62Z" fill="#FFC72C" stroke="#27251F" strokeWidth="2.5" />
                <path d="M76 94L154 64L172 116L104 142L76 94Z" fill="#DA291C" />
                <circle cx="110" cy="56" r="10" fill="#FFFFFF" stroke="#27251F" strokeWidth="2" />
              </>
            ) : (
              <>
                <path d="M56 84H184L166 138H74L56 84Z" fill="#27251F" />
                <circle cx="90" cy="74" r="18" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
                <circle cx="122" cy="68" r="20" fill="#FFFFFF" stroke="#27251F" strokeWidth="2" />
                <circle cx="152" cy="74" r="17" fill="#FFC72C" stroke="#27251F" strokeWidth="2" />
                <circle cx="118" cy="70" r="6" fill="#DA291C" />
              </>
            )}
          </svg>
        );
      case 'happy-meal':
      default:
        return (
          <svg viewBox="0 0 240 180" className="w-40 h-32" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="62" ry="9" fill="#27251F" fillOpacity="0.1" />
            <rect x="68" y="62" width="104" height="84" rx="4" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M68 62L120 38L172 62H68Z" fill="#DA291C" stroke="#27251F" strokeWidth="2.5" />
            <path d="M98 118C98 92 106 80 112 80C117 80 120 92 120 102C120 92 123 80 128 80C134 80 142 92 142 118" stroke="#FFC72C" strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-[#FAF9F6] p-6 select-none relative"
      role="img"
      aria-label={`${name} — ${category}`}
    >
      <div className="absolute top-3 left-4 text-[11px] font-semibold tracking-wider uppercase text-[#5E5A52]">
        {category}
      </div>
      {renderArtwork()}
    </div>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  category,
  photoAsset,
  illustration,
  className = '',
  aspectClass = 'aspect-[4/3]',
  preferIllustration = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoAsset]);

  const showPhoto = Boolean(photoAsset) && !preferIllustration && !imgFailed;

  return (
    <div className={`relative overflow-hidden bg-[#FAF9F6] ${aspectClass} ${className}`}>
      {showPhoto ? (
        <img
          src={photoAsset}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain p-4 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <StudioIllustration kind={illustration} name={name} category={category} />
      )}
    </div>
  );
};
