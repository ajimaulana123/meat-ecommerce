import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productRepository } from '@/data/repository';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      const data = await productRepository.searchProducts(query);
      setResults(data);
      setSearching(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  function goToProduct(slug: string) {
    onClose();
    navigate(`/product/${slug}`);
  }

  function handleViewAll() {
    onClose();
    navigate(`/products`);
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="container max-w-lg pt-20"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="rounded-xl border bg-card shadow-xl overflow-hidden">
            <div className="flex items-center gap-3 border-b px-4">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari produk..."
                className="flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            {query.length >= 2 && (
              <div className="max-h-80 overflow-y-auto">
                {searching ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">Mencari...</div>
                ) : results.length > 0 ? (
                  <div className="p-2">
                    {results.slice(0, 6).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => goToProduct(p.slug)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-muted/50 transition-colors"
                      >
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-secondary">
                          <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{formatPrice(p.price)}</p>
                        </div>
                      </button>
                    ))}
                    {results.length > 6 && (
                      <button
                        onClick={handleViewAll}
                        className="w-full py-2 text-center text-xs font-medium text-accent hover:underline"
                      >
                        Lihat semua {results.length} hasil
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    Tidak ada produk ditemukan
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
