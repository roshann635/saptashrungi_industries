import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare, Search, Filter, Eye,
  ArrowUpRight, Phone, Mail, Clock
} from 'lucide-react';

import { enquiryAPI } from '../../services/api';
import DataTable from '../components/DataTable';

const STATUS_TABS = [
  'All',
  'New',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Converted',
  'Closed'
];

const STATUS_COLORS = {
  'New': 'bg-blue-100 text-blue-800 border-blue-200',
  'Contacted': 'bg-amber-100 text-amber-800 border-amber-200',
  'Quotation Sent': 'bg-purple-100 text-purple-800 border-purple-200',
  'Negotiation': 'bg-orange-100 text-orange-800 border-orange-200',
  'Converted': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Closed': 'bg-gray-100 text-gray-800 border-gray-200',
};

const SAMPLE_ENQUIRIES = [
  {
    _id: 'enq-001',
    enquiryReference: 'SF2611-0001',
    customerName: 'Anil Deshmukh',
    companyName: 'TechnoPark Solutions Pvt Ltd',
    email: 'anil@technopark.in',
    phone: '+91 9822012345',
    city: 'Aurangabad',
    projectType: 'Corporate Office',
    products: [
      { productName: 'Linear 4-Person Cluster Office Workstation', quantity: 15 },
      { productName: 'ErgoPro High-Back Mesh Executive Chair', quantity: 60 }
    ],
    status: 'New',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'enq-002',
    enquiryReference: 'SF2611-0002',
    customerName: 'Dr. K. R. Joshi (Principal)',
    companyName: 'Vidyapeeth Educational Trust',
    email: 'principal@vidyapeeth.edu.in',
    phone: '+91 9422098765',
    city: 'Pune',
    projectType: 'Educational',
    products: [
      { productName: 'Scholastic Dual Student Desk & Bench', quantity: 120 }
    ],
    status: 'Quotation Sent',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    _id: 'enq-003',
    enquiryReference: 'SF2611-0003',
    customerName: 'Sunita Gokhale',
    companyName: '',
    email: 'sunita.g@gmail.com',
    phone: '+91 9860011223',
    city: 'Nashik',
    projectType: 'Residential',
    products: [
      { productName: 'Regalia Acrylic High-Gloss Modular Kitchen', quantity: 1 }
    ],
    status: 'Contacted',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState(SAMPLE_ENQUIRIES);
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        setLoading(true);
        const { data } = await enquiryAPI.getAll({ limit: 100 });
        if (data.data?.length > 0) {
          setEnquiries(data.data);
        }
      } catch (err) {
        console.log('Using sample enquiries');
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiries();
  }, []);

  const filtered = enquiries.filter((enq) => {
    const matchTab = activeTab === 'All' || enq.status === activeTab;
    const matchSearch =
      !search ||
      enq.enquiryReference?.toLowerCase().includes(search.toLowerCase()) ||
      enq.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      enq.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      enq.phone?.includes(search);
    return matchTab && matchSearch;
  });

  const columns = [
    {
      header: 'Reference ID',
      accessor: 'enquiryReference',
      render: (row) => (
        <span className="font-mono font-bold text-forest">
          {row.enquiryReference}
        </span>
      )
    },
    {
      header: 'Customer Details',
      render: (row) => (
        <div>
          <span className="font-bold text-forest-dark block">{row.customerName}</span>
          {row.companyName && (
            <span className="text-[11px] text-muted block">{row.companyName}</span>
          )}
          <span className="text-[10px] text-muted block">{row.city}</span>
        </div>
      )
    },
    {
      header: 'Contact',
      render: (row) => (
        <div className="space-y-0.5 text-[11px]">
          <div className="flex items-center gap-1 text-charcoal">
            <Phone className="w-3 h-3 text-wood" /> {row.phone}
          </div>
          <div className="flex items-center gap-1 text-muted">
            <Mail className="w-3 h-3" /> {row.email}
          </div>
        </div>
      )
    },
    {
      header: 'Items Requested',
      render: (row) => {
        const count = row.products?.length || 0;
        return (
          <span className="px-2.5 py-1 text-[11px] bg-ivory rounded-md border border-beige font-semibold">
            {count} {count === 1 ? 'Product' : 'Products'}
          </span>
        );
      }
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
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <Link
          to={`/admin/enquiries/${row._id}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-forest text-white font-bold text-xs hover:bg-forest-dark transition-colors"
        >
          View Full <Eye className="w-3 h-3" />
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-dark">
            Customer Quotation Enquiries
          </h1>
          <p className="text-xs text-muted mt-1">
            Review multi-product quote requests, track client communications, and update quotation stages.
          </p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-beige">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-forest text-white shadow-sm'
                : 'bg-white text-muted hover:text-charcoal hover:bg-ivory'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="bg-white p-4 rounded-2xl border border-beige shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Ref ID, client name, or phone..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
          />
        </div>

        <span className="text-xs text-muted font-medium hidden sm:block">
          Showing <strong>{filtered.length}</strong> inquiries
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        loading={loading}
        emptyMessage="No quotation inquiries found."
      />
    </div>
  );
};

export default AdminEnquiries;
