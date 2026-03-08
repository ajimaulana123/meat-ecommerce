
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  image text NOT NULL DEFAULT '',
  product_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Everyone can read categories
CREATE POLICY "Anyone can read categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only admins can manage categories
CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed initial categories
INSERT INTO public.categories (name, slug, image, product_count) VALUES
  ('Pakaian', 'pakaian', 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80', 24),
  ('Elektronik', 'elektronik', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80', 18),
  ('Aksesoris', 'aksesoris', 'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&q=80', 32),
  ('Rumah Tangga', 'rumah-tangga', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', 15);
