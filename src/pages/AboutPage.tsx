import { motion } from 'framer-motion';
import { Footer } from '@/components/Footer';
import { ShieldCheck, Truck, Heart, Star } from 'lucide-react';

const values = [
  {
    icon: ShieldCheck,
    title: 'Kualitas Terjamin',
    description: 'Setiap produk kami melalui seleksi ketat untuk memastikan kualitas terbaik sampai di tangan pelanggan.',
  },
  {
    icon: Truck,
    title: 'Pengiriman Cepat',
    description: 'Kami bermitra dengan jasa kirim terpercaya untuk memastikan pesananmu sampai dengan cepat dan aman.',
  },
  {
    icon: Heart,
    title: 'Pelayanan Sepenuh Hati',
    description: 'Tim customer service kami siap membantu setiap pertanyaan dan keluhanmu dengan ramah dan responsif.',
  },
  {
    icon: Star,
    title: 'Harga Terbaik',
    description: 'Kami menawarkan produk berkualitas dengan harga yang kompetitif dan berbagai promo menarik.',
  },
];

const stats = [
  { value: '2.5K+', label: 'Pelanggan Puas' },
  { value: '500+', label: 'Produk Tersedia' },
  { value: '50+', label: 'Brand Partner' },
  { value: '99%', label: 'Rating Positif' },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-4xl font-bold md:text-5xl">Tentang Kami</h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              TOKO adalah marketplace modern yang menghadirkan produk-produk berkualitas premium 
              dengan pengalaman belanja online terbaik untuk pelanggan di seluruh Indonesia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="container py-16">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80"
                alt="Tim TOKO bekerja bersama"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
              Cerita Kami
            </span>
            <h2 className="font-display text-3xl font-bold">Dari Passion Menjadi Misi</h2>
            <p className="text-muted-foreground leading-relaxed">
              Berawal dari kecintaan terhadap produk-produk berkualitas, kami mendirikan TOKO 
              dengan visi menyediakan platform belanja online yang mudah, aman, dan menyenangkan.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Kami percaya bahwa setiap orang berhak mendapatkan produk terbaik dengan harga yang fair. 
              Itulah mengapa kami terus berupaya mengkurasi produk-produk pilihan dari brand-brand 
              terpercaya untuk pelanggan kami.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary">
        <div className="container py-16">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-3xl font-bold text-accent md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container py-16">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold">Nilai-Nilai Kami</h2>
          <p className="mt-2 text-muted-foreground">Yang menjadi landasan dalam setiap langkah kami</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
