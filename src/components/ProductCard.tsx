import React from 'react';
import { Heart } from 'lucide-react';
import { formatINR } from '../data/products';
import { Product } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
}) => {
  return (
    <article className="group flex flex-col rounded-lg border border-[#E6DDD4] bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(35,31,30,0.18)]">
      <div className="relative overflow-hidden rounded-t-[7px]">
        <button
          type="button"
          onClick={() => onSelectProduct(product.id)}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
          aria-label={`View ${product.name}`}
        >
          <AtelierVisual
            image={product.image}
            atelierPlateVariant={product.atelierPlateVariant}
            alt={`${product.name} — ${product.category}`}
            accentHex={product.colors[0]?.hex}
            title={product.name}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F4]/90 text-[#231F1E] shadow-xs backdrop-blur-xs transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? 'fill-[#8E5451] text-[#8E5451]' : 'text-[#231F1E]'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#6B524B]">
            <span>{product.category}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#8E5451]">{product.tag}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product.id)}
            className="mt-1.5 block text-left font-sans text-base font-semibold leading-snug text-[#231F1E] transition-colors group-hover:text-[#8E5451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
          >
            {product.name}
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between pt-1">
          <span className="text-[15px] font-medium text-[#231F1E] tabular-nums">
            {formatINR(product.price)}
          </span>

          <div className="flex items-center gap-1.5" aria-label="Available colours">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3 w-3 rounded-full border border-[#231F1E]/20"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
