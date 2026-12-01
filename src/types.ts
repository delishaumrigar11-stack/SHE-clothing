export type PageId = 'home' | 'about' | 'shop' | 'product' | 'wishlist' | 'contact';

export type Category =
  | 'All'
  | 'Dresses'
  | 'Co-ord Sets'
  | 'Tops & Blouses'
  | 'Tailored Blazers'
  | 'Loungewear';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedSize: SizeOption;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  tag?: 'New Arrival' | 'Best Seller' | 'Atelier Edition';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  description: string;
  fabricAndCare: string[];
  fitNote: string;
  image?: string;
  atelierPlateVariant?: 'kaftan-dress' | 'linen-trench' | 'pleated-skirt';
  colors: ColorOption[];
  sizes: SizeOption[];
  rating: number;
  reviews: Review[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  color: ColorOption;
  size: SizeOption;
  quantity: number;
  image?: string;
  atelierPlateVariant?: Product['atelierPlateVariant'];
}

export interface OrderSummary {
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  paymentMethod: 'UPI / QR' | 'Credit / Debit Card' | 'NetBanking' | 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  placedAt: string;
}

export interface ContactInquiry {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  submittedAt: string;
}
