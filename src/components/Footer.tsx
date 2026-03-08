export function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <h4 className="font-display text-lg font-bold">TOKO</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Marketplace modern untuk produk berkualitas premium.
            </p>
          </div>
          <div className="space-y-3">
            <h5 className="font-body text-sm font-semibold">Navigasi</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/products" className="hover:text-foreground transition-colors">Semua Produk</a></li>
              <li><a href="/products?category=pakaian" className="hover:text-foreground transition-colors">Pakaian</a></li>
              <li><a href="/products?category=elektronik" className="hover:text-foreground transition-colors">Elektronik</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h5 className="font-body text-sm font-semibold">Bantuan</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>FAQ</li>
              <li>Kebijakan Pengembalian</li>
              <li>Kontak Kami</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h5 className="font-body text-sm font-semibold">Ikuti Kami</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>TikTok</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          © 2026 TOKO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
