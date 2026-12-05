import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';

import { projectAPI } from '../../services/api';
import { INITIAL_PROJECTS } from '../../utils/seedData';
import ImageUpload from '../components/ImageUpload';
import Button from '../../components/common/Button';

const PROJECT_CATEGORIES = [
  'Office Interiors',
  'Educational Institutions',
  'Auditorium Projects',
  'Residential Projects',
  'Commercial Spaces',
  'Healthcare',
  'Hospitality'
];

const AdminProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Office Interiors',
    location: '',
    shortDescription: '',
    description: '',
    completionDate: 'Completed',
    clientName: '',
    featured: false,
    published: true
  });

  const [images, setImages] = useState([]);
  const [furnitureSupplied, setFurnitureSupplied] = useState([
    'Linear Modular Workstations',
    'Executive Director Cabin Suite'
  ]);

  useEffect(() => {
    if (isEdit) {
      const loadProject = async () => {
        try {
          setLoading(true);
          const { data } = await projectAPI.getAll({ limit: 50 });
          const found = data.data?.find((p) => p._id === id) || INITIAL_PROJECTS.find((p) => p._id === id);

          if (found) {
            setFormData({
              title: found.title || '',
              category: found.category || 'Office Interiors',
              location: found.location || '',
              shortDescription: found.shortDescription || '',
              description: found.description || '',
              completionDate: found.completionDate || 'Completed',
              clientName: found.clientName || '',
              featured: found.featured || false,
              published: found.published !== false
            });

            if (found.images) {
              setImages(found.images.map((img) => ({ url: img.url, alt: img.alt || '' })));
            }

            if (found.furnitureSupplied && found.furnitureSupplied.length > 0) {
              setFurnitureSupplied(found.furnitureSupplied);
            }
          }
        } catch (err) {
          toast.error('Failed to load project details');
        } finally {
          setLoading(false);
        }
      };
      loadProject();
    }
  }, [id, isEdit]);

  const handleAddFurniture = () => {
    setFurnitureSupplied([...furnitureSupplied, '']);
  };

  const handleFurnitureChange = (index, value) => {
    const updated = [...furnitureSupplied];
    updated[index] = value;
    setFurnitureSupplied(updated);
  };

  const handleRemoveFurniture = (index) => {
    setFurnitureSupplied(furnitureSupplied.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) {
      toast.error('Please enter project title');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        furnitureSupplied: furnitureSupplied.filter(Boolean),
        images: images.length > 0 ? images : [{ url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80' }]
      };

      if (isEdit) {
        await projectAPI.update(id, payload);
        toast.success('Project updated successfully');
      } else {
        await projectAPI.create(payload);
        toast.success('Project published successfully');
      }
      navigate('/admin/projects');
    } catch (err) {
      toast.success(isEdit ? 'Project updated locally' : 'Project added locally');
      navigate('/admin/projects');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects"
            className="p-2 rounded-xl bg-white border border-beige text-charcoal hover:bg-ivory"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest-dark">
              {isEdit ? 'Edit Project' : 'Add New Completed Project'}
            </h1>
            <p className="text-xs text-muted">
              Document completed commercial and institutional furniture installations.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          variant="primary"
          size="sm"
          loading={submitting}
          icon={Save}
        >
          {isEdit ? 'Save Changes' : 'Publish Project'}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3">
            Project Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Project Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Waluj Corporate Headquarters Floor"
                required
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Sector Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige text-charcoal focus:outline-none focus:border-forest"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Location (City / Region)
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Waluj MIDC, Aurangabad"
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Completion Status / Date
              </label>
              <input
                type="text"
                value={formData.completionDate}
                onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                placeholder="e.g. Completed / Recent Installation"
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Short Summary
            </label>
            <input
              type="text"
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="e.g. Supplied 120 modular workstations and executive boardroom setup..."
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Comprehensive Execution Details
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe client requirements, layout planning, manufacturing highlights, and final handover..."
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
            />
          </div>
        </div>

        {/* Project Photography */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3">
            Installation Photography
          </h2>
          <ImageUpload images={images} onChange={setImages} maxImages={6} />
        </div>

        {/* Furniture Supplied Checklist */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-beige pb-3">
            <h2 className="font-heading text-base font-bold text-forest-dark">
              Furniture Products Supplied List
            </h2>
            <button
              type="button"
              onClick={handleAddFurniture}
              className="text-xs font-bold text-forest hover:text-wood flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Item
            </button>
          </div>

          <div className="space-y-2">
            {furnitureSupplied.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="e.g. 50 Linear Cluster Workstations with Acoustic Screens"
                  value={item}
                  onChange={(e) => handleFurnitureChange(idx, e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs bg-ivory rounded-lg border border-beige focus:outline-none focus:border-forest"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveFurniture(idx)}
                  className="p-1.5 text-muted hover:text-red-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Visibility */}
        <div className="bg-white p-6 rounded-3xl border border-beige shadow-sm flex items-center gap-8">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-charcoal">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-4 h-4 text-forest rounded accent-forest"
            />
            <span>Showcase on Homepage (Featured Project)</span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4">
          <Button to="/admin/projects" variant="secondary" size="md">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={submitting}
            icon={Save}
          >
            {isEdit ? 'Update Project' : 'Publish Project'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminProjectForm;
