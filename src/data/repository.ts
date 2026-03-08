/**
 * Repository pattern — abstracts data source.
 * Switch between mock/API by editing src/data/config.ts
 * When connecting a real DB, implement the same interface in a new file
 * and swap the import based on config.
 */

import type { Product, Category } from '@/types/product';
import { dataConfig } from './config';
import { mockProducts, mockCategories } from './mock-products';

// Simulated delay for mock data
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// ---- Mock implementations ----

async function mockGetProducts(categorySlug?: string): Promise<Product[]> {
  await delay();
  if (categorySlug) return mockProducts.filter((p) => p.category === categorySlug);
  return mockProducts;
}

async function mockGetProduct(slug: string): Promise<Product | null> {
  await delay();
  return mockProducts.find((p) => p.slug === slug) ?? null;
}

async function mockGetCategories(): Promise<Category[]> {
  await delay();
  return mockCategories;
}

async function mockSearchProducts(query: string): Promise<Product[]> {
  await delay();
  const q = query.toLowerCase();
  return mockProducts.filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
}

// ---- API implementations (placeholder) ----

async function apiGetProducts(categorySlug?: string): Promise<Product[]> {
  const url = categorySlug
    ? `${dataConfig.apiBaseUrl}/products?category=${categorySlug}`
    : `${dataConfig.apiBaseUrl}/products`;
  const res = await fetch(url);
  return res.json();
}

async function apiGetProduct(slug: string): Promise<Product | null> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/products/${slug}`);
  if (!res.ok) return null;
  return res.json();
}

async function apiGetCategories(): Promise<Category[]> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/categories`);
  return res.json();
}

async function apiSearchProducts(query: string): Promise<Product[]> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/products?search=${encodeURIComponent(query)}`);
  return res.json();
}

// ---- Exported repository ----

const isMock = dataConfig.dataSource === 'mock';

export const productRepository = {
  getProducts: isMock ? mockGetProducts : apiGetProducts,
  getProduct: isMock ? mockGetProduct : apiGetProduct,
  getCategories: isMock ? mockGetCategories : apiGetCategories,
  searchProducts: isMock ? mockSearchProducts : apiSearchProducts,
};
