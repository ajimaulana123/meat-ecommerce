import { useState } from 'react';
import { motion } from 'framer-motion';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Alamat',
    detail: 'Jl. Contoh No. 123, Jakarta Selatan, 12345',
  },
  {
    icon: Phone,
    title: 'Telepon',
    detail: '+62 812-3456-7890',
  },
  {
    icon: Mail,
    title: 'Email',
    detail: 'hello@toko.id',
  },
  {
    icon: Clock,
    title: 'Jam Operasional',
    detail: 'Senin - Jumat: 09.00 - 18.00 WIB',
  },
];

const ContactPage = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submit
    setTimeout(() => {
      setLoading(false);
      toast({ title: 'Pesan terkirim!', description: 'Kami akan segera menghubungi kamu.' });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-secondary py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-4xl font-bold md:text-5xl">Hubungi Kami</h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Punya pertanyaan, saran, atau feedback? Jangan ragu untuk menghubungi kami. 
              Tim kami siap membantu kamu!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 lg:col-span-2"
          >
            <h2 className="font-display text-2xl font-bold">Informasi Kontak</h2>
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                alt="Lokasi kami"
                className="aspect-video w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] md:p-8">
              <h2 className="font-display text-2xl font-bold">Kirim Pesan</h2>
              <p className="mt-1 text-sm text-muted-foreground">Isi form di bawah ini dan kami akan segera merespon.</p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@email.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">No. HP (opsional)</Label>
                  <Input id="phone" type="tel" placeholder="0812-xxxx-xxxx" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subjek</Label>
                  <Input id="subject" placeholder="Apa yang bisa kami bantu?" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Pesan</Label>
                  <Textarea id="message" placeholder="Tulis pesanmu di sini..." rows={5} required />
                </div>
                <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                  {loading ? 'Mengirim...' : (
                    <>
                      Kirim Pesan
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
