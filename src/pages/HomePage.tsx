import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { HERO_CAMPAIGN_IMAGE, INSTAGRAM_LOOKBOOK } from '../data/products';
import { Category, PageId, Product } from '../types';

interface HomePageProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageId, category?: Category) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onNavigate,
}) => {
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 3);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-[#E6DDD4] bg-[#F2EAE1]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E5451]">
              Autumn / Winter Collection
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-tight text-[#231F1E] text-balance">
              Style Your Way. Be Your Own SHE.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#6B524B]">
              Effortless dresses, tailored linen co-ords, and relaxed silhouettes designed for modern
              women who move with quiet confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop', 'All')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] transition-colors duration-150 hover:bg-[#8E5451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451] whitespace-nowrap shrink-0"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#231F1E]/20 bg-transparent px-5 py-3 text-sm font-medium text-[#231F1E] transition-colors duration-150 hover:border-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451] whitespace-nowrap shrink-0"
              >
                Our Story
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg border border-[#E6DDD4] bg-[#E7DDD1]">
              <img
                src={HERO_CAMPAIGN_IMAGE}
                alt="Two women walking through a sunlit sandstone courtyard wearing SHE Clothing dusty rose and soft beige linen dresses"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center lg:aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6DDD4] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              Just Landed
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#231F1E]">
              New Arrivals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'All')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231F1E] underline decoration-[#8E5451]/50 underline-offset-4 transition-colors hover:text-[#8E5451] whitespace-nowrap shrink-0"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* Editorial Promotional Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-lg border border-[#E6DDD4] bg-[#EEDAD8]/45 p-8 sm:p-10 md:grid-cols-12 lg:p-12">
          <div className="md:col-span-8">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              The Breathable Linen & Tailored Edit
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#231F1E] text-balance sm:text-4xl">
              Complimentary Pan-India Shipping on Orders Above ₹2,999
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6B524B]">
              Crafted in small batches using breathable European flax, organic combed cotton, and
              soft beechwood modal—with effortless 7-day size exchanges.
            </p>
          </div>
          <div className="flex md:col-span-4 md:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('shop', 'Co-ord Sets')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8E5451] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#774340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] whitespace-nowrap shrink-0"
            >
              <span>Shop Co-ord Sets</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6DDD4] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              Customer Favourites
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#231F1E]">
              Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'Dresses')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231F1E] underline decoration-[#8E5451]/50 underline-offset-4 transition-colors hover:text-[#8E5451] whitespace-nowrap shrink-0"
          >
            <span>Browse Dresses</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* Instagram Lookbook Integration */}
      <section className="border-t border-[#E6DDD4] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
                Styled by Our Community
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#231F1E]">
                @sheclothing.in
              </h2>
            </div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#231F1E] underline decoration-[#8E5451]/50 underline-offset-4 hover:text-[#8E5451] whitespace-nowrap shrink-0"
            >
              <Instagram className="h-4 w-4 text-[#8E5451]" aria-hidden="true" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {INSTAGRAM_LOOKBOOK.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectProduct(entry.productId)}
                className="group relative overflow-hidden rounded-lg border border-[#E6DDD4] bg-[#F2EAE1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={entry.image}
                    alt={entry.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 text-white">
                  <p className="text-[11px] font-medium tracking-wider uppercase text-white/85">
                    {entry.city}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-white">
                    {entry.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
