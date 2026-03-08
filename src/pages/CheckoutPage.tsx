import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/integrations/supabase/client';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const STORE_WHATSAPP = '6281234567890';

interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

function buildWhatsAppMessage(form: CheckoutForm, items: ReturnType<typeof useCart>['items'], totalPrice: number) {
  let msg = `🛒 *PESANAN BARU*\n\n`;
  msg += `👤 *Data Pemesan:*\n`;
  msg += `Nama: ${form.name}\n`;
  msg += `No. HP: ${form.phone}\n`;
  msg += `Alamat: ${form.address}\n`;
  if (form.notes) msg += `Catatan: ${form.notes}\n`;

  msg += `\n📦 *Detail Pesanan:*\n`;
  items.forEach((item, i) => {
    msg += `${i + 1}. ${item.product.name}\n`;
    msg += `   ${item.quantity}x ${formatPrice(item.product.price)} = ${formatPrice(item.product.price * item.quantity)}\n`;
  });

  msg += `\n💰 *Total: ${formatPrice(totalPrice)}*\n`;
  msg += `\nTerima kasih! 🙏`;

  return msg;
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill from profile if logged in
  useEffect(() => {
    if (!user) return;
    supabase
      .from('profiles')
      .select('full_name, phone, address, city, postal_code')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          const addr = [data.address, data.city, data.postal_code].filter(Boolean).join(', ');
          setForm((prev) => ({
            ...prev,
            name: prev.name || data.full_name || '',
            phone: prev.phone || data.phone || '',
            address: prev.address || addr,
          }));
        }
      });
  }, [user]);

  function update(field: keyof CheckoutForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim()) { toast.error('Nama wajib diisi'); return; }
    if (!form.phone.trim()) { toast.error('No. HP wajib diisi'); return; }
    if (!form.address.trim()) { toast.error('Alamat wajib diisi'); return; }

    setSubmitting(true);

    // Save order to database if logged in
    if (user) {
      const orderItems = items.map((item) => ({
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0] || '',
      }));

      await supabase.from('orders').insert({
        user_id: user.id,
        items: orderItems as any,
        total: totalPrice,
        shipping_name: form.name.trim(),
        shipping_phone: form.phone.trim(),
        shipping_address: form.address.trim(),
        notes: form.notes.trim(),
      });
    }

    const message = buildWhatsAppMessage(form, items, totalPrice);
    const waUrl = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
    
    window.open(waUrl, '_blank');
    clearCart();
    toast.success('Pesanan dikirim ke WhatsApp!');
    setSubmitting(false);
    navigate('/');
  }

  if (items.length === 0) {
    return (
      <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-muted-foreground">
        <ShoppingBag className="h-16 w-16" />
        <p className="text-lg font-medium">Keranjang kosong</p>
        <p className="text-sm">Tambahkan produk terlebih dahulu.</p>
        <Button asChild variant="outline">
          <Link to="/products">Lihat Produk</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="rounded-lg border p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold">Checkout</h1>
            <p className="text-sm text-muted-foreground">Lengkapi data untuk memesan via WhatsApp</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-3">
            <div className="rounded-xl border bg-card p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold">Data Pemesan</h2>

              {!user && (
                <p className="text-xs text-muted-foreground rounded-lg bg-muted p-3">
                  💡 <Link to="/login" className="text-accent hover:underline font-medium">Masuk</Link> untuk menyimpan riwayat pesanan dan auto-fill alamat.
                </p>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap *</Label>
                <Input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Nama lengkap" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">No. HP / WhatsApp *</Label>
                <Input id="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="08xxxxxxxxxx" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Alamat Pengiriman *</Label>
                <Textarea id="address" value={form.address} onChange={(e) => update('address', e.target.value)} rows={3} placeholder="Alamat lengkap termasuk kota dan kode pos" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan (opsional)</Label>
                <Textarea id="notes" value={form.notes} onChange={(e) => update('notes', e.target.value)} rows={2} placeholder="Catatan tambahan untuk pesanan" />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2" disabled={submitting}>
              <Send className="h-4 w-4" />
              {submitting ? 'Memproses...' : 'Kirim Pesanan via WhatsApp'}
            </Button>
          </form>

          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-xl border bg-card p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold">Ringkasan Pesanan</h2>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">{item.quantity}x {formatPrice(item.product.price)}</p>
                    </div>
                    <p className="text-sm font-semibold whitespace-nowrap">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Total</span>
                  <span className="font-display text-xl font-bold">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
