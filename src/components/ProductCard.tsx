import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground border-0">
              -{discount}%
            </Badge>
          )}
          {product.tags.includes('new') && (
            <Badge variant="secondary" className="absolute right-3 top-3">
              Baru
            </Badge>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/60">
              <span className="font-body text-sm font-semibold">Stok Habis</span>
            </div>
          )}
        </div>
      </Link>

      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-body text-sm font-medium leading-tight group-hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.inStock && (
            <button
              onClick={() => addItem(product)}
              className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label={`Tambah ${product.name} ke keranjang`}
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-3 w-3 fill-accent text-accent" />
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviewCount})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-body text-sm font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
