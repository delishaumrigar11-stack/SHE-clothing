import React, { useEffect, useState } from 'react';
import { Check, Heart, Ruler, ShoppingBag, Star, X } from 'lucide-react';
import { AtelierVisual } from '../components/AtelierVisual';
import { ProductCard } from '../components/ProductCard';
import { formatINR, SIZE_CHART } from '../data/products';
import { Category, ColorOption, PageId, Product, Review, SizeOption } from '../types';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: SizeOption, color: ColorOption) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (page: PageId, category?: Category) => void;
  onAddReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  wishlistIds,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
  onAddReview,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<0 | 1 | 2>(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Review form state
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCity, setReviewerCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSize, setReviewSize] = useState<SizeOption>(product.sizes[0]);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setActiveGalleryIdx(0);
    setAddedFeedback(false);
    setReviewSubmitted(false);
    setReviewFormOpen(false);
  }, [product.id, product.colors, product.sizes]);

  useEffect(() => {
    if (!sizeGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeGuideOpen]);

  const similarProducts = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2600);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      author: reviewerName.trim(),
      city: reviewerCity.trim() || 'India',
      rating: reviewRating,
      title: reviewTitle.trim() || 'Verified Customer Review',
      comment: reviewComment.trim(),
      verifiedSize: reviewSize,
    });
    setReviewerName('');
    setReviewerCity('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewFormOpen(false);
    setReviewSubmitted(true);
  };

  const plateVariantForProduct =
    product.atelierPlateVariant ??
    (product.category === 'Tailored Blazers'
      ? 'linen-trench'
      : product.category === 'Tops & Blouses'
      ? 'pleated-skirt'
      : 'kaftan-dress');

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6B524B]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-[#231F1E] transition-colors"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate('shop', 'All')}
          className="hover:text-[#231F1E] transition-colors"
        >
          Shop
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate('shop', product.category)}
          className="hover:text-[#231F1E] transition-colors"
        >
          {product.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#231F1E]">{product.name}</span>
      </nav>

      {/* Main Contiguous Purchase Module */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Gallery */}
        <div className="lg:sticky lg:top-24 lg:col-span-7">
          <div className="overflow-hidden rounded-lg border border-[#E6DDD4] bg-white">
            {activeGalleryIdx === 0 && (
              <AtelierVisual
                image={product.image}
                atelierPlateVariant={plateVariantForProduct}
                alt={`${product.name} primary look`}
                accentHex={selectedColor.hex}
                title={product.name}
              />
            )}

            {activeGalleryIdx === 1 && (
              <AtelierVisual
                atelierPlateVariant={plateVariantForProduct}
                alt={`${product.name} architectural silhouette sketch`}
                accentHex={selectedColor.hex}
                title={`${product.name} — Atelier Pattern`}
              />
            )}

            {activeGalleryIdx === 2 && (
              <div className="flex aspect-[3/4] flex-col justify-between bg-[#F2EAE1] p-8 sm:p-12">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
                    Textile & Fit Notes
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium text-[#231F1E]">
                    {selectedColor.name}
                  </h2>
                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className="h-10 w-10 rounded-full border border-[#231F1E]/20"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span className="text-sm text-[#6B524B]">
                      Natural dye-lot finish tailored for breathable daily wear
                    </span>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[#231F1E]/10 pt-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                      Fit Guidance
                    </p>
                    <p className="mt-1 text-sm text-[#6B524B]">{product.fitNote}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                      Composition & Care
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#6B524B]">
                      {product.fabricAndCare.map((line) => (
                        <li key={line}>· {line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail Switcher */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { idx: 0 as const, label: product.image ? 'Studio Look' : 'Pattern View' },
              { idx: 1 as const, label: 'Silhouette Plate' },
              { idx: 2 as const, label: 'Fabric & Fit' },
            ].map((thumb) => (
              <button
                key={thumb.idx}
                type="button"
                onClick={() => setActiveGalleryIdx(thumb.idx)}
                className={`min-h-[44px] rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                  activeGalleryIdx === thumb.idx
                    ? 'border-[#231F1E] bg-[#231F1E] text-[#FAF7F4]'
                    : 'border-[#E6DDD4] bg-white text-[#6B524B] hover:border-[#231F1E]/40 hover:text-[#231F1E]'
                }`}
              >
                {thumb.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Sticky Purchase Details */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#8E5451]">
            <span>{product.category}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.tag}</span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-[#231F1E] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-2xl font-semibold text-[#231F1E] tabular-nums">
              {formatINR(product.price)}
            </p>
            <a
              href="#customer-reviews"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B524B] hover:text-[#231F1E]"
            >
              <Star className="h-3.5 w-3.5 fill-[#8E5451] text-[#8E5451]" aria-hidden="true" />
              <span className="tabular-nums font-semibold text-[#231F1E]">{product.rating.toFixed(1)}</span>
              <span>({product.reviews.length} reviews)</span>
            </a>
          </div>
          <p className="mt-1 text-xs text-[#6B524B]">Inclusive of all taxes · In stock & ready to dispatch</p>

          <p className="mt-5 text-sm leading-relaxed text-[#6B524B]">{product.description}</p>

          {/* Colour Selector */}
          <div className="mt-7 border-t border-[#E6DDD4] pt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold tracking-wider uppercase text-[#231F1E]">Colour</span>
              <span className="text-[#6B524B]">{selectedColor.name}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select colour ${color.name}`}
                    aria-pressed={isSelected}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform ${
                      isSelected
                        ? 'scale-105 border-2 border-[#231F1E] ring-2 ring-[#8E5451]/30'
                        : 'border-[#231F1E]/20 hover:scale-105'
                    }`}
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E5451] underline underline-offset-4 hover:text-[#231F1E]"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Size Guide</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {(['XS', 'S', 'M', 'L', 'XL'] as SizeOption[]).map((sz) => {
                const available = product.sizes.includes(sz);
                const isSelected = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!available}
                    onClick={() => setSelectedSize(sz)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] rounded-md border text-xs font-semibold transition-colors tabular-nums ${
                      !available
                        ? 'cursor-not-allowed border-[#E6DDD4] bg-[#F2EAE1]/50 text-[#6B524B]/40 line-through'
                        : isSelected
                        ? 'border-[#231F1E] bg-[#231F1E] text-[#FAF7F4]'
                        : 'border-[#E6DDD4] bg-white text-[#231F1E] hover:border-[#231F1E]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] transition-colors duration-150 hover:bg-[#8E5451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isWishlisted}
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-medium transition-colors duration-150 ${
                isWishlisted
                  ? 'border-[#8E5451] bg-[#EEDAD8]/45 text-[#8E5451]'
                  : 'border-[#E6DDD4] bg-white text-[#231F1E] hover:border-[#231F1E]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#8E5451]' : ''}`} aria-hidden="true" />
              <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
            </button>
          </div>

          {/* Fabric & Shipping Details */}
          <div className="mt-8 space-y-5 border-t border-[#E6DDD4] pt-6 text-sm text-[#6B524B]">
            <div>
              <h2 className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                Fabric & Care
              </h2>
              <ul className="mt-2 space-y-1.5">
                {product.fabricAndCare.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                Delivery & Exchanges
              </h2>
              <p className="mt-1.5">
                Dispatched within 24–48 hours. Complimentary pan-India shipping above ₹2,999 and
                hassle-free 7-day size exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section id="customer-reviews" className="mt-20 border-t border-[#E6DDD4] pt-14">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              Verified Feedback
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#231F1E]">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-[#6B524B] tabular-nums">
              {product.rating.toFixed(1)} out of 5 stars based on {product.reviews.length} review
              {product.reviews.length === 1 ? '' : 's'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setReviewFormOpen((prev) => !prev);
              setReviewSubmitted(false);
            }}
            className="inline-flex min-h-[42px] items-center rounded-md border border-[#231F1E] px-4 py-2 text-xs font-medium text-[#231F1E] transition-colors hover:bg-[#231F1E] hover:text-[#FAF7F4]"
          >
            {reviewFormOpen ? 'Close Review Form' : 'Write a Review'}
          </button>
        </div>

        {reviewSubmitted && (
          <div className="mt-6 rounded-md border border-[#8E5451]/30 bg-[#EEDAD8]/40 px-4 py-3 text-sm text-[#231F1E]">
            Thank you for sharing your review. It is now visible below.
          </div>
        )}

        {reviewFormOpen && (
          <form
            onSubmit={handleReviewSubmit}
            className="mt-6 rounded-lg border border-[#E6DDD4] bg-white p-6"
          >
            <h3 className="font-display text-xl font-medium text-[#231F1E]">Share Your Fit & Experience</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-name">
                  Your Name *
                </label>
                <input
                  id="rev-name"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="mt-1 h-10 w-full rounded-md border border-[#E6DDD4] px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-city">
                  City
                </label>
                <input
                  id="rev-city"
                  value={reviewerCity}
                  onChange={(e) => setReviewerCity(e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="mt-1 h-10 w-full rounded-md border border-[#E6DDD4] px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-size">
                    Size
                  </label>
                  <select
                    id="rev-size"
                    value={reviewSize}
                    onChange={(e) => setReviewSize(e.target.value as SizeOption)}
                    className="mt-1 h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-2 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                  >
                    {product.sizes.map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-rating">
                    Rating
                  </label>
                  <select
                    id="rev-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-md border border-[#E6DDD4] bg-white px-2 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-title">
                Headline
              </label>
              <input
                id="rev-title"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Summarize your thoughts"
                className="mt-1 h-10 w-full rounded-md border border-[#E6DDD4] px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-[#231F1E]" htmlFor="rev-comment">
                Your Review *
              </label>
              <textarea
                id="rev-comment"
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Tell us about the fabric, drape, and sizing..."
                className="mt-1 w-full rounded-md border border-[#E6DDD4] p-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:outline-none"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="min-h-[42px] rounded-md bg-[#231F1E] px-5 py-2 text-xs font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {product.reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-lg border border-[#E6DDD4] bg-white p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < review.rating
                          ? 'fill-[#8E5451] text-[#8E5451]'
                          : 'text-[#E6DDD4]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#6B524B] tabular-nums">{review.date}</span>
              </div>

              <h3 className="mt-3 text-sm font-semibold text-[#231F1E]">{review.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524B]">{review.comment}</p>

              <div className="mt-4 flex items-center gap-2 border-t border-[#E6DDD4] pt-3 text-xs text-[#6B524B]">
                <span className="font-medium text-[#231F1E]">{review.author}</span>
                <span aria-hidden="true">·</span>
                <span>{review.city}</span>
                <span aria-hidden="true">·</span>
                <span>Size {review.verifiedSize}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Similar Product Recommendations */}
      <section className="mt-20 border-t border-[#E6DDD4] pt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              Complete the Wardrobe
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#231F1E]">
              You May Also Like
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'All')}
            className="text-sm font-medium text-[#231F1E] underline decoration-[#8E5451]/50 underline-offset-4 hover:text-[#8E5451]"
          >
            View All
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {similarProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-[#E6DDD4] bg-[#FAF7F4] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E6DDD4] pb-4">
              <div>
                <h2 id="size-guide-title" className="font-display text-2xl font-medium text-[#231F1E]">
                  SHE Clothing Size Guide
                </h2>
                <p className="mt-1 text-xs text-[#6B524B]">
                  Body measurements in inches. If between sizes, choose your comfort preference.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#6B524B] hover:bg-[#F2EAE1] hover:text-[#231F1E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#E6DDD4] text-[#6B524B]">
                    <th className="py-2.5 pr-3 font-semibold text-[#231F1E]">Size</th>
                    <th className="py-2.5 px-3 font-semibold text-[#231F1E]">UK</th>
                    <th className="py-2.5 px-3 font-semibold text-[#231F1E]">Bust</th>
                    <th className="py-2.5 px-3 font-semibold text-[#231F1E]">Waist</th>
                    <th className="py-2.5 px-3 font-semibold text-[#231F1E]">Hip</th>
                    <th className="py-2.5 pl-3 font-semibold text-[#231F1E]">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DDD4]">
                  {SIZE_CHART.map((row) => (
                    <tr key={row.size} className="text-[#231F1E]">
                      <td className="py-2.5 pr-3 font-semibold">{row.size}</td>
                      <td className="py-2.5 px-3 text-[#6B524B]">{row.uk}</td>
                      <td className="py-2.5 px-3">{row.bustIn}</td>
                      <td className="py-2.5 px-3">{row.waistIn}</td>
                      <td className="py-2.5 px-3">{row.hipIn}</td>
                      <td className="py-2.5 pl-3">{row.lengthIn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-[#6B524B]">
              Need help picking a size? Email care@sheclothing.in with your measurements and our
              studio stylists will advise within 4 business hours.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
