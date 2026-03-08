import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, Package, Search, ArrowLeft, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { productRepository } from '@/data/repository';
import { formatPrice } from '@/lib/format';
import type { Product, Category } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CategoryManager from '@/components/admin/CategoryManager';
import ProductImageUploader from '@/components/admin/ProductImageUploader';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

type ProductFormData = {
  name: string;
  slug: string;
  description: string;
  price: string;
  originalPrice: string;
  images: string[];
  category: string;
  tags: string;
  inStock: boolean;
};

const emptyForm: ProductFormData = {
  name: '',
  slug: '',
  description: '',
  price: '',
  originalPrice: '',
  images: [],
  category: '',
  tags: '',
  inStock: true,
};

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formToProduct(form: ProductFormData): Omit<Product, 'id'> {
  return {
    name: form.name.trim(),
    slug: form.slug || toSlug(form.name),
    description: form.description.trim(),
    price: Number(form.price) || 0,
    originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
    images: form.images
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    category: form.category,
    tags: form.tags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    inStock: form.inStock,
    rating: 0,
    reviewCount: 0,
  };
}

function productToForm(product: Product): ProductFormData {
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: String(product.price),
    originalPrice: product.originalPrice ? String(product.originalPrice) : '',
    images: product.images.join('\n'),
    category: product.category,
    tags: product.tags.join(', '),
    inStock: product.inStock,
  };
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormData>(emptyForm);

  const loadProducts = useCallback(async () => {
    const data = await productRepository.getProducts();
    setProducts(data);
  }, []);

  useEffect(() => {
    loadProducts();
    productRepository.getCategories().then(setCategories);
  }, [loadProducts]);

  const filtered = search
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  function openAdd() {
    setEditingProduct(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(product: Product) {
    setEditingProduct(product);
    setForm(productToForm(product));
    setDialogOpen(true);
  }

  function openDelete(product: Product) {
    setDeletingProduct(product);
    setDeleteDialogOpen(true);
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error('Nama produk wajib diisi');
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      toast.error('Harga harus lebih dari 0');
      return;
    }
    if (!form.category) {
      toast.error('Kategori wajib dipilih');
      return;
    }

    if (editingProduct) {
      await productRepository.updateProduct(editingProduct.id, formToProduct(form));
      toast.success('Produk berhasil diperbarui');
    } else {
      await productRepository.addProduct(formToProduct(form));
      toast.success('Produk berhasil ditambahkan');
    }
    setDialogOpen(false);
    await loadProducts();
  }

  async function handleDelete() {
    if (!deletingProduct) return;
    await productRepository.deleteProduct(deletingProduct.id);
    toast.success('Produk berhasil dihapus');
    setDeleteDialogOpen(false);
    setDeletingProduct(null);
    await loadProducts();
  }

  function updateForm(field: keyof ProductFormData, value: string | boolean) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'name' && !editingProduct ? { slug: toSlug(value as string) } : {}),
    }));
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="rounded-lg border p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-display text-2xl font-bold">Admin Panel</h1>
              <p className="text-sm text-muted-foreground">
                Kelola {products.length} produk
              </p>
            </div>
          </div>
          <Button onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </Button>
        </div>

        <Tabs defaultValue="products" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Produk
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <FolderOpen className="h-4 w-4" />
              Kategori
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            {/* Search */}
            <div className="relative mb-6 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari produk..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Product Table */}
            <div className="overflow-hidden rounded-xl border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Produk</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Kategori</th>
                      <th className="px-4 py-3 text-right font-medium text-muted-foreground">Harga</th>
                      <th className="px-4 py-3 text-center font-medium text-muted-foreground hidden sm:table-cell">Status</th>
                      <th className="px-4 py-3 text-right font-medium text-muted-foreground">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {filtered.map((product) => (
                        <motion.tr
                          key={product.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-secondary">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="font-medium truncate">{product.name}</p>
                                <p className="text-xs text-muted-foreground sm:hidden">{product.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden sm:table-cell">
                            <Badge variant="secondary" className="capitalize text-xs">
                              {product.category}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">
                            <span className="font-medium">{formatPrice(product.price)}</span>
                            {product.originalPrice && (
                              <span className="ml-1 text-xs text-muted-foreground line-through">
                                {formatPrice(product.originalPrice)}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center hidden sm:table-cell">
                            <Badge
                              variant={product.inStock ? 'default' : 'destructive'}
                              className="text-xs"
                            >
                              {product.inStock ? 'Tersedia' : 'Habis'}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => openEdit(product)}
                                className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => openDelete(product)}
                                className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground">
                  <Package className="h-10 w-10" />
                  <p className="text-sm">Tidak ada produk ditemukan</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="categories">
            <CategoryManager />
          </TabsContent>
        </Tabs>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Produk *</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => updateForm('name', e.target.value)}
                placeholder="Contoh: Premium Cotton Tee"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={form.slug}
                onChange={(e) => updateForm('slug', e.target.value)}
                placeholder="auto-generated-dari-nama"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => updateForm('description', e.target.value)}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Harga *</Label>
                <Input
                  id="price"
                  type="number"
                  value={form.price}
                  onChange={(e) => updateForm('price', e.target.value)}
                  placeholder="249000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalPrice">Harga Asli</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  value={form.originalPrice}
                  onChange={(e) => updateForm('originalPrice', e.target.value)}
                  placeholder="349000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Kategori *</Label>
              <Select value={form.category} onValueChange={(v) => updateForm('category', v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.slug}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="images">URL Gambar (satu per baris)</Label>
              <Textarea
                id="images"
                value={form.images}
                onChange={(e) => updateForm('images', e.target.value)}
                rows={2}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (pisahkan koma)</Label>
              <Input
                id="tags"
                value={form.tags}
                onChange={(e) => updateForm('tags', e.target.value)}
                placeholder="new, sale, bestseller"
              />
            </div>

            <div className="flex items-center gap-3">
              <Switch
                checked={form.inStock}
                onCheckedChange={(v) => updateForm('inStock', v)}
                id="inStock"
              />
              <Label htmlFor="inStock">Tersedia (In Stock)</Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSave}>
              {editingProduct ? 'Simpan Perubahan' : 'Tambah Produk'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
            <AlertDialogDescription>
              Produk <strong>{deletingProduct?.name}</strong> akan dihapus permanen. Aksi ini tidak bisa dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
