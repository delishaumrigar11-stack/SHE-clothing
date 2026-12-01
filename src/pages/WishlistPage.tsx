import React, { useState } from 'react';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { AtelierVisual } from '../components/AtelierVisual';
import { formatINR } from '../data/products';
import { Category, ColorOption, PageId, Product, SizeOption } from '../types';

interface WishlistPageProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: SizeOption, color: ColorOption) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageId, category?: Category) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));
  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeOption>>({});

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#E6DDD4] pb-6">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
          Saved Wardrobe
        </p>
        <div className="mt-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h1 className="font-display text-4xl font-medium tracking-tight text-[#231F1E]">
            Your Wishlist
          </h1>
          <p className="text-sm text-[#6B524B] tabular-nums">
            {savedProducts.length} saved piece{savedProducts.length === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 rounded-lg border border-[#E6DDD4] bg-white px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-medium text-[#231F1E]">
            Your wishlist is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B524B]">
            Save dresses, co-ord sets, and tailored essentials as you browse so you can revisit
            them anytime.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'All')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
          >
            <span>Explore Collection</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {savedProducts.map((product) => {
            const activeSize =
              selectedSizes[product.id] ?? (product.sizes.includes('M') ? 'M' : product.sizes[0]);
            return (
              <article
                key={product.id}
                className="group flex flex-col rounded-lg border border-[#E6DDD4] bg-white"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="block overflow-hidden rounded-t-[7px] text-left"
                >
                  <AtelierVisual
                    image={product.image}
                    atelierPlateVariant={product.atelierPlateVariant}
                    alt={product.name}
                    accentHex={product.colors[0]?.hex}
                    title={product.name}
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#6B524B]">
                      {product.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="mt-1 text-left text-base font-semibold text-[#231F1E] hover:text-[#8E5451]"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1 text-sm font-medium text-[#231F1E] tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#E6DDD4] pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <label
                        htmlFor={`wishlist-size-${product.id}`}
                        className="text-xs font-medium text-[#6B524B]"
                      >
                        Size
                      </label>
                      <select
                        id={`wishlist-size-${product.id}`}
                        value={activeSize}
                        onChange={(e) =>
                          setSelectedSizes((prev) => ({
                            ...prev,
                            [product.id]: e.target.value as SizeOption,
                          }))
                        }
                        className="h-9 rounded-md border border-[#E6DDD4] bg-white px-2.5 text-xs font-medium text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                      >
                        {product.sizes.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, activeSize, product.colors[0])}
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md bg-[#231F1E] px-4 py-2 text-xs font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md border border-[#E6DDD4] text-[#6B524B] hover:border-[#8E5451] hover:text-[#8E5451]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
