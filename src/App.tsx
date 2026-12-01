/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { INITIAL_PRODUCTS } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartItem, Category, ColorOption, PageId, Product, Review, SizeOption } from './types';

const CART_STORAGE_KEY = 'she_clothing_cart_v1';
const WISHLIST_STORAGE_KEY = 'she_clothing_wishlist_v1';
const REVIEWS_STORAGE_KEY = 'she_clothing_reviews_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [activeProductId, setActiveProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage(WISHLIST_STORAGE_KEY, [])
  );
  const [customReviewsByProduct, setCustomReviewsByProduct] = useState<Record<string, Review[]>>(
    () => readStorage(REVIEWS_STORAGE_KEY, {})
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customReviewsByProduct));
    } catch {
      // ignore storage quota errors
    }
  }, [customReviewsByProduct]);

  const products: Product[] = useMemo(() => {
    return INITIAL_PRODUCTS.map((product) => {
      const added = customReviewsByProduct[product.id];
      if (!added || added.length === 0) return product;
      const mergedReviews = [...added, ...product.reviews];
      const avgRating =
        mergedReviews.reduce((sum, r) => sum + r.rating, 0) / mergedReviews.length;
      return {
        ...product,
        reviews: mergedReviews,
        rating: Number(avgRating.toFixed(1)),
      };
    });
  }, [customReviewsByProduct]);

  const handleNavigate = useCallback((page: PageId, category?: Category) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProduct = useCallback((productId: string) => {
    setActiveProductId(productId);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, size: SizeOption, color: ColorOption) => {
      const key = `${product.id}__${size}__${color.name}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            color,
            size,
            quantity: 1,
            image: product.image,
            atelierPlateVariant: product.atelierPlateVariant,
          },
        ];
      });
      setCartDrawerOpen(true);
    },
    []
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleAddReview = useCallback(
    (productId: string, review: Omit<Review, 'id' | 'date'>) => {
      const newReview: Review = {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      setCustomReviewsByProduct((prev) => ({
        ...prev,
        [productId]: [newReview, ...(prev[productId] ?? [])],
      }));
    },
    []
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const activeProduct = products.find((p) => p.id === activeProductId) ?? products[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F4] text-[#231F1E]">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'shop' && (
          <ShopPage
            products={products}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={products}
            wishlistIds={wishlistIds}
            isWishlisted={wishlistIds.includes(activeProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            onAddReview={handleAddReview}
          />
        )}

        {currentPage === 'wishlist' && (
          <WishlistPage
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseShop={() => handleNavigate('shop', 'All')}
      />
    </div>
  );
}
