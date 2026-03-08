import { useState, useEffect, useCallback, useRef } from 'react';
import { Plus, Pencil, Trash2, FolderOpen, Upload, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productRepository } from '@/data/repository';
import { supabase } from '@/integrations/supabase/client';
import type { Category } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { toast } from 'sonner';

type CategoryFormData = {
  name: string;
  slug: string;
  imageFile: File | null;
  imagePreview: string;
  productCount: string;
};

const emptyForm: CategoryFormData = {
  name: '',
  slug: '',
  imageFile: null,
  imagePreview: '',
  productCount: '0',
};

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function uploadCategoryImage(file: File, slug: string): Promise<string> {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${slug}-${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from('category-images')
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const { data } = supabase.storage
    .from('category-images')
    .getPublicUrl(path);

  return data.publicUrl;
}

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const data = await productRepository.getCategories();
    setCategories(data);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(cat: Category) {
    setEditing(cat);
    setForm({
      name: cat.name,
      slug: cat.slug,
      imageFile: null,
      imagePreview: cat.image || '',
      productCount: String(cat.productCount),
    });
    setDialogOpen(true);
  }

  function openDelete(cat: Category) {
    setDeleting(cat);
    setDeleteDialogOpen(true);
  }

  function updateFormField(field: 'name' | 'slug' | 'productCount', value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'name' && !editing ? { slug: toSlug(value) } : {}),
    }));
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file maksimal 5MB');
      return;
    }

    const preview = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, imageFile: file, imagePreview: preview }));
  }

  function clearImage() {
    setForm((prev) => ({ ...prev, imageFile: null, imagePreview: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error('Nama kategori wajib diisi');
      return;
    }

    setSaving(true);
    try {
      const slug = form.slug || toSlug(form.name);
      let imageUrl = editing?.image || '';

      if (form.imageFile) {
        imageUrl = await uploadCategoryImage(form.imageFile, slug);
      }

      if (editing) {
        await productRepository.updateCategory(editing.id, {
          name: form.name.trim(),
          slug,
          image: imageUrl,
          productCount: Number(form.productCount) || 0,
        });
        toast.success('Kategori berhasil diperbarui');
      } else {
        await productRepository.addCategory({
          name: form.name.trim(),
          slug,
          image: imageUrl,
          productCount: Number(form.productCount) || 0,
        });
        toast.success('Kategori berhasil ditambahkan');
      }
      setDialogOpen(false);
      await load();
    } catch (err: any) {
      toast.error(err.message || 'Gagal menyimpan kategori');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    const ok = await productRepository.deleteCategory(deleting.id);
    if (ok) {
      toast.success('Kategori berhasil dihapus');
    } else {
      toast.error('Gagal menghapus kategori');
    }
    setDeleteDialogOpen(false);
    setDeleting(null);
    await load();
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{categories.length} kategori</p>
        <Button size="sm" onClick={openAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Kategori
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Kategori</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Slug</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden sm:table-cell">Jumlah Produk</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {categories.map((cat) => (
                  <motion.tr
                    key={cat.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {cat.image ? (
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-secondary">
                            <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                            <FolderOpen className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <span className="font-medium">{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{cat.slug}</td>
                    <td className="px-4 py-3 text-right hidden sm:table-cell">{cat.productCount}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(cat)}
                          className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => openDelete(cat)}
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

        {categories.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground">
            <FolderOpen className="h-10 w-10" />
            <p className="text-sm">Belum ada kategori</p>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editing ? 'Edit Kategori' : 'Tambah Kategori Baru'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="cat-name">Nama Kategori *</Label>
              <Input
                id="cat-name"
                value={form.name}
                onChange={(e) => updateFormField('name', e.target.value)}
                placeholder="Contoh: Pakaian"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cat-slug">Slug</Label>
              <Input
                id="cat-slug"
                value={form.slug}
                onChange={(e) => updateFormField('slug', e.target.value)}
                placeholder="auto-generated"
              />
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>Gambar Kategori</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {form.imagePreview ? (
                <div className="relative w-full">
                  <div className="overflow-hidden rounded-lg border bg-secondary">
                    <img
                      src={form.imagePreview}
                      alt="Preview"
                      className="h-40 w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute right-2 top-2 rounded-full bg-background/80 p-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/30 py-8 text-muted-foreground hover:border-muted-foreground/50 hover:bg-muted/50 transition-colors"
                >
                  <Upload className="h-8 w-8" />
                  <span className="text-sm font-medium">Klik untuk upload gambar</span>
                  <span className="text-xs">JPG, PNG, WebP (maks. 5MB)</span>
                </button>
              )}

              {form.imagePreview && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Ganti Gambar
                </Button>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Batal</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? 'Menyimpan...' : editing ? 'Simpan' : 'Tambah'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Kategori?</AlertDialogTitle>
            <AlertDialogDescription>
              Kategori <strong>{deleting?.name}</strong> akan dihapus permanen.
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
    </>
  );
}
