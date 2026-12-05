import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Grid3X3, CheckCircle2, Image as ImageIcon } from 'lucide-react';

import { categoryAPI } from '../../services/api';
import { INITIAL_CATEGORIES } from '../../utils/seedData';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Button from '../../components/common/Button';

const AdminCategories = () => {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    displayOrder: 0
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await categoryAPI.getAll();
      if (data.data?.length > 0) setCategories(data.data);
    } catch (err) {
      console.log('Using initial categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenAdd = () => {
    setEditCategory(null);
    setFormData({
      name: '',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
      displayOrder: categories.length + 1
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditCategory(cat);
    setFormData({
      name: cat.name || '',
      description: cat.description || '',
      imageUrl: cat.image?.url || '',
      displayOrder: cat.displayOrder || 0
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) {
      toast.error('Please enter category name');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: formData.name,
        description: formData.description,
        displayOrder: Number(formData.displayOrder),
        image: { url: formData.imageUrl }
      };

      if (editCategory?._id) {
        await categoryAPI.update(editCategory._id, payload);
        toast.success('Category updated successfully');
      } else {
        await categoryAPI.create(payload);
        toast.success('Category created successfully');
      }
      setModalOpen(false);
      fetchCategories();
    } catch (err) {
      // Local fallback
      if (editCategory) {
        setCategories((prev) =>
          prev.map((c) =>
            c.slug === editCategory.slug
              ? { ...c, name: formData.name, description: formData.description }
              : c
          )
        );
        toast.success('Category updated locally');
      } else {
        const slug = formData.name.toLowerCase().replace(/\s+/g, '-');
        setCategories((prev) => [
          ...prev,
          { name: formData.name, slug, description: formData.description, displayOrder: formData.displayOrder }
        ]);
        toast.success('Category created locally');
      }
      setModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      if (cat._id) await categoryAPI.delete(cat._id);
      setCategories((prev) => prev.filter((c) => c.slug !== cat.slug));
      toast.success('Category deleted');
    } catch (err) {
      setCategories((prev) => prev.filter((c) => c.slug !== cat.slug));
      toast.success('Category removed locally');
    }
  };

  const columns = [
    {
      header: 'Category',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-beige/60 flex-shrink-0">
            <img
              src={row.image?.url || `/images/categories/${row.slug}.svg`}
              alt=""
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/general/hero-furniture.svg';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-bold text-forest-dark block">{row.name}</span>
            <span className="text-[11px] text-muted block font-mono">/products?category={row.slug}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (row) => (
        <span className="line-clamp-2 text-muted max-w-sm block">
          {row.description || '—'}
        </span>
      )
    },
    {
      header: 'Display Order',
      accessor: 'displayOrder',
      render: (row) => (
        <span className="font-bold text-forest">{row.displayOrder || 0}</span>
      )
    },
    {
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleOpenEdit(row)}
            className="p-1.5 rounded-lg text-muted hover:text-forest hover:bg-ivory"
            title="Edit Category"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(row)}
            className="p-1.5 rounded-lg text-muted hover:text-red-600 hover:bg-red-50"
            title="Delete Category"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-dark">
            Category Management
          </h1>
          <p className="text-xs text-muted mt-1">
            Configure the 12 core furniture categories and public menu links.
          </p>
        </div>
        <Button onClick={handleOpenAdd} variant="primary" size="sm" icon={Plus}>
          Add Category
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        loading={loading}
        emptyMessage="No categories defined."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editCategory ? 'Edit Category' : 'Add New Category'}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Category Title *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Auditorium Furniture"
              required
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Summary of furniture lines included in this category..."
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Image URL
            </label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://..."
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Display Sequence Order
            </label>
            <input
              type="number"
              value={formData.displayOrder}
              onChange={(e) => setFormData({ ...formData, displayOrder: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <Button
              type="button"
              onClick={() => setModalOpen(false)}
              variant="secondary"
              size="sm"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={submitting}
            >
              {editCategory ? 'Save Changes' : 'Create Category'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminCategories;
