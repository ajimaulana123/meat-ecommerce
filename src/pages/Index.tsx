import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroBanner } from '@/components/HeroBanner';
import { ProductCard } from '@/components/ProductCard';
import { CategoryCard } from '@/components/CategoryCard';
import { Footer } from '@/components/Footer';
import { productRepository } from '@/data/repository';
import type { Product, Category } from '@/types/product';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    productRepository.getProducts().then(setProducts);
    productRepository.getCategories().then(setCategories);
  }, []);

  const featured = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      <HeroBanner />

      {/* Categories */}
      <section className="container py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold">Kategori</h2>
            <p className="mt-1 text-sm text-muted-foreground">Jelajahi berdasarkan kategori</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold">Produk Pilihan</h2>
            <p className="mt-1 text-sm text-muted-foreground">Rekomendasi terbaik untuk kamu</p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/products" className="text-sm">
              Lihat Semua <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
