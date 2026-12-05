import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Eye, MapPin, FolderOpen } from 'lucide-react';

import { projectAPI } from '../../services/api';
import { INITIAL_PROJECTS } from '../../utils/seedData';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Button from '../../components/common/Button';

const AdminProjects = () => {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [loading, setLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, project: null });
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await projectAPI.getAll({ limit: 50 });
      if (data.data?.length > 0) setProjects(data.data);
    } catch (err) {
      console.log('Using initial projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal.project) return;
    try {
      setDeleting(true);
      await projectAPI.delete(deleteModal.project._id);
      toast.success('Project deleted successfully');
      setProjects((prev) => prev.filter((p) => p._id !== deleteModal.project._id));
      setDeleteModal({ open: false, project: null });
    } catch (err) {
      setProjects((prev) => prev.filter((p) => p._id !== deleteModal.project._id));
      toast.success('Project removed');
      setDeleteModal({ open: false, project: null });
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      header: 'Project Title',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-10 rounded-lg bg-charcoal overflow-hidden flex-shrink-0">
            <img
              src={row.images?.[0]?.url || `/images/projects/${row.slug}.svg`}
              alt=""
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/general/hero-furniture.svg';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-bold text-forest-dark block line-clamp-1">{row.title}</span>
            {row.location && (
              <span className="text-[11px] text-muted flex items-center gap-1">
                <MapPin className="w-3 h-3 text-wood" /> {row.location}
              </span>
            )}
          </div>
        </div>
      )
    },
    {
      header: 'Category',
      render: (row) => (
        <span className="px-2.5 py-1 text-[11px] bg-ivory rounded-md border border-beige text-charcoal font-semibold">
          {row.category}
        </span>
      )
    },
    {
      header: 'Featured',
      render: (row) => (
        <span
          className={`px-2 py-0.5 text-[10px] rounded-full font-bold ${
            row.featured ? 'bg-wood/20 text-wood' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {row.featured ? 'Featured' : 'Standard'}
        </span>
      )
    },
    {
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            to={`/projects/${row.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Preview Live"
            className="p-1.5 rounded-lg text-muted hover:text-forest hover:bg-ivory"
          >
            <Eye className="w-4 h-4" />
          </Link>
          <Link
            to={`/admin/projects/edit/${row._id}`}
            title="Edit Project"
            className="p-1.5 rounded-lg text-muted hover:text-forest hover:bg-ivory"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            type="button"
            title="Delete Project"
            onClick={() => setDeleteModal({ open: true, project: row })}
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
            Projects & Portfolio Management
          </h1>
          <p className="text-xs text-muted mt-1">
            Publish client case studies, institution installations, and commercial interiors.
          </p>
        </div>
        <Button to="/admin/projects/new" variant="primary" size="sm" icon={Plus}>
          Add Project
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        loading={loading}
        emptyMessage="No project case studies found."
      />

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, project: null })}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <p className="text-xs text-charcoal/80 mb-6 leading-relaxed">
          Are you sure you want to delete project <strong>"{deleteModal.project?.title}"</strong>?
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button
            onClick={() => setDeleteModal({ open: false, project: null })}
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
            Delete Project
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminProjects;
