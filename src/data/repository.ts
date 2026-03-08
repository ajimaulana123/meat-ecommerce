/**
 * Repository pattern — abstracts data source.
 * Switch between mock/API by editing src/data/config.ts
 */

import type { Product, Category } from '@/types/product';
import { dataConfig } from './config';
import {
  getMockProducts,
  getMockProduct,
  mockCategories,
  addMockProduct,
  updateMockProduct,
  deleteMockProduct,
} from './mock-products';

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

// ---- Mock implementations ----

async function mockGetProducts(categorySlug?: string): Promise<Product[]> {
  await delay();
  const all = getMockProducts();
  if (categorySlug) return all.filter((p) => p.category === categorySlug);
  return all;
}

async function mockGetProduct(slug: string): Promise<Product | null> {
  await delay();
  return getMockProduct(slug);
}

async function mockGetCategories(): Promise<Category[]> {
  await delay();
  return mockCategories;
}

async function mockSearchProducts(query: string): Promise<Product[]> {
  await delay();
  const q = query.toLowerCase();
  return getMockProducts().filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
}

async function mockAddProduct(product: Omit<Product, 'id'>): Promise<Product> {
  await delay();
  return addMockProduct(product);
}

async function mockUpdateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  await delay();
  return updateMockProduct(id, data);
}

async function mockDeleteProduct(id: string): Promise<boolean> {
  await delay();
  return deleteMockProduct(id);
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

async function apiAddProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  return res.json();
}

async function apiUpdateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) return null;
  return res.json();
}

async function apiDeleteProduct(id: string): Promise<boolean> {
  const res = await fetch(`${dataConfig.apiBaseUrl}/products/${id}`, { method: 'DELETE' });
  return res.ok;
}

// ---- Exported repository ----

const isMock = dataConfig.dataSource === 'mock';

export const productRepository = {
  getProducts: isMock ? mockGetProducts : apiGetProducts,
  getProduct: isMock ? mockGetProduct : apiGetProduct,
  getCategories: isMock ? mockGetCategories : apiGetCategories,
  searchProducts: isMock ? mockSearchProducts : apiSearchProducts,
  addProduct: isMock ? mockAddProduct : apiAddProduct,
  updateProduct: isMock ? mockUpdateProduct : apiUpdateProduct,
  deleteProduct: isMock ? mockDeleteProduct : apiDeleteProduct,
};
