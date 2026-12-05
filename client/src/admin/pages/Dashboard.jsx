import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package, Grid3X3, FolderOpen, MessageSquare,
  Plus, Eye, ArrowUpRight, Clock, CheckCircle2
} from 'lucide-react';

import { productAPI, categoryAPI, projectAPI, enquiryAPI } from '../../services/api';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_PROJECTS } from '../../utils/seedData';
import StatsCard from '../components/StatsCard';
import DataTable from '../components/DataTable';
import Button from '../../components/common/Button';

const STATUS_COLORS = {
  'New': 'bg-blue-100 text-blue-800 border-blue-200',
  'Contacted': 'bg-amber-100 text-amber-800 border-amber-200',
  'Quotation Sent': 'bg-purple-100 text-purple-800 border-purple-200',
  'Negotiation': 'bg-orange-100 text-orange-800 border-orange-200',
  'Converted': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Closed': 'bg-gray-100 text-gray-800 border-gray-200',
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: INITIAL_PRODUCTS.length,
    categories: INITIAL_CATEGORIES.length,
    projects: INITIAL_PROJECTS.length,
    enquiries: 3
  });
  const [recentEnquiries, setRecentEnquiries] = useState([
    {
      _id: 'enq-001',
      enquiryReference: 'SF2611-001',
      customerName: 'Anil Deshmukh',
      companyName: 'TechnoPark Solutions',
      phone: '+91 9822012345',
      productsCount: 4,
      status: 'New',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'enq-002',
      enquiryReference: 'SF2611-002',
      customerName: 'Principal Dr. K. Joshi',
      companyName: 'Vidyapeeth High School',
      phone: '+91 9422098765',
      productsCount: 60,
      status: 'Quotation Sent',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [prodRes, catRes, projRes, enqRes] = await Promise.allSettled([
          productAPI.getAll({ limit: 1 }),
          categoryAPI.getAll(),
          projectAPI.getAll({ limit: 1 }),
          enquiryAPI.getAll({ limit: 5 })
        ]);

        const newStats = { ...stats };
        if (prodRes.status === 'fulfilled' && prodRes.value.data?.pagination?.total !== undefined) {
          newStats.products = prodRes.value.data.pagination.total;
        }
        if (catRes.status === 'fulfilled' && Array.isArray(catRes.value.data?.data)) {
          newStats.categories = catRes.value.data.data.length;
        }
        if (projRes.status === 'fulfilled' && projRes.value.data?.pagination?.total !== undefined) {
          newStats.projects = projRes.value.data.pagination.total;
        }
        if (enqRes.status === 'fulfilled' && Array.isArray(enqRes.value.data?.data)) {
          newStats.enquiries = enqRes.value.data.pagination?.total || enqRes.value.data.data.length;
          if (enqRes.value.data.data.length > 0) {
            setRecentEnquiries(enqRes.value.data.data);
          }
        }
        setStats(newStats);
      } catch (err) {
        console.log('Using initial dashboard counters');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const columns = [
    {
      header: 'Reference',
      accessor: 'enquiryReference',
      render: (row) => (
        <span className="font-mono font-bold text-forest">
          {row.enquiryReference}
        </span>
      )
    },
    {
      header: 'Client / Organization',
      render: (row) => (
        <div>
          <span className="font-bold text-forest-dark block">{row.customerName}</span>
          {row.companyName && (
            <span className="text-[11px] text-muted block">{row.companyName}</span>
          )}
        </div>
      )
    },
    {
      header: 'Contact Phone',
      accessor: 'phone'
    },
    {
      header: 'Status',
      render: (row) => (
        <span
          className={`px-2.5 py-1 text-[11px] font-bold rounded-full border ${
            STATUS_COLORS[row.status] || STATUS_COLORS['New']
          }`}
        >
          {row.status || 'New'}
        </span>
      )
    },
    {
      header: 'Action',
      render: (row) => (
        <Link
          to={`/admin/enquiries/${row._id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-wood"
        >
          View Details <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-forest-dark">
            Operations Dashboard
          </h1>
          <p className="text-xs text-muted mt-1">
            Real-time management for Saptashrungi Furniture catalogue, orders, and inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button to="/admin/products/new" variant="primary" size="sm" icon={Plus}>
            Add New Product
          </Button>
          <Button to="/admin/projects/new" variant="secondary" size="sm" icon={Plus}>
            Add Project
          </Button>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Products"
          value={stats.products}
          icon={Package}
          subtitle="Catalogued furniture items"
        />
        <StatsCard
          title="Categories"
          value={stats.categories}
          icon={Grid3X3}
          subtitle="Active furniture taxonomy"
        />
        <StatsCard
          title="Completed Projects"
          value={stats.projects}
          icon={FolderOpen}
          subtitle="Published installations"
        />
        <StatsCard
          title="Enquiries / Quotes"
          value={stats.enquiries}
          icon={MessageSquare}
          subtitle="Customer quotation leads"
        />
      </div>

      {/* Recent Enquiries Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-forest-dark">
            Recent Quotation Requests
          </h2>
          <Link
            to="/admin/enquiries"
            className="text-xs font-bold text-wood hover:underline"
          >
            View All Enquiries &rarr;
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={recentEnquiries}
          loading={loading}
          emptyMessage="No customer enquiries received yet."
        />
      </div>
    </div>
  );
};

export default Dashboard;
