/**
 * Repository pattern — abstracts data source.
 * All data now comes from Lovable Cloud (Supabase).
 */

import type { Product, Category } from '@/types/product';
import { supabase } from '@/integrations/supabase/client';

// ---- Supabase product helpers ----

async function supabaseGetProducts(categorySlug?: string): Promise<Product[]> {
  let query = supabase.from('products').select('*').order('created_at', { ascending: false });
  if (categorySlug) query = query.eq('category', categorySlug);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

async function supabaseGetProduct(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data ? mapProduct(data) : null;
}

async function supabaseSearchProducts(query: string): Promise<Product[]> {
  const q = `%${query}%`;
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .or(`name.ilike.${q},description.ilike.${q}`)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

async function supabaseAddProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      images: product.images,
      category: product.category,
      tags: product.tags,
      in_stock: product.inStock,
    })
    .select()
    .single();
  if (error) throw error;
  return mapProduct(data);
}

async function supabaseUpdateProduct(id: string, product: Partial<Product>): Promise<Product | null> {
  const updates: Record<string, unknown> = {};
  if (product.name !== undefined) updates.name = product.name;
  if (product.slug !== undefined) updates.slug = product.slug;
  if (product.description !== undefined) updates.description = product.description;
  if (product.price !== undefined) updates.price = product.price;
  if (product.images !== undefined) updates.images = product.images;
  if (product.category !== undefined) updates.category = product.category;
  if (product.tags !== undefined) updates.tags = product.tags;
  if (product.inStock !== undefined) updates.in_stock = product.inStock;

  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) return null;
  return mapProduct(data);
}

async function supabaseDeleteProduct(id: string): Promise<boolean> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  return !error;
}

// ---- Supabase category helpers ----

async function supabaseGetCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');
  if (error) throw error;
  return (data ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    image: c.image,
    productCount: c.product_count,
  }));
}

async function supabaseAddCategory(cat: Omit<Category, 'id'>): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .insert({
      name: cat.name,
      slug: cat.slug,
      image: cat.image,
      product_count: cat.productCount,
    })
    .select()
    .single();
  if (error) throw error;
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    image: data.image,
    productCount: data.product_count,
  };
}

async function supabaseUpdateCategory(id: string, cat: Partial<Category>): Promise<Category | null> {
  const updates: Record<string, unknown> = {};
  if (cat.name !== undefined) updates.name = cat.name;
  if (cat.slug !== undefined) updates.slug = cat.slug;
  if (cat.image !== undefined) updates.image = cat.image;
  if (cat.productCount !== undefined) updates.product_count = cat.productCount;

  const { data, error } = await supabase
    .from('categories')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) return null;
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    image: data.image,
    productCount: data.product_count,
  };
}

async function supabaseDeleteCategory(id: string): Promise<boolean> {
  const { error } = await supabase.from('categories').delete().eq('id', id);
  return !error;
}

// ---- Mapper ----

function mapProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    price: row.price,
    images: row.images ?? [],
    category: row.category,
    tags: row.tags ?? [],
    inStock: row.in_stock,
    rating: 0,
    reviewCount: 0,
  };
}

// ---- Exported repository ----

export const productRepository = {
  getProducts: supabaseGetProducts,
  getProduct: supabaseGetProduct,
  searchProducts: supabaseSearchProducts,
  addProduct: supabaseAddProduct,
  updateProduct: supabaseUpdateProduct,
  deleteProduct: supabaseDeleteProduct,
  getCategories: supabaseGetCategories,
  addCategory: supabaseAddCategory,
  updateCategory: supabaseUpdateCategory,
  deleteCategory: supabaseDeleteCategory,
};
