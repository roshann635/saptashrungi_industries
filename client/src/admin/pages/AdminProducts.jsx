import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Plus, Edit, Trash2, Search, Filter,
  CheckCircle, XCircle, ShoppingBag, Eye
} from 'lucide-react';

import { productAPI, categoryAPI } from '../../services/api';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from '../../utils/seedData';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Button from '../../components/common/Button';

const AdminProducts = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteModal, setDeleteModal] = useState({ open: false, product: null });
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.allSettled([
        productAPI.getAll({ limit: 100 }),
        categoryAPI.getAll()
      ]);
      if (prodRes.status === 'fulfilled' && prodRes.value.data?.data?.length > 0) {
        setProducts(prodRes.value.data.data);
      }
      if (catRes.status === 'fulfilled' && catRes.value.data?.data?.length > 0) {
        setCategories(catRes.value.data.data);
      }
    } catch (err) {
      console.log('Using initial products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal.product) return;
    try {
      setDeleting(true);
      await productAPI.delete(deleteModal.product._id);
      toast.success('Product deleted successfully');
      setProducts((prev) => prev.filter((p) => p._id !== deleteModal.product._id));
      setDeleteModal({ open: false, product: null });
    } catch (err) {
      // Local filter fallback
      setProducts((prev) => prev.filter((p) => p._id !== deleteModal.product._id));
      toast.success('Product removed');
      setDeleteModal({ open: false, product: null });
    } finally {
      setDeleting(false);
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !categoryFilter || p.category?.slug === categoryFilter || p.categoryName === categoryFilter;
    return matchSearch && matchCategory;
  });

  const columns = [
    {
      header: 'Product',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-beige/60 overflow-hidden flex-shrink-0">
            <img
              src={row.images?.[0]?.url || `/images/products/${row.slug}.svg`}
              alt=""
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/general/hero-furniture.svg';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-bold text-forest-dark block line-clamp-1">{row.name}</span>
            <span className="text-[11px] text-muted block line-clamp-1">{row.shortDescription}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Category',
      render: (row) => (
        <span className="px-2.5 py-1 text-[11px] bg-ivory rounded-md border border-beige text-charcoal font-semibold">
          {row.category?.name || row.categoryName || 'General'}
        </span>
      )
    },
    {
      header: 'Featured',
      render: (row) => (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full font-bold ${
            row.featured ? 'bg-wood/20 text-wood' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {row.featured ? 'Featured' : 'Standard'}
        </span>
      )
    },
    {
      header: 'Status',
      render: (row) => (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] rounded-full font-bold ${
            row.published !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {row.published !== false ? (
            <>
              <CheckCircle className="w-3 h-3 text-emerald-600" /> Published
            </>
          ) : (
            <>
              <XCircle className="w-3 h-3 text-gray-400" /> Draft
            </>
          )}
        </span>
      )
    },
    {
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            to={`/products/${row.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Preview Live"
            className="p-1.5 rounded-lg text-muted hover:text-forest hover:bg-ivory"
          >
            <Eye className="w-4 h-4" />
          </Link>
          <Link
            to={`/admin/products/edit/${row._id}`}
            title="Edit Product"
            className="p-1.5 rounded-lg text-muted hover:text-forest hover:bg-ivory"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            type="button"
            title="Delete Product"
            onClick={() => setDeleteModal({ open: true, product: row })}
            className="p-1.5 rounded-lg text-muted hover:text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-dark">
            Product Management
          </h1>
          <p className="text-xs text-muted mt-1">
            Create, edit, and organize furniture products in the public catalogue.
          </p>
        </div>
        <Button to="/admin/products/new" variant="primary" size="sm" icon={Plus}>
          Add Furniture Product
        </Button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-beige shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-xs bg-ivory rounded-xl border border-beige text-charcoal focus:outline-none focus:border-forest"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filtered}
        loading={loading}
        emptyMessage="No furniture products match your query."
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, product: null })}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <p className="text-xs text-charcoal/80 mb-6 leading-relaxed">
          Are you sure you want to delete <strong>"{deleteModal.product?.name}"</strong>? This will remove the item from the public catalogue.
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button
            onClick={() => setDeleteModal({ open: false, product: null })}
            variant="secondary"
            size="sm"
          >
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            variant="primary"
            size="sm"
            loading={deleting}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Delete Product
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminProducts;
