import React, { useState } from 'react';
import { Product } from '../types';

interface AtelierVisualProps {
  image?: string;
  atelierPlateVariant?: Product['atelierPlateVariant'];
  alt: string;
  className?: string;
  aspectClassName?: string;
  accentHex?: string;
  title?: string;
}

export const AtelierVisual: React.FC<AtelierVisualProps> = ({
  image,
  atelierPlateVariant,
  alt,
  className = '',
  aspectClassName = 'aspect-[3/4]',
  accentHex = '#C68C88',
  title = 'SHE Atelier',
}) => {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFE7DD] ${aspectClassName} ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#F2EAE1] p-5 text-[#231F1E] ${aspectClassName} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 11px, rgba(107,82,75,0.08) 12px), repeating-linear-gradient(90deg, transparent, transparent 11px, rgba(107,82,75,0.06) 12px)',
        }}
      />

      <div className="relative flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#6B524B]">
        <span>Atelier Pattern</span>
        <span className="h-3.5 w-3.5 rounded-full border border-[#231F1E]/20" style={{ backgroundColor: accentHex }} />
      </div>

      <div className="relative my-auto flex items-center justify-center py-4">
        {atelierPlateVariant === 'linen-trench' ? (
          <svg viewBox="0 0 180 220" className="h-44 w-36 stroke-[#231F1E]" fill="none" strokeWidth="1.35">
            <path d="M58 34 L75 26 L90 42 L105 26 L122 34 L148 52 L138 96 L122 92 L122 162 L58 162 L58 92 L42 96 L32 52 Z" fill="#FAF7F4" fillOpacity="0.65" />
            <path d="M75 26 L90 74 L105 26" />
            <path d="M90 74 L90 162" strokeDasharray="3 3" />
            <path d="M58 118 L122 118" />
            <circle cx="82" cy="96" r="2.2" fill="#231F1E" />
            <circle cx="98" cy="96" r="2.2" fill="#231F1E" />
            <circle cx="82" cy="134" r="2.2" fill="#231F1E" />
            <circle cx="98" cy="134" r="2.2" fill="#231F1E" />
          </svg>
        ) : atelierPlateVariant === 'pleated-skirt' ? (
          <svg viewBox="0 0 180 220" className="h-44 w-36 stroke-[#231F1E]" fill="none" strokeWidth="1.35">
            <path d="M58 44 L72 44 L76 62 C84 68 96 68 104 62 L108 44 L122 44 L132 108 C132 128 118 158 90 158 C62 158 48 128 48 108 Z" fill="#FAF7F4" fillOpacity="0.65" />
            <path d="M62 28 L66 44 M118 28 L114 44" />
            <path d="M70 92 Q90 100 110 92" />
            <path d="M66 108 Q90 116 114 108" strokeDasharray="2 3" />
            <path d="M90 66 L90 154" strokeDasharray="3 3" />
          </svg>
        ) : (
          <svg viewBox="0 0 180 220" className="h-44 w-36 stroke-[#231F1E]" fill="none" strokeWidth="1.35">
            <path d="M66 28 L114 28 L128 46 L122 78 L114 76 L132 186 L48 186 L66 76 L58 78 L52 46 Z" fill="#FAF7F4" fillOpacity="0.65" />
            <path d="M78 28 L90 54 L102 28" />
            <path d="M72 68 L108 68" />
            <path d="M80 68 L74 186 M90 68 L90 186 M100 68 L106 186" strokeDasharray="2 3" />
          </svg>
        )}
      </div>

      <div className="relative border-t border-[#231F1E]/10 pt-3">
        <p className="font-display text-base italic text-[#231F1E] truncate">{title}</p>
        <p className="text-[11px] text-[#6B524B]">Small-batch natural textile study</p>
      </div>
    </div>
  );
};
