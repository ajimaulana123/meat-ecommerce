import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const marqueeItems = [
  '🔥 Produk Terlaris',
  '✨ Koleksi Terbaru 2026',
  '🎉 Diskon Spesial Ramadan',
  '👕 Fashion Pria & Wanita',
  '📱 Elektronik Terkini',
  '💎 Aksesoris Premium',
  '🚚 Gratis Ongkir',
  '⭐ Best Seller Minggu Ini',
  '🛍️ Belanja Hemat',
  '🌙 Promo Ramadan',
];

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-t border-border/50 bg-primary py-3">
      <motion.div
        className="flex w-max gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-xs font-medium text-primary-foreground/80 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="container grid min-h-[70vh] items-center gap-8 py-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
            Koleksi Terbaru
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            Temukan Gaya
            <br />
            <span className="text-accent">Terbaikmu</span>
          </h1>
          <p className="max-w-md font-body text-muted-foreground leading-relaxed">
            Koleksi pilihan produk berkualitas premium dengan desain modern. 
            Belanja mudah, pengiriman cepat ke seluruh Indonesia.
          </p>
          <div className="flex items-center gap-4">
            <Button asChild size="lg">
              <Link to="/products">
                Jelajahi Produk
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products?category=pakaian">
                Pakaian
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
              alt="Koleksi fashion terbaru"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-xl bg-card p-4 shadow-[var(--shadow-elevated)]">
            <p className="font-display text-2xl font-bold text-accent">2.5K+</p>
            <p className="text-xs text-muted-foreground">Pelanggan Puas</p>
          </div>
        </motion.div>
      </div>

      <Marquee />
    </section>
  );
}
