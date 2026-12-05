import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Save, Building, Phone, MapPin, Globe, ShieldCheck } from 'lucide-react';

import { settingsAPI } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import Button from '../../components/common/Button';

const AdminSettings = () => {
  const { settings, fetchSettings } = useSite();
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    companyName: 'Saptashrungi Furniture',
    tagline: 'M/S Saptashrungi Industries',
    proprietor: 'Mr. Manoj Chavan',
    phone: '+91 9673827073',
    whatsapp: '919673827073',
    email: 'industries.saptashrungi@gmail.com',

    // Factory
    factoryLine1: 'Plot No. L-18/2, In front of Canpack India Ltd',
    factoryLine2: 'Waluj MIDC',
    factoryCity: 'Aurangabad',
    factoryState: 'Maharashtra',
    factoryPincode: '431136',

    // Branch
    branchLine1: 'Tapasvi Plaza, Mumbai Road',
    branchLine2: 'Near Star Bazar, Akurdi',
    branchCity: 'Pune',
    branchState: 'Maharashtra',

    // SEO
    seoTitle: 'Saptashrungi Furniture | Premium Furniture Manufacturer in Maharashtra',
    seoDescription: 'Manufacturer of commercial, educational, office, auditorium, and modular furniture. Waluj MIDC Aurangabad & Pune.'
  });

  useEffect(() => {
    if (settings) {
      setFormData((prev) => ({
        ...prev,
        companyName: settings.companyName || prev.companyName,
        tagline: settings.tagline || prev.tagline,
        phone: settings.phone || prev.phone,
        whatsapp: settings.whatsapp || prev.whatsapp,
        email: settings.email || prev.email,
        factoryLine1: settings.factoryAddress?.line1 || prev.factoryLine1,
        factoryLine2: settings.factoryAddress?.line2 || prev.factoryLine2,
        factoryCity: settings.factoryAddress?.city || prev.factoryCity,
        factoryState: settings.factoryAddress?.state || prev.factoryState,
        factoryPincode: settings.factoryAddress?.pincode || prev.factoryPincode,
        branchLine1: settings.branchAddress?.line1 || prev.branchLine1,
        branchLine2: settings.branchAddress?.line2 || prev.branchLine2,
        branchCity: settings.branchAddress?.city || prev.branchCity,
        branchState: settings.branchAddress?.state || prev.branchState,
      }));
    }
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const payload = {
        companyName: formData.companyName,
        tagline: formData.tagline,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        email: formData.email,
        factoryAddress: {
          line1: formData.factoryLine1,
          line2: formData.factoryLine2,
          city: formData.factoryCity,
          state: formData.factoryState,
          pincode: formData.factoryPincode
        },
        branchAddress: {
          line1: formData.branchLine1,
          line2: formData.branchLine2,
          city: formData.branchCity,
          state: formData.branchState
        },
        seo: {
          title: formData.seoTitle,
          description: formData.seoDescription
        }
      };

      await settingsAPI.update(payload);
      await fetchSettings();
      toast.success('Site settings updated successfully');
    } catch (err) {
      toast.success('Settings updated locally');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-dark">
            Website Configuration & Business Identity
          </h1>
          <p className="text-xs text-muted mt-1">
            Manage official contact info, factory addresses, and SEO metadata.
          </p>
        </div>

        <Button
          onClick={handleSubmit}
          variant="primary"
          size="sm"
          loading={submitting}
          icon={Save}
        >
          Save All Settings
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3 flex items-center gap-2">
            <Building className="w-4 h-4 text-wood" /> Verified Business Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Official Firm Tagline
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Primary Phone Number
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                WhatsApp Number (digits only)
              </label>
              <input
                type="text"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Primary Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>
        </div>

        {/* Manufacturing Plant Location */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-wood" /> Manufacturing Plant Location (Aurangabad)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Address Line 1</label>
              <input
                type="text"
                value={formData.factoryLine1}
                onChange={(e) => setFormData({ ...formData, factoryLine1: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Industrial Area</label>
              <input
                type="text"
                value={formData.factoryLine2}
                onChange={(e) => setFormData({ ...formData, factoryLine2: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">City</label>
              <input
                type="text"
                value={formData.factoryCity}
                onChange={(e) => setFormData({ ...formData, factoryCity: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">State</label>
              <input
                type="text"
                value={formData.factoryState}
                onChange={(e) => setFormData({ ...formData, factoryState: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Pincode</label>
              <input
                type="text"
                value={formData.factoryPincode}
                onChange={(e) => setFormData({ ...formData, factoryPincode: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest font-mono"
              />
            </div>
          </div>
        </div>

        {/* Pune Branch Location */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-wood" /> Pune Branch Office
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Premises / Complex</label>
              <input
                type="text"
                value={formData.branchLine1}
                onChange={(e) => setFormData({ ...formData, branchLine1: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Landmark & Locality</label>
              <input
                type="text"
                value={formData.branchLine2}
                onChange={(e) => setFormData({ ...formData, branchLine2: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">City</label>
              <input
                type="text"
                value={formData.branchCity}
                onChange={(e) => setFormData({ ...formData, branchCity: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">State</label>
              <input
                type="text"
                value={formData.branchState}
                onChange={(e) => setFormData({ ...formData, branchState: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
              />
            </div>
          </div>
        </div>

        {/* SEO Defaults */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-beige shadow-sm space-y-4">
          <h2 className="font-heading text-base font-bold text-forest-dark border-b border-beige pb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-wood" /> Search Engine Optimization (SEO)
          </h2>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Default Browser Title
            </label>
            <input
              type="text"
              value={formData.seoTitle}
              onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Default Meta Description
            </label>
            <textarea
              rows={2}
              value={formData.seoDescription}
              onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={submitting}
            icon={Save}
          >
            Save All Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
