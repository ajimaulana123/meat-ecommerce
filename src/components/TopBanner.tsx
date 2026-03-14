import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function getIslamicBanner(): { emoji: string; text: string } | null {
  const now = new Date();
  const month = now.getMonth(); // 0-indexed
  const day = now.getDate();
  const year = now.getFullYear();

  // Approximate Islamic holiday dates for 2026 (Hijri 1447-1448)
  // These shift ~10-11 days earlier each Gregorian year
  const events: { start: [number, number]; end: [number, number]; emoji: string; text: string }[] = [
    // Ramadan 2026: ~Feb 18 - Mar 19
    { start: [1, 18], end: [2, 19], emoji: '🌙', text: 'Ramadan Mubarak! Semoga ibadah puasa kita diterima. Selamat berbelanja untuk kebutuhan Ramadan!' },
    // Idul Fitri 2026: ~Mar 20-21
    { start: [2, 20], end: [2, 25], emoji: '🎉', text: 'Selamat Hari Raya Idul Fitri 1447 H! Mohon maaf lahir dan batin.' },
    // Idul Adha 2026: ~May 27
    { start: [4, 25], end: [4, 30], emoji: '🐑', text: 'Selamat Hari Raya Idul Adha 1447 H! Semoga amal ibadah kita diterima.' },
    // Tahun Baru Islam 2026: ~Jun 17
    { start: [5, 16], end: [5, 18], emoji: '📿', text: 'Selamat Tahun Baru Islam 1448 Hijriyah!' },
    // Maulid Nabi 2026: ~Aug 26
    { start: [7, 25], end: [7, 28], emoji: '🕌', text: 'Selamat Memperingati Maulid Nabi Muhammad SAW.' },
    // Isra Mi\'raj 2026: ~Jan 7
    { start: [0, 6], end: [0, 8], emoji: '✨', text: 'Selamat Memperingati Isra Mi\'raj Nabi Muhammad SAW.' },
  ];

  for (const event of events) {
    const [sm, sd] = event.start;
    const [em, ed] = event.end;
    const start = new Date(year, sm, sd);
    const end = new Date(year, em, ed);
    if (now >= start && now <= end) {
      return { emoji: event.emoji, text: event.text };
    }
  }

  // Default: general greeting
  return { emoji: '🛍️', text: 'Selamat datang! Nikmati koleksi terbaru dengan harga spesial.' };
}

export function TopBanner() {
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const banner = getIslamicBanner();

  useEffect(() => {
    if (dismissed) return;

    const handleScroll = () => {
      setVisible(window.scrollY < 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!banner || dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden bg-accent text-accent-foreground"
        >
          <div className="container flex items-center justify-center gap-2 py-2 text-center text-xs font-medium sm:text-sm">
            <span>{banner.emoji}</span>
            <span>{banner.text}</span>
            <button
              onClick={() => setDismissed(true)}
              className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
