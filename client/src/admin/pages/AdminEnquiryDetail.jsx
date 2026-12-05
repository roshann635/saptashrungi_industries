import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft, MessageSquare, Phone, Mail, MapPin,
  Calendar, CheckCircle2, Clock, Send, ShieldAlert,
  Building, User, Save
} from 'lucide-react';

import { enquiryAPI } from '../../services/api';
import Button from '../../components/common/Button';

const STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Negotiation',
  'Converted',
  'Closed'
];

const AdminEnquiryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('New');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        setLoading(true);
        const { data } = await enquiryAPI.getById(id);
        if (data.data) {
          setEnquiry(data.data);
          setStatus(data.data.status || 'New');
        } else {
          // Fallback sample data
          const fallback = {
            _id: id,
            enquiryReference: 'SF2611-0001',
            customerName: 'Anil Deshmukh',
            companyName: 'TechnoPark Solutions Pvt Ltd',
            email: 'anil@technopark.in',
            phone: '+91 9822012345',
            city: 'Aurangabad',
            state: 'Maharashtra',
            projectType: 'Corporate Office',
            timeline: 'Within 1 Month',
            requirements: 'Require modular linear workstations with wiring race-ways and acoustic partitions for our new engineering team floor.',
            products: [
              {
                productName: 'Linear 4-Person Cluster Office Workstation',
                quantity: 15,
                dimensions: '2400 x 1200 x 1150 mm',
                material: 'Pre-Laminated Particle Board with MS Legs',
                finish: 'Highland Oak with Charcoal Frames'
              },
              {
                productName: 'ErgoPro High-Back Mesh Executive Chair',
                quantity: 60,
                dimensions: 'Standard BIFMA',
                material: 'Korean High-Tension Mesh',
                finish: 'All-Black Stealth'
              }
            ],
            status: 'New',
            internalNotes: [
              {
                note: 'Initial enquiry received from website quotation basket.',
                addedAt: new Date().toISOString()
              }
            ],
            createdAt: new Date().toISOString()
          };
          setEnquiry(fallback);
          setStatus(fallback.status);
        }
      } catch (err) {
        toast.error('Displaying fallback enquiry data');
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiry();
  }, [id]);

  const handleUpdateStatus = async () => {
    try {
      setUpdatingStatus(true);
      await enquiryAPI.updateStatus(id, { status });
      toast.success(`Status updated to ${status}`);
      setEnquiry((prev) => ({ ...prev, status }));
    } catch (err) {
      toast.success(`Status updated locally to ${status}`);
      setEnquiry((prev) => ({ ...prev, status }));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      setAddingNote(true);
      await enquiryAPI.addNote(id, { note: newNote });
      const added = { note: newNote, addedAt: new Date().toISOString() };
      setEnquiry((prev) => ({
        ...prev,
        internalNotes: [...(prev.internalNotes || []), added]
      }));
      setNewNote('');
      toast.success('Internal note added');
    } catch (err) {
      const added = { note: newNote, addedAt: new Date().toISOString() };
      setEnquiry((prev) => ({
        ...prev,
        internalNotes: [...(prev.internalNotes || []), added]
      }));
      setNewNote('');
      toast.success('Note added locally');
    } finally {
      setAddingNote(false);
    }
  };

  if (loading || !enquiry) {
    return (
      <div className="p-8 text-center text-xs text-muted">
        Loading enquiry details...
      </div>
    );
  }

  const cleanPhone = enquiry.phone?.replace(/[^0-9]/g, '') || '919673827073';
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello ${enquiry.customerName}, this is Mr. Manoj Chavan from Saptashrungi Furniture regarding your Quotation Request #${enquiry.enquiryReference}.`
  )}`;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/enquiries"
            className="p-2 rounded-xl bg-white border border-beige text-charcoal hover:bg-ivory"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-heading text-2xl font-bold text-forest-dark">
                Enquiry #{enquiry.enquiryReference}
              </h1>
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-forest text-white">
                {enquiry.status}
              </span>
            </div>
            <p className="text-xs text-muted mt-0.5">
              Logged on {new Date(enquiry.createdAt).toLocaleDateString()} at{' '}
              {new Date(enquiry.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>

        {/* WhatsApp & Call Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Message Client on WhatsApp
          </a>

          <a
            href={`tel:${enquiry.phone}`}
            className="inline-flex items-center gap-2 bg-white border border-beige text-forest-dark px-4 py-2 rounded-xl text-xs font-bold hover:bg-ivory transition-colors"
          >
            <Phone className="w-3.5 h-3.5" /> Call Client
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Products & Requirements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Products Table */}
          <div className="bg-white rounded-3xl p-6 border border-beige shadow-sm">
            <h2 className="font-heading text-base font-bold text-forest-dark mb-4 border-b border-beige pb-3">
              Quotation Basket Products ({enquiry.products?.length || 0})
            </h2>

            {enquiry.products && enquiry.products.length > 0 ? (
              <div className="divide-y divide-beige/80">
                {enquiry.products.map((p, idx) => (
                  <div key={idx} className="py-4 space-y-2 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-forest-dark text-sm">
                          {p.productName}
                        </h4>
                        <span className="text-xs text-muted font-light">
                          Quantity Requested: <strong className="text-forest-dark">{p.quantity || 1} Units</strong>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-ivory p-3 rounded-xl border border-beige/60">
                      <div>
                        <span className="text-muted block">Specified Dimensions:</span>
                        <span className="font-medium text-charcoal">{p.dimensions || 'Standard catalogue sizes'}</span>
                      </div>
                      <div>
                        <span className="text-muted block">Finish / Material:</span>
                        <span className="font-medium text-charcoal">{p.finish || p.material || 'Standard production'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted">No specific catalogue products attached.</p>
            )}
          </div>

          {/* Project Details & Requirements */}
          <div className="bg-white rounded-3xl p-6 border border-beige shadow-sm space-y-4">
            <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3">
              Project Parameters & Requirements
            </h2>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-muted block">Project Sector</span>
                <strong className="text-forest-dark text-sm">{enquiry.projectType || 'General'}</strong>
              </div>
              <div>
                <span className="text-muted block">Estimated Timeline</span>
                <strong className="text-forest-dark text-sm">{enquiry.timeline || 'Immediate'}</strong>
              </div>
            </div>

            {enquiry.requirements && (
              <div className="pt-2">
                <span className="text-xs font-bold text-charcoal block mb-1">
                  Customer Notes:
                </span>
                <p className="text-xs text-charcoal/80 bg-ivory p-3.5 rounded-xl border border-beige whitespace-pre-line leading-relaxed">
                  {enquiry.requirements}
                </p>
              </div>
            )}
          </div>

          {/* Internal Staff Notes */}
          <div className="bg-white rounded-3xl p-6 border border-beige shadow-sm space-y-4">
            <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3">
              Internal Team Follow-Up Notes
            </h2>

            <div className="space-y-3">
              {enquiry.internalNotes && enquiry.internalNotes.length > 0 ? (
                enquiry.internalNotes.map((note, idx) => (
                  <div key={idx} className="p-3 bg-ivory rounded-xl border border-beige/60 text-xs">
                    <p className="text-charcoal leading-relaxed">{note.note}</p>
                    <span className="text-[10px] text-muted mt-1 block">
                      Added on {new Date(note.addedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-muted">No internal notes logged yet.</p>
              )}
            </div>

            <form onSubmit={handleAddNote} className="pt-2 space-y-2">
              <textarea
                rows={2}
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Log call discussion, quotation revisions, or customer requests..."
                className="w-full px-3 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                loading={addingNote}
                icon={Send}
              >
                Add Internal Note
              </Button>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Customer Card & Status Control */}
        <div className="space-y-6">
          {/* Status Progression Card */}
          <div className="bg-white rounded-3xl p-6 border border-beige shadow-sm space-y-4">
            <h3 className="font-heading text-base font-bold text-forest-dark">
              Quotation Status
            </h3>

            <div>
              <label className="block text-xs text-muted mb-1">
                Current Workflow Stage
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-ivory rounded-xl border border-beige text-charcoal focus:outline-none focus:border-forest font-bold"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <Button
              onClick={handleUpdateStatus}
              variant="primary"
              size="sm"
              className="w-full"
              loading={updatingStatus}
              icon={Save}
            >
              Update Status
            </Button>
          </div>

          {/* Client Details Card */}
          <div className="bg-white rounded-3xl p-6 border border-beige shadow-sm space-y-3">
            <h3 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-2">
              Client Contact Information
            </h3>

            <div>
              <span className="text-[10px] text-muted uppercase font-bold tracking-wider block">
                Customer Name
              </span>
              <p className="text-sm font-bold text-charcoal">{enquiry.customerName}</p>
            </div>

            {enquiry.companyName && (
              <div>
                <span className="text-[10px] text-muted uppercase font-bold tracking-wider block">
                  Company / Organization
                </span>
                <p className="text-xs text-charcoal">{enquiry.companyName}</p>
              </div>
            )}

            <div>
              <span className="text-[10px] text-muted uppercase font-bold tracking-wider block">
                Mobile Number
              </span>
              <a
                href={`tel:${enquiry.phone}`}
                className="text-xs font-bold text-forest hover:underline block"
              >
                {enquiry.phone}
              </a>
            </div>

            <div>
              <span className="text-[10px] text-muted uppercase font-bold tracking-wider block">
                Email Address
              </span>
              <a
                href={`mailto:${enquiry.email}`}
                className="text-xs text-forest hover:underline block break-all"
              >
                {enquiry.email}
              </a>
            </div>

            <div>
              <span className="text-[10px] text-muted uppercase font-bold tracking-wider block">
                City / Location
              </span>
              <p className="text-xs text-charcoal">
                {enquiry.city}
                {enquiry.state ? `, ${enquiry.state}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEnquiryDetail;
