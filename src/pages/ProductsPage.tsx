import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { Footer } from '@/components/Footer';
import { productRepository } from '@/data/repository';
import type { Product, Category } from '@/types/product';
import { Search, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const sortLabels: Record<SortOption, string> = {
  newest: 'Terbaru',
  'price-asc': 'Harga Terendah',
  'price-desc': 'Harga Tertinggi',
};

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const categorySlug = searchParams.get('category') || undefined;

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categorySlug);
  const [sort, setSort] = useState<SortOption>('newest');

  useEffect(() => {
    productRepository.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setSelectedCategory(categorySlug);
  }, [categorySlug]);

  useEffect(() => {
    if (search.length > 1) {
      productRepository.searchProducts(search).then(setProducts);
    } else {
      productRepository.getProducts(selectedCategory).then(setProducts);
    }
  }, [selectedCategory, search]);

  const sorted = useMemo(() => {
    const arr = [...products];
    switch (sort) {
      case 'price-asc':
        return arr.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return arr.sort((a, b) => b.price - a.price);
      default:
        return arr; // already sorted by newest from DB
    }
  }, [products, sort]);

  return (
    <div className="min-h-screen">
      <div className="container py-8">
        <h1 className="font-display text-3xl font-bold">
          {selectedCategory
            ? categories.find((c) => c.slug === selectedCategory)?.name || 'Produk'
            : 'Semua Produk'}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
            <SelectTrigger className="w-[180px]">
              <ArrowUpDown className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.entries(sortLabels) as [SortOption, string][]).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category filters */}
        <div className="mt-4 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCategory(undefined)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              !selectedCategory ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Semua
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
          {sorted.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p className="text-sm">Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
