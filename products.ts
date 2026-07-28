import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wolf XBD Drop Shoulder T-Shirt',
    price: 1299,
    images: [
      '/images/products/tshirt-1.jpg',
      '/images/products/tshirt-2.jpg',
    ],
    category: 'Apparel',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'The Wolf XBD Drop Shoulder T-Shirt is crafted for those who move between worlds — streetwear culture meets luxury tailoring. Heavyweight acid-washed cotton with signature graphic detail.',
    details: [
      '100% Premium Heavyweight Cotton',
      'Acid-wash stone finish',
      'Drop shoulder silhouette',
      'Signature Wolf XBD graphic',
      'Oversized fit',
      'Hand wash cold',
    ],
    badge: 'NEW DROP',
    inStock: true,
    isNew: true,
    isBestSeller: true,
    slug: 'wolf-xbd-drop-shoulder-tshirt',
  },
  {
    id: '2',
    name: 'Baggy Jeans',
    price: 3989,
    images: [
      '/images/products/jeans-1.jpg',
      '/images/products/jeans-2.jpg',
    ],
    category: 'Bottoms',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Premium baggy silhouette denim jeans engineered for maximum comfort and street credibility. Heavy-duty denim with reinforced stitching and a relaxed ultra-wide leg fit.',
    details: [
      '100% Heavy Denim',
      'Ultra wide-leg baggy fit',
      'Multi-pocket construction',
      'Reinforced belt loops',
      'Machine wash cold',
      'Available in multiple washes',
    ],
    badge: 'TRENDING',
    inStock: true,
    isTrending: true,
    slug: 'baggy-jeans',
  },
  {
    id: '3',
    name: 'White Sunglasses',
    price: 5450,
    images: [
      '/images/products/sunglasses-1.jpg',
      '/images/products/sunglasses-2.jpg',
    ],
    category: 'Accessories',
    description:
      'Bold rectangular frame sunglasses in premium matte white. UV400 protection with dark polarized lenses. The statement accessory of the season.',
    details: [
      'Matte white acetate frame',
      'Polarized UV400 dark lenses',
      'Rectangular oversized shape',
      'Lightweight construction',
      'Includes protective case',
      'Unisex design',
    ],
    badge: 'EXCLUSIVE',
    inStock: true,
    isBestSeller: true,
    slug: 'white-sunglasses',
  },
  {
    id: '4',
    name: 'Denim Sneaker',
    price: 11000,
    images: [
      '/images/products/sneaker-denim-1.jpg',
      '/images/products/sneaker-denim-2.jpg',
    ],
    category: 'Footwear',
    sizes: ['39', '40', '41', '42', '43', '44'],
    description:
      'The Denim Sneaker merges raw denim aesthetics with premium footwear construction. Full denim upper with contrast stitching and chunky sole unit.',
    details: [
      'Full denim upper construction',
      'Contrast thread stitching',
      'Cushioned insole',
      'Rubber outsole',
      'Lace-up closure',
      'Unisex sizing',
    ],
    badge: 'LIMITED',
    inStock: true,
    isTrending: true,
    slug: 'denim-sneaker',
  },
  {
    id: '5',
    name: 'Denim Sneaker V2',
    price: 9000,
    images: [
      '/images/products/sneaker-denim-v2-1.jpg',
      '/images/products/sneaker-denim-v2-2.jpg',
    ],
    category: 'Footwear',
    sizes: ['39', '40', '41', '42', '43', '44'],
    description:
      'The second evolution of our signature Denim Sneaker. Refined paneling with a sleeker profile and enhanced sole unit for all-day comfort.',
    details: [
      'Premium denim paneling',
      'Refined low-profile silhouette',
      'Enhanced cushioning system',
      'Durable rubber outsole',
      'Lace-up closure',
      'Premium insole',
    ],
    badge: 'NEW',
    inStock: true,
    isNew: true,
    slug: 'denim-sneaker-v2',
  },
  {
    id: '6',
    name: 'White Premium Sneaker',
    price: 25000,
    images: [
      '/images/products/sneaker-white-1.jpg',
      '/images/products/sneaker-white-2.jpg',
    ],
    category: 'Footwear',
    sizes: ['39', '40', '41', '42', '43', '44'],
    description:
      'The apex of Wolf XBD footwear. Triple-white premium leather construction with a sculptural sole unit. Crafted for those who demand the finest.',
    details: [
      'Full-grain premium leather upper',
      'Triple-white colorway',
      'Sculptural foam midsole',
      'Carbon rubber outsole',
      'Padded ankle collar',
      'Premium packaging included',
    ],
    badge: 'PREMIUM',
    inStock: true,
    isBestSeller: true,
    slug: 'white-premium-sneaker',
  },
  {
    id: '7',
    name: 'Running Sneaker',
    price: 4000,
    images: [
      '/images/products/sneaker-running-1.jpg',
      '/images/products/sneaker-running-2.jpg',
    ],
    category: 'Footwear',
    sizes: ['39', '40', '41', '42', '43', '44'],
    description:
      'Performance meets street style. The Wolf XBD Running Sneaker features advanced cushioning technology with a minimal aesthetic.',
    details: [
      'Engineered mesh upper',
      'Advanced cushioning midsole',
      'High-traction rubber outsole',
      'Breathable lining',
      'Reflective details',
      'Lightweight construction',
    ],
    inStock: true,
    isTrending: true,
    slug: 'running-sneaker',
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getRelatedProducts = (
  product: Product,
  limit = 4
): Product[] => {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
};

export const getFeaturedProducts = (limit = 4): Product[] => {
  return products.filter((p) => p.isBestSeller).slice(0, limit);
};

export const getNewProducts = (limit = 4): Product[] => {
  return products.filter((p) => p.isNew).slice(0, limit);
};

export const getTrendingProducts = (limit = 6): Product[] => {
  return products.filter((p) => p.isTrending).slice(0, limit);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'All') return products;
  return products.filter((p) => p.category === category);
};

export const categories = ['All', 'Apparel', 'Bottoms', 'Footwear', 'Accessories'];

export const formatPrice = (price: number): string => {
  return `৳${price.toLocaleString()} BDT`;
};
