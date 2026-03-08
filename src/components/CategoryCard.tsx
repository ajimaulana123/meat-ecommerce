import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Category } from '@/types/product';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link
        to={`/products?category=${category.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-xl"
      >
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-xl font-semibold text-primary-foreground">
            {category.name}
          </h3>
          <p className="mt-1 text-sm text-primary-foreground/70">
            {category.productCount} produk
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
