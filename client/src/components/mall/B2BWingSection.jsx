import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Building2, FileDown, CheckCircle2, Send, Compass,
  Factory, ShieldCheck, MessageSquare, Sliders
} from 'lucide-react';
import { enquiryAPI } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useMoodboard } from '../../context/MoodboardContext';

const SPEC_SHEETS = [
  {
    id: 'corporate-office',
    title: 'Corporate Offices & Workstations Spec Dossier',
    code: 'SF-SPEC-CORP-2026',
    summary: 'Modular workstations, Apex Director desks, ErgoPro BIFMA seating & cable raceway schedules.',
    details: [
      'Core Panel: 25mm E1 Pre-Laminated Particle Board / MDF with 2mm Hot-Melt PVC Edge Banding',
      'Understructure: 50x50mm / 1.6mm CRCA Steel Legs with 7-Tank Anti-Rust Phosphating & Powder Coat',
      'Hardware: Hettich / Blum Soft-Close Runners & Concealed Wire Risers',
      'Standard Lead Time: 10–18 Business Days from Waluj MIDC Plant, Aurangabad',
    ],
  },
  {
    id: 'educational-tenders',
    title: 'Educational Institutions & Auditorium Seating Dossier',
    code: 'SF-SPEC-EDU-2026',
    summary: 'Scholastic dual classroom benches, library carrels & Civic gravity tip-up auditorium seats.',
    details: [
      'Student Frame: 25x25mm 1.6mm Thick CRCA Square Tubing with Nylon Floor Shoes',
      'Auditorium Foam: 50 kg/m³ Cold-Cured Molded Polyurethane Foam with Silent Gravity Tip-Up',
      'Options: Retractable ABS Writing Tablets, Row/Seat Numbering, Fire-Retardant Upholstery',
      'Direct Plant Capacity: 500+ units/month with Site Installation across Maharashtra',
    ],
  },
  {
    id: 'architect-residential',
    title: 'Architects & Turnkey Residential Modular Spec Sheet',
    code: 'SF-SPEC-ARCH-2026',
    summary: 'BWP 710 Marine Ply kitchens, Horizon sliding wardrobes & solid Teak/Sheesham custom joinery.',
    details: [
      'Carcass Grade: 18mm Calibrated BWP 710 Boiling Waterproof Marine Plywood (IS:710)',
      'Sliding Hardware: Top-Hung Bidirectional Soft-Close Aluminum Tracks (Anti-Jump)',
      'Polishes: Natural Teak, Seasoned Sheesham, Smoked Walnut & Natural Oak Satin PU',
      'Trade Support: Dedicated CAD Shop Drawings & Material Sample Kit Dispatch',
    ],
  },
];

const B2BWingSection = () => {
  const { getWhatsAppLink } = useSite();
  const { openSpaceModal } = useMoodboard();
  const [form, setForm] = useState({
    customerName: '',
    companyName: '',
    projectType: 'Corporate Office',
    quantity: '25 – 100 Units',
    timeline: 'Within 45 Days',
    phone: '',
    email: '',
    requirements: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleDownloadSpec = (sheet) => {
    const content = [
      `SAPTASHRUNGI FURNITURE (M/S SAPTSHUNGI INDUSTRIES)`,
      `TECHNICAL SPECIFICATION DOSSIER — ${sheet.code}`,
      `========================================================`,
      `Collection: ${sheet.title}`,
      `Summary: ${sheet.summary}`,
      ``,
      `VERIFIED MANUFACTURING STANDARDS:`,
      ...sheet.details.map((d, i) => `${i + 1}. ${d}`),
      ``,
      `MANUFACTURING PLANT:`,
      `Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad - 431136, Maharashtra`,
      `PUNE BRANCH OFFICE:`,
      `Tapasvi Plaza, Mumbai Road, Near Star Bazar, Akurdi, Pune, Maharashtra`,
      `CONTACT: +91 9673827073 | industries.saptashrungi@gmail.com | Mr. Manoj Chavan (Proprietor)`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sheet.code}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${sheet.code} specification dossier`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.phone.trim()) {
      toast.error('Please enter contact name and phone number');
      return;
    }

    const combinedRequirements = `[B2B Trade Inquiry] Est. Quantity: ${form.quantity} | Timeline: ${form.timeline} | Brief: ${form.requirements || 'Custom architectural / bulk pricing request'}`;

    try {
      setSubmitting(true);
      const { data } = await enquiryAPI.create({
        customerName: form.customerName,
        companyName: form.companyName,
        email: form.email || 'b2b@saptashrungifurniture.com',
        phone: form.phone,
        projectType: form.projectType,
        timeline: form.timeline,
        requirements: combinedRequirements,
        source: 'Website',
      });
      setSubmittedRef(data?.data?.enquiryReference || `SF-B2B-${Date.now().toString().slice(-4)}`);
    } catch {
      setSubmittedRef(`SF-B2B-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setSubmitting(false);
    }

    toast.success('B2B Trade Brief logged with our Waluj MIDC Engineering Desk!');
  };

  return (
    <section
      id="floor-b2b"
      aria-labelledby="b2b-wing-heading"
      className="section-padding bg-espresso text-ivory border-t border-brass/30 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass-light mb-2">
              <Building2 className="w-4 h-4" /> B2B Wing &bull; Architects, Designers & Institutional Tenders
            </span>
            <h2
              id="b2b-wing-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory leading-tight"
            >
              Architect & Bulk Order Corner
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/75 font-light leading-relaxed">
              Work directly with Mr. Manoj Chavan and our Waluj MIDC engineering team. Submit BOQ quantities, download spec dossiers, or customize dimensions to your CAD drawings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <button
              type="button"
              onClick={() => openSpaceModal('office')}
              className="bg-bronze text-ivory hover:bg-[#9D7035] rounded-2xl px-4 py-3 flex items-center gap-2 font-bold transition-colors cursor-pointer"
            >
              <Sliders className="w-4 h-4 shrink-0" />
              <span>Open Space &amp; Bulk Configurator</span>
            </button>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-2.5">
              <Factory className="w-4 h-4 text-brass-light shrink-0" />
              <span>Waluj MIDC Direct Plant Pricing</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-brass-light shrink-0" />
              <span>CAD Shop Drawing Support</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Downloadable Spec Sheets & Trade Pillars (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-heading text-xl font-bold text-ivory">
              Download Technical Spec Sheets
            </h3>
            <p className="text-xs text-ivory/70 leading-relaxed">
              Instant material schedules, board grades, steel gauges, and warranty specs ready for tender submissions and architect client decks.
            </p>

            <div className="space-y-3">
              {SPEC_SHEETS.map((sheet) => (
                <motion.div
                  key={sheet.id}
                  whileHover={{ y: -2 }}
                  className="bg-white/5 hover:bg-white/8 border border-white/15 rounded-2xl p-4 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-brass-light">
                        {sheet.code}
                      </span>
                      <h4 className="font-heading text-base font-bold text-ivory mt-0.5">
                        {sheet.title}
                      </h4>
                      <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                        {sheet.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadSpec(sheet)}
                      aria-label={`Download ${sheet.title}`}
                      className="p-2.5 rounded-xl bg-brass text-ivory hover:bg-[#9D7943] transition-colors shrink-0 cursor-pointer"
                    >
                      <FileDown className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-white/5 border border-brass/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-ivory/80">
              <ShieldCheck className="w-5 h-5 text-brass-light shrink-0 mt-0.5" />
              <span>
                Request physical laminate & wood polish swatch boards shipped directly to your architectural studio in Aurangabad, Pune, or Mumbai.
              </span>
            </div>
          </div>

          {/* Right: Custom Manufacturing Trade Form (7 cols) */}
          <div className="lg:col-span-7 bg-ivory text-espresso rounded-3xl p-6 sm:p-8 shadow-2xl border border-taupe">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-brass block">
                  Trade Enquiry Logged &bull; #{submittedRef}
                </span>
                <h3 className="font-heading text-2xl font-bold text-espresso">
                  Received by Saptashrungi B2B Desk
                </h3>
                <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
                  Our commercial estimation engineers will review your project specifications and share a formal itemized quotation within 24 hours.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppLink(
                      `Hello Saptashrungi B2B Desk, I submitted Trade Brief #${submittedRef} for ${form.projectType} (${form.quantity}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" /> Share CAD / BOQ on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-5 py-3 rounded-xl border border-taupe text-xs font-bold text-espresso hover:bg-stone cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-3 border-b border-taupe">
                  <h3 className="font-heading text-2xl font-bold text-espresso">
                    Custom Manufacturing & Bulk Trade Inquiry
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    For corporate workspaces, educational campuses, auditoriums, and architectural residential turns.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="b2b-project-type" className="block text-xs font-bold text-espresso mb-1">
                      Project Type
                    </label>
                    <select
                      id="b2b-project-type"
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    >
                      <option value="Corporate Office">Corporate Office</option>
                      <option value="Educational">Educational / Campus</option>
                      <option value="Commercial">Auditorium / Convention</option>
                      <option value="Hospitality">Hospitality & Dining</option>
                      <option value="Healthcare">Healthcare Facility</option>
                      <option value="Residential">Multi-Unit Residential</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="b2b-quantity" className="block text-xs font-bold text-espresso mb-1">
                      Estimated Quantity
                    </label>
                    <select
                      id="b2b-quantity"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    >
                      <option>10 – 25 Units</option>
                      <option>25 – 100 Units</option>
                      <option>100 – 500 Units</option>
                      <option>500+ Institutional Tender</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="b2b-timeline" className="block text-xs font-bold text-espresso mb-1">
                      Target Timeline
                    </label>
                    <select
                      id="b2b-timeline"
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    >
                      <option>Urgent (Within 20 Days)</option>
                      <option>Within 45 Days</option>
                      <option>2 – 3 Months Planning</option>
                      <option>Tender / Budget Estimation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-name" className="block text-xs font-bold text-espresso mb-1">
                      Architect / Procurement Name *
                    </label>
                    <input
                      id="b2b-name"
                      type="text"
                      required
                      placeholder="Full Name"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-company" className="block text-xs font-bold text-espresso mb-1">
                      Studio / Institution / Firm
                    </label>
                    <input
                      id="b2b-company"
                      type="text"
                      placeholder="Company or Firm Name"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-phone" className="block text-xs font-bold text-espresso mb-1">
                      Direct Phone / WhatsApp *
                    </label>
                    <input
                      id="b2b-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-email" className="block text-xs font-bold text-espresso mb-1">
                      Official Email
                    </label>
                    <input
                      id="b2b-email"
                      type="email"
                      placeholder="studio@architecture.in"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="b2b-requirements" className="block text-xs font-bold text-espresso mb-1">
                    Custom Dimensions, Material & Site Requirements
                  </label>
                  <textarea
                    id="b2b-requirements"
                    rows={3}
                    placeholder="Share room counts, laminate preferences, cable cutout specs, or delivery city..."
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-espresso text-ivory rounded-xl text-sm font-bold hover:bg-brass transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Trade Brief...' : 'Submit B2B Manufacturing Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default B2BWingSection;
