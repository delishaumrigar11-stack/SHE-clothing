import { Product, SizeOption } from '../types';

export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

export const CATEGORIES = [
  'All',
  'Dresses',
  'Co-ord Sets',
  'Tops & Blouses',
  'Tailored Blazers',
  'Loungewear',
] as const;

export const ALL_SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL'];

export const SIZE_CHART = [
  { size: 'XS' as SizeOption, uk: '6', bustIn: '32"', waistIn: '25"', hipIn: '35"', lengthIn: '44"' },
  { size: 'S' as SizeOption, uk: '8', bustIn: '34"', waistIn: '27"', hipIn: '37"', lengthIn: '44.5"' },
  { size: 'M' as SizeOption, uk: '10', bustIn: '36"', waistIn: '29"', hipIn: '39"', lengthIn: '45"' },
  { size: 'L' as SizeOption, uk: '12', bustIn: '38.5"', waistIn: '31.5"', hipIn: '41.5"', lengthIn: '45.5"' },
  { size: 'XL' as SizeOption, uk: '14', bustIn: '41"', waistIn: '34"', hipIn: '44"', lengthIn: '46"' },
];

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/hero_she_campaign_1796151191281.jpg';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'rose-linen-wrap-midi',
    name: 'Aanya Pleated Wrap Midi Dress',
    category: 'Dresses',
    price: 3490,
    tag: 'Best Seller',
    isNewArrival: true,
    isBestSeller: true,
    description:
      'Cut from breathable European-flax linen and organic cotton, the Aanya Wrap Midi features soft waist pleats, three-quarter sleeves, and an adjustable self-tie belt that flatters every silhouette from sunlit brunches to evening gatherings.',
    fabricAndCare: [
      '60% European Linen, 40% Combed Organic Cotton',
      'Breathable inner cotton voile lining through the skirt',
      'Machine wash cold on gentle cycle; steam press while slightly damp',
      'Ethically stitched in small batches in Mumbai',
    ],
    fitNote: 'True to size with a relaxed A-line drape and adjustable wrap waist.',
    image: '/src/assets/images/product_rose_midi_dress_1796151190543.jpg',
    colors: [
      { name: 'Dusty Rose', hex: '#C68C88' },
      { name: 'Soft Beige', hex: '#E6D8C8' },
      { name: 'Warm Mocha', hex: '#7A5C53' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: [
      {
        id: 'rev-1',
        author: 'Ananya Deshmukh',
        city: 'Mumbai',
        rating: 5,
        date: '18 Nov 2026',
        title: 'Effortless drape for humid weather',
        comment:
          'The dusty rose shade looks even richer in daylight. I wore it to an afternoon gallery lunch in Kala Ghoda and felt completely comfortable all day.',
        verifiedSize: 'S',
      },
      {
        id: 'rev-2',
        author: 'Meera Krishnan',
        city: 'Bengaluru',
        rating: 5,
        date: '04 Nov 2026',
        title: 'True to size and lined thoughtfully',
        comment:
          'Love that the skirt has a soft cotton lining so it is not sheer at all. The tie waist lets you adjust the fit easily.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'beige-tailored-coord-set',
    name: 'Sana Linen Vest & Wide Trouser Set',
    category: 'Co-ord Sets',
    price: 4290,
    tag: 'New Arrival',
    isNewArrival: true,
    isBestSeller: true,
    description:
      'A refined two-piece tailored co-ord set featuring a horn-buttoned linen waistcoat and high-rise double-pleated wide-leg trousers. Designed to transition seamlessly from weekday studio meetings to weekend dinners.',
    fabricAndCare: [
      '70% Cotton-Linen Slub, 30% Tencel Lyocell',
      'Natural corozo nut buttons and deep functional side pockets',
      'Gentle hand wash or dry clean recommended to preserve crisp pleats',
      'Pre-washed for minimal shrinkage',
    ],
    fitNote: 'Structured bodice with relaxed wide-leg trousers; elasticated back waist panel.',
    image: '/src/assets/images/product_beige_coord_set_1796151190406.jpg',
    colors: [
      { name: 'Soft Beige', hex: '#DFD2C0' },
      { name: 'Charcoal', hex: '#332E2C' },
      { name: 'Dusty Rose', hex: '#C68C88' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: [
      {
        id: 'rev-3',
        author: 'Rhea Kapoor',
        city: 'New Delhi',
        rating: 5,
        date: '22 Nov 2026',
        title: 'My go-to workwear set',
        comment:
          'The waistcoat sits cleanly without gaping and the trouser length works great with both flats and low block heels.',
        verifiedSize: 'M',
      },
      {
        id: 'rev-4',
        author: 'Nandini Rao',
        city: 'Hyderabad',
        rating: 4,
        date: '11 Nov 2026',
        title: 'Tailoring feels boutique-grade',
        comment:
          'Very breathable fabric even in warm weather. Pockets on the trousers are genuinely deep.',
        verifiedSize: 'L',
      },
    ],
  },
  {
    id: 'mocha-atelier-blazer-suit',
    name: 'Tara Relaxed Mocha Blazer',
    category: 'Tailored Blazers',
    price: 4890,
    tag: 'Best Seller',
    isNewArrival: false,
    isBestSeller: true,
    description:
      'Tailored in a soft mocha viscose-linen suiting blend with subtle shoulder structure, welt pockets, and a breathable satin-twill half lining. Pair with matching trousers or layer over denim for effortless polish.',
    fabricAndCare: [
      '55% Viscose, 30% Linen, 15% Recycled Poly-Twill',
      'Soft breathable Bemberg-feel interior lining',
      'Dry clean only; store on a wide-shouldered hanger',
      'Includes spare tonal button',
    ],
    fitNote: 'Relaxed boyfriend silhouette; size down if you prefer a closer shoulder fit.',
    image: '/src/assets/images/product_mocha_blazer_set_1796151190985.jpg',
    colors: [
      { name: 'Mocha', hex: '#7A5E54' },
      { name: 'Charcoal', hex: '#2B2726' },
      { name: 'Ivory Chalk', hex: '#F3EDE6' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: [
      {
        id: 'rev-5',
        author: 'Kavya Nair',
        city: 'Pune',
        rating: 5,
        date: '19 Nov 2026',
        title: 'Rich mocha tone and clean drape',
        comment:
          'Finally a blazer tailored for Indian weather that does not feel stiff or heavy. Looks sharp over camisoles and kurtas alike.',
        verifiedSize: 'S',
      },
    ],
  },
  {
    id: 'ivory-cotton-silk-blouse',
    name: 'Noor Cotton-Silk Wrap Blouse',
    category: 'Tops & Blouses',
    price: 2490,
    tag: 'New Arrival',
    isNewArrival: true,
    isBestSeller: false,
    description:
      'Crafted from textured Chanderi-inspired cotton-silk slub, the Noor Wrap Blouse pairs softly gathered bishop sleeves and covered cuff buttons with a secure concealed inner snap at the neckline.',
    fabricAndCare: [
      '75% Fine Combed Cotton, 25% Mulberry Silk',
      'Concealed modesty snap closure at front overlap',
      'Cold gentle hand wash separately; dry in shade',
      'Low steam iron on reverse',
    ],
    fitNote: 'True to size with gentle blouson volume at the sleeve.',
    image: '/src/assets/images/product_ivory_wrap_blouse_1796151191365.jpg',
    colors: [
      { name: 'Ivory White', hex: '#F7F3ED' },
      { name: 'Dusty Rose', hex: '#C68C88' },
      { name: 'Soft Beige', hex: '#E3D5C5' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviews: [
      {
        id: 'rev-6',
        author: 'Sanya Malhotra',
        city: 'Chandigarh',
        rating: 5,
        date: '14 Nov 2026',
        title: 'Subtle sheen and thoughtful neckline snap',
        comment:
          'The hidden snap keeps the wrap securely in place without needing safety pins. Pairs beautifully with charcoal trousers.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'charcoal-modal-lounge-set',
    name: 'Zoya Ribbed Modal Lounge Set',
    category: 'Loungewear',
    price: 2890,
    tag: 'Best Seller',
    isNewArrival: false,
    isBestSeller: true,
    description:
      'Unwind in butter-soft Lenzing Modal rib knit. This two-piece set pairs a drop-shoulder crewneck pullover with fluid wide-leg lounge trousers designed for slow mornings, studio days, and long-haul travel.',
    fabricAndCare: [
      '94% Beechwood Modal Rib, 6% Elastane for recovery',
      'Soft brushed elastic waistband with internal drawcord',
      'Machine wash cold in laundry bag; lay flat to dry',
      'Zero-itch tagless neck print',
    ],
    fitNote: 'Relaxed lounge fit with generous stretch; take your regular size.',
    image: '/src/assets/images/product_charcoal_knit_set_1796151192178.jpg',
    colors: [
      { name: 'Charcoal Mocha', hex: '#4C4340' },
      { name: 'Soft Beige', hex: '#E1D4C6' },
      { name: 'Dusty Rose', hex: '#C68C88' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: [
      {
        id: 'rev-7',
        author: 'Diya Patel',
        city: 'Ahmedabad',
        rating: 5,
        date: '25 Nov 2026',
        title: 'Softest travel set I own',
        comment:
          'Wore this on an overnight flight and straight to coffee the next morning. Does not knee out or wrinkle.',
        verifiedSize: 'S',
      },
    ],
  },
  {
    id: 'rose-atelier-kaftan-dress',
    name: 'Ira Pleated Atelier Shift Dress',
    category: 'Dresses',
    price: 3190,
    tag: 'Atelier Edition',
    isNewArrival: true,
    isBestSeller: false,
    description:
      'An architectural sleeveless column dress featuring a clean mandarin collar, knife-pleat front yoke, and side-seam pockets. Designed for understated elegance from daytime errands to rooftop evenings.',
    fabricAndCare: [
      '100% Handloom-inspired Breathable Linen',
      'Mother-of-pearl back keyhole button',
      'Gentle cold wash; line dry in shade',
    ],
    fitNote: 'Easy straight cut skimming the body without clinging.',
    atelierPlateVariant: 'kaftan-dress',
    colors: [
      { name: 'Dusty Rose', hex: '#C68C88' },
      { name: 'Soft Beige', hex: '#E5D8C9' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: [
      {
        id: 'rev-8',
        author: 'Pooja Verma',
        city: 'Jaipur',
        rating: 5,
        date: '09 Nov 2026',
        title: 'Clean minimal silhouette',
        comment:
          'Love the side pockets and crisp collar line. Looks effortless with leather kolhapuris.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'mocha-cropped-linen-jacket',
    name: 'Kaira Cropped Trench Blazer',
    category: 'Tailored Blazers',
    price: 3990,
    tag: 'Atelier Edition',
    isNewArrival: true,
    isBestSeller: false,
    description:
      'A modern cropped outer layer with storm-flap detailing, wide notched lapels, and adjustable cuff tabs in structured mocha cotton-twill.',
    fabricAndCare: [
      '100% Heavyweight Combed Cotton Twill',
      'Unlined French-seamed interior for year-round layering',
      'Dry clean or gentle cold wash',
    ],
    fitNote: 'Boxy cropped length hitting neatly at the high hip.',
    atelierPlateVariant: 'linen-trench',
    colors: [
      { name: 'Warm Mocha', hex: '#7A5C53' },
      { name: 'Soft Beige', hex: '#DFD2C0' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.7,
    reviews: [
      {
        id: 'rev-9',
        author: 'Shruti Iyer',
        city: 'Chennai',
        rating: 5,
        date: '02 Nov 2026',
        title: 'Great layering piece',
        comment:
          'Hits right at the waist of high-rise trousers and dresses. Stitching inside is immaculate.',
        verifiedSize: 'S',
      },
    ],
  },
  {
    id: 'beige-poplin-tie-top',
    name: 'Misha Ruched Poplin Tie Blouse',
    category: 'Tops & Blouses',
    price: 2190,
    tag: 'New Arrival',
    isNewArrival: true,
    isBestSeller: false,
    description:
      'Crisp organic cotton poplin shaped with gentle waist ruching, delicate tie straps, and a breathable square neckline made for warm afternoons.',
    fabricAndCare: [
      '100% GOTS-Certified Organic Cotton Poplin',
      'Side concealed zip for clean fit',
      'Machine wash cold; medium iron',
    ],
    fitNote: 'Fitted through the bust with adjustable shoulder ties.',
    atelierPlateVariant: 'pleated-skirt',
    colors: [
      { name: 'Ivory White', hex: '#F6F2EB' },
      { name: 'Soft Beige', hex: '#DFD2C0' },
      { name: 'Charcoal', hex: '#2B2726' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: [
      {
        id: 'rev-10',
        author: 'Nisha Joshi',
        city: 'Kochi',
        rating: 5,
        date: '29 Oct 2026',
        title: 'Crisp cotton that holds shape',
        comment:
          'Stays cool all afternoon and looks polished tucked into linen trousers.',
        verifiedSize: 'M',
      },
    ],
  },
];

export const INSTAGRAM_LOOKBOOK = [
  {
    id: 'ig-1',
    handle: '@sheclothing.in',
    city: 'Mumbai',
    caption: 'Morning light in the Aanya Pleated Wrap Midi',
    image: '/src/assets/images/product_rose_midi_dress_1796151190543.jpg',
    productId: 'rose-linen-wrap-midi',
  },
  {
    id: 'ig-2',
    handle: '@sheclothing.in',
    city: 'New Delhi',
    caption: 'Soft beige tailoring for weekday studio hours',
    image: '/src/assets/images/product_beige_coord_set_1796151190406.jpg',
    productId: 'beige-tailored-coord-set',
  },
  {
    id: 'ig-3',
    handle: '@sheclothing.in',
    city: 'Bengaluru',
    caption: 'Mocha suiting layered over ivory silk',
    image: '/src/assets/images/product_mocha_blazer_set_1796151190985.jpg',
    productId: 'mocha-atelier-blazer-suit',
  },
  {
    id: 'ig-4',
    handle: '@sheclothing.in',
    city: 'Jaipur',
    caption: 'Slow Sunday textures in ribbed modal',
    image: '/src/assets/images/product_charcoal_knit_set_1796151192178.jpg',
    productId: 'charcoal-modal-lounge-set',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
