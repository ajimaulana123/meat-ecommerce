import type { Product, Category } from '@/types/product';

export const mockCategories: Category[] = [
  { id: '1', name: 'Pakaian', slug: 'pakaian', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80', productCount: 24 },
  { id: '2', name: 'Elektronik', slug: 'elektronik', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80', productCount: 18 },
  { id: '3', name: 'Aksesoris', slug: 'aksesoris', image: 'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&q=80', productCount: 32 },
  { id: '4', name: 'Rumah Tangga', slug: 'rumah-tangga', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', productCount: 15 },
];

// Mutable in-memory store (simulates a DB)
let products: Product[] = [
  {
    id: '1',
    name: 'Premium Cotton Tee',
    slug: 'premium-cotton-tee',
    description: 'Kaos katun premium dengan potongan modern yang nyaman dipakai sehari-hari. Bahan 100% organic cotton dengan jahitan rapi.',
    price: 249000,
    originalPrice: 349000,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
    category: 'pakaian',
    tags: ['new', 'sale'],
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: '2',
    name: 'Wireless Earbuds Pro',
    slug: 'wireless-earbuds-pro',
    description: 'Earbuds nirkabel dengan noise cancellation aktif dan kualitas suara Hi-Fi. Battery life hingga 32 jam.',
    price: 1299000,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80'],
    category: 'elektronik',
    tags: ['bestseller'],
    inStock: true,
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: '3',
    name: 'Leather Crossbody Bag',
    slug: 'leather-crossbody-bag',
    description: 'Tas selempang kulit asli dengan desain minimalis. Cocok untuk kegiatan sehari-hari maupun acara formal.',
    price: 899000,
    originalPrice: 1199000,
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'],
    category: 'aksesoris',
    tags: ['sale'],
    inStock: true,
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: '4',
    name: 'Smart Watch Series X',
    slug: 'smart-watch-series-x',
    description: 'Smartwatch dengan fitur health monitoring lengkap, GPS, dan water resistant hingga 50m.',
    price: 3499000,
    images: ['https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80'],
    category: 'elektronik',
    tags: ['new'],
    inStock: true,
    rating: 4.6,
    reviewCount: 201,
  },
  {
    id: '5',
    name: 'Oversized Linen Shirt',
    slug: 'oversized-linen-shirt',
    description: 'Kemeja linen oversized yang adem dan stylish. Cocok untuk cuaca tropis Indonesia.',
    price: 399000,
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80'],
    category: 'pakaian',
    tags: ['new'],
    inStock: true,
    rating: 4.5,
    reviewCount: 67,
  },
  {
    id: '6',
    name: 'Ceramic Vase Set',
    slug: 'ceramic-vase-set',
    description: 'Set vas keramik handmade dengan desain Skandinavia. Sempurna untuk dekorasi rumah minimalis.',
    price: 549000,
    originalPrice: 699000,
    images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80'],
    category: 'rumah-tangga',
    tags: ['sale'],
    inStock: true,
    rating: 4.8,
    reviewCount: 43,
  },
  {
    id: '7',
    name: 'Minimalist Sunglasses',
    slug: 'minimalist-sunglasses',
    description: 'Kacamata hitam dengan frame titanium ultra-ringan dan lensa polarized UV400.',
    price: 599000,
    images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80'],
    category: 'aksesoris',
    tags: ['bestseller'],
    inStock: false,
    rating: 4.4,
    reviewCount: 156,
  },
  {
    id: '8',
    name: 'Portable Bluetooth Speaker',
    slug: 'portable-bluetooth-speaker',
    description: 'Speaker bluetooth portable dengan suara 360° dan tahan air IPX7. Perfect untuk outdoor.',
    price: 799000,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80'],
    category: 'elektronik',
    tags: [],
    inStock: true,
    rating: 4.7,
    reviewCount: 98,
  },
];

export function getMockProducts(): Product[] {
  return [...products];
}

export function getMockProduct(slug: string): Product | null {
  return products.find((p) => p.slug === slug) ?? null;
}

export function addMockProduct(product: Omit<Product, 'id'>): Product {
  const newProduct: Product = { ...product, id: crypto.randomUUID() };
  products = [newProduct, ...products];
  return newProduct;
}

export function updateMockProduct(id: string, data: Partial<Product>): Product | null {
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...data };
  return products[idx];
}

export function deleteMockProduct(id: string): boolean {
  const len = products.length;
  products = products.filter((p) => p.id !== id);
  return products.length < len;
}

export { mockCategories };
