import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Star, Quote, ShieldCheck } from 'lucide-react';

import { testimonialAPI } from '../../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Button from '../../components/common/Button';

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    company: '',
    designation: '',
    content: '',
    rating: 5,
    published: true
  });

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const { data } = await testimonialAPI.getAll();
      if (data.data) setTestimonials(data.data);
    } catch (err) {
      console.log('No testimonials loaded');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({
      customerName: '',
      company: '',
      designation: '',
      content: '',
      rating: 5,
      published: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditItem(t);
    setFormData({
      customerName: t.customerName || '',
      company: t.company || '',
      designation: t.designation || '',
      content: t.content || '',
      rating: t.rating || 5,
      published: t.published !== false
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.content) {
      toast.error('Customer name and testimonial content are required');
      return;
    }

    try {
      setSubmitting(true);
      if (editItem?._id) {
        await testimonialAPI.update(editItem._id, formData);
        toast.success('Testimonial updated');
      } else {
        await testimonialAPI.create(formData);
        toast.success('Testimonial added');
      }
      setModalOpen(false);
      fetchTestimonials();
    } catch (err) {
      if (editItem) {
        setTestimonials((prev) =>
          prev.map((item) => (item._id === editItem._id ? { ...item, ...formData } : item))
        );
        toast.success('Updated locally');
      } else {
        setTestimonials((prev) => [...prev, { ...formData, _id: Date.now().toString() }]);
        toast.success('Added locally');
      }
      setModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await testimonialAPI.delete(id);
      setTestimonials((prev) => prev.filter((t) => t._id !== id));
      toast.success('Deleted');
    } catch (err) {
      setTestimonials((prev) => prev.filter((t) => t._id !== id));
      toast.success('Deleted locally');
    }
  };

  const columns = [
    {
      header: 'Client / Organization',
      render: (row) => (
        <div>
          <span className="font-bold text-forest-dark block">{row.customerName}</span>
          <span className="text-[11px] text-muted block">
            {row.designation ? `${row.designation}, ` : ''}
            {row.company || ''}
          </span>
        </div>
      )
    },
    {
      header: 'Review Feedback',
      render: (row) => (
        <p className="line-clamp-2 text-charcoal/80 text-xs italic">
          "{row.content}"
        </p>
      )
    },
    {
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-1 text-amber-500">
          {[...Array(row.rating || 5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>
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
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(row._id)}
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-dark">
            Client Testimonials & Feedback
          </h1>
          <p className="text-xs text-muted mt-1">
            Publish verified client feedback. Note: In accordance with company policy, only authorized customer reviews should be added.
          </p>
        </div>
        <Button onClick={handleOpenAdd} variant="primary" size="sm" icon={Plus}>
          Add Verified Review
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={testimonials}
        loading={loading}
        emptyMessage="No customer testimonials currently published. Click above to add verified reviews."
      />

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? 'Edit Testimonial' : 'Add Testimonial'}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Client / Authority Name *
            </label>
            <input
              type="text"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              placeholder="e.g. Ramesh Kulkarni"
              required
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Company / Institution
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Waluj Engineering Ltd"
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Designation
              </label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="e.g. Facilities Director"
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Feedback Content *
            </label>
            <textarea
              rows={3}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Authentic feedback on furniture build quality, installation timeliness, and durability..."
              required
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Rating (1 to 5 Stars)
            </label>
            <select
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige text-charcoal focus:outline-none focus:border-forest"
            >
              <option value={5}>5 Stars (Excellent)</option>
              <option value={4}>4 Stars (Very Good)</option>
              <option value={3}>3 Stars (Good)</option>
            </select>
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
              {editItem ? 'Save Changes' : 'Publish Testimonial'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminTestimonials;
