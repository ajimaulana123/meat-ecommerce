import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchDialog } from '@/components/SearchDialog';

export function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="font-display text-2xl font-bold tracking-tight">
            TOKO
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Produk
            </Link>
            <Link to="/products?category=pakaian" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pakaian
            </Link>
            <Link to="/products?category=elektronik" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Elektronik
            </Link>
            <Link to="/products?category=aksesoris" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Aksesoris
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
            {user && (
              <Link to="/profile" className="text-muted-foreground hover:text-foreground transition-colors">
                <User className="h-5 w-5" />
              </Link>
            )}
            <button
              onClick={() => setIsOpen(true)}
              className="relative text-muted-foreground hover:text-foreground transition-colors"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-muted-foreground hover:text-foreground"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t md:hidden"
            >
              <div className="container flex flex-col gap-4 py-4">
                <Link to="/products" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Semua Produk</Link>
                <Link to="/products?category=pakaian" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Pakaian</Link>
                <Link to="/products?category=elektronik" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Elektronik</Link>
                <Link to="/products?category=aksesoris" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Aksesoris</Link>
                {user && (
                  <>
                    <Link to="/profile" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Profil Saya</Link>
                    <Link to="/orders" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Riwayat Pesanan</Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
