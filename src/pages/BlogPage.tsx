import { motion } from 'framer-motion';
import { Footer } from '@/components/Footer';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'Tips Memilih Pakaian yang Tepat untuk Setiap Kesempatan',
    excerpt: 'Panduan lengkap memilih outfit yang sesuai untuk berbagai acara, dari kasual hingga formal. Temukan gaya terbaik yang mencerminkan kepribadianmu.',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
    date: '10 Maret 2026',
    readTime: '5 min',
    category: 'Fashion',
  },
  {
    id: 2,
    title: 'Tren Fashion Ramadan 2026: Tampil Stylish Saat Beribadah',
    excerpt: 'Koleksi busana muslim terbaru yang memadukan kenyamanan dan gaya. Cocok untuk tarawih, buka puasa bersama, hingga Lebaran.',
    image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=600&q=80',
    date: '5 Maret 2026',
    readTime: '4 min',
    category: 'Ramadan',
  },
  {
    id: 3,
    title: 'Cara Merawat Produk Elektronik Agar Tahan Lama',
    excerpt: 'Jangan biarkan gadget kesayanganmu cepat rusak. Simak tips perawatan elektronik yang bisa memperpanjang umur perangkatmu.',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&q=80',
    date: '28 Februari 2026',
    readTime: '6 min',
    category: 'Elektronik',
  },
  {
    id: 4,
    title: 'Aksesoris Wajib untuk Melengkapi Penampilanmu',
    excerpt: 'Dari jam tangan hingga tas, aksesoris yang tepat bisa mengubah total penampilanmu. Simak rekomendasi terbaik dari kami.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    date: '20 Februari 2026',
    readTime: '3 min',
    category: 'Aksesoris',
  },
  {
    id: 5,
    title: 'Belanja Online Aman: Panduan Lengkap untuk Pemula',
    excerpt: 'Tips dan trik berbelanja online dengan aman dan nyaman. Hindari penipuan dan dapatkan produk terbaik dengan harga terjangkau.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    date: '14 Februari 2026',
    readTime: '7 min',
    category: 'Tips',
  },
  {
    id: 6,
    title: 'Sustainable Fashion: Tren Ramah Lingkungan yang Semakin Populer',
    excerpt: 'Kenali gerakan fashion berkelanjutan dan bagaimana kamu bisa berkontribusi untuk bumi sambil tetap tampil modis.',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=600&q=80',
    date: '8 Februari 2026',
    readTime: '5 min',
    category: 'Fashion',
  },
];

const BlogPage = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-secondary py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-4xl font-bold md:text-5xl">Blog</h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Tips, tren, dan inspirasi terbaru seputar fashion, teknologi, dan gaya hidup.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="container py-12">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group grid gap-6 overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] md:grid-cols-2"
        >
          <div className="aspect-video overflow-hidden md:aspect-auto">
            <img
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-6 md:p-10">
            <span className="mb-3 inline-block w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              {blogPosts[0].category}
            </span>
            <h2 className="font-display text-2xl font-bold md:text-3xl">{blogPosts[0].title}</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">{blogPosts[0].excerpt}</p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {blogPosts[0].date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {blogPosts[0].readTime}</span>
            </div>
          </div>
        </motion.article>
      </section>

      {/* Post Grid */}
      <section className="container pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(1).map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * (i + 1) }}
              className="group overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="mb-2 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
                  {post.category}
                </span>
                <h3 className="font-display text-lg font-bold leading-snug">{post.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
