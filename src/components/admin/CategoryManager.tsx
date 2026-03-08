import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productRepository } from '@/data/repository';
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
  image: string;
  productCount: string;
};

const emptyForm: CategoryFormData = {
  name: '',
  slug: '',
  image: '',
  productCount: '0',
};

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryFormData>(emptyForm);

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
      image: cat.image,
      productCount: String(cat.productCount),
    });
    setDialogOpen(true);
  }

  function openDelete(cat: Category) {
    setDeleting(cat);
    setDeleteDialogOpen(true);
  }

  function updateForm(field: keyof CategoryFormData, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'name' && !editing ? { slug: toSlug(value) } : {}),
    }));
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error('Nama kategori wajib diisi');
      return;
    }

    try {
      if (editing) {
        await productRepository.updateCategory(editing.id, {
          name: form.name.trim(),
          slug: form.slug || toSlug(form.name),
          image: form.image.trim(),
          productCount: Number(form.productCount) || 0,
        });
        toast.success('Kategori berhasil diperbarui');
      } else {
        await productRepository.addCategory({
          name: form.name.trim(),
          slug: form.slug || toSlug(form.name),
          image: form.image.trim(),
          productCount: Number(form.productCount) || 0,
        });
        toast.success('Kategori berhasil ditambahkan');
      }
      setDialogOpen(false);
      await load();
    } catch (err: any) {
      toast.error(err.message || 'Gagal menyimpan kategori');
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
                onChange={(e) => updateForm('name', e.target.value)}
                placeholder="Contoh: Pakaian"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cat-slug">Slug</Label>
              <Input
                id="cat-slug"
                value={form.slug}
                onChange={(e) => updateForm('slug', e.target.value)}
                placeholder="auto-generated"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cat-image">URL Gambar</Label>
              <Input
                id="cat-image"
                value={form.image}
                onChange={(e) => updateForm('image', e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Batal</Button>
            <Button onClick={handleSave}>
              {editing ? 'Simpan' : 'Tambah'}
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
