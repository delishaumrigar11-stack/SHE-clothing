import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ALL_SIZES, CATEGORIES } from '../data/products';
import { Category, Product, SizeOption } from '../types';

interface ShopPageProps {
  products: Product[];
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type CollectionFilter = 'all' | 'new' | 'bestsellers';

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<SizeOption | 'All'>('All');
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (collectionFilter === 'new' && !product.isNewArrival) {
        return false;
      }
      if (collectionFilter === 'bestsellers' && !product.isBestSeller) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [products, selectedCategory, selectedSize, collectionFilter, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedSize !== 'All' ||
    collectionFilter !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    onSelectCategory('All');
    setSelectedSize('All');
    setCollectionFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="border-b border-[#E6DDD4] pb-6">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
          Curated Womenswear
        </p>
        <div className="mt-1 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="font-display text-4xl font-medium tracking-tight text-[#231F1E]">
            Shop Our Collection
          </h1>
          <p className="text-sm text-[#6B524B] tabular-nums">
            Showing {filteredProducts.length} of {products.length} pieces
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Clothing categories">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat)}
              className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451] ${
                isActive
                  ? 'bg-[#231F1E] text-[#FAF7F4]'
                  : 'border border-[#E6DDD4] bg-white text-[#6B524B] hover:border-[#231F1E]/40 hover:text-[#231F1E]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search, Secondary Filters, and Sort Toolbar */}
      <div className="mt-5 flex flex-col gap-3 rounded-lg border border-[#E6DDD4] bg-[#F2EAE1]/60 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B524B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dresses, blazers, linen..."
            aria-label="Search products"
            className="h-10 w-full rounded-md border border-[#E6DDD4] bg-white pl-9 pr-3 text-sm text-[#231F1E] placeholder:text-[#6B524B]/65 focus:border-[#8E5451] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6B524B]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter:</span>
          </div>

          <select
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value as CollectionFilter)}
            aria-label="Filter by collection edit"
            className="h-10 rounded-md border border-[#E6DDD4] bg-white px-3 text-xs font-medium text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
          >
            <option value="all">All Edits</option>
            <option value="new">New Arrivals</option>
            <option value="bestsellers">Best Sellers</option>
          </select>

          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value as SizeOption | 'All')}
            aria-label="Filter by size"
            className="h-10 rounded-md border border-[#E6DDD4] bg-white px-3 text-xs font-medium text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
          >
            <option value="All">All Sizes</option>
            {ALL_SIZES.map((sz) => (
              <option key={sz} value={sz}>
                Size {sz}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 rounded-md border border-[#E6DDD4] bg-white px-3 text-xs font-medium text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#E6DDD4] bg-white px-3 text-xs font-medium text-[#8E5451] hover:border-[#8E5451] whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-lg border border-[#E6DDD4] bg-white px-6 py-14 text-center">
          <h2 className="font-display text-2xl font-medium text-[#231F1E]">
            No pieces match your current filters
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B524B]">
            Try clearing one of your category, size, or search filters to view our full wardrobe.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#231F1E] px-5 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
