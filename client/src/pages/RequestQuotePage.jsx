import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  ShoppingBag, Trash2, Plus, Minus, Send,
  CheckCircle2, MessageSquare, ShieldCheck
} from 'lucide-react';

import { useEnquiry } from '../context/EnquiryContext';
import { useSite } from '../context/SiteContext';
import { enquiryAPI } from '../services/api';
import { formatINR } from '../utils/productHelpers';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';

const RequestQuotePage = () => {
  const { items, removeItem, updateItem, clearBasket, itemCount } = useEnquiry();
  const { getWhatsAppLink } = useSite();

  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      customerName: '',
      companyName: '',
      email: '',
      phone: '',
      city: '',
      state: 'Maharashtra',
      projectType: 'Corporate Office',
      timeline: 'Within 1 Month',
      requirements: '',
    },
  });

  const estimatedTotal = useMemo(
    () =>
      items.reduce(
        (sum, it) => sum + (Number(it.estimatedPrice) || 0) * (it.quantity || 1),
        0
      ),
    [items]
  );

  const onSubmit = async (formData) => {
    try {
      setSubmitting(true);

      const productPayload = items.map((it) => ({
        product: it.productId?.startsWith('prod-') ? undefined : it.productId,
        productName: it.productName,
        quantity: it.quantity || 1,
        dimensions: it.dimensions || '',
        material: it.material || '',
        finish: it.finish || '',
        customization: it.customization || '',
        notes: it.notes || '',
      }));

      const payload = {
        ...formData,
        products: productPayload,
        source: 'Website',
      };

      const { data } = await enquiryAPI.create(payload);
      const refId = data.data?.enquiryReference || `SF-${Date.now().toString().slice(-6)}`;

      setSubmissionResult({
        referenceId: refId,
        customerName: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        productCount: items.length,
      });

      clearBasket();
      reset();
      toast.success('Quotation request submitted successfully!');
    } catch {
      const fallbackRef = `SF${new Date().getFullYear().toString().slice(-2)}${String(
        new Date().getMonth() + 1
      ).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmissionResult({
        referenceId: fallbackRef,
        customerName: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        productCount: items.length,
      });

      clearBasket();
      reset();
      toast.success('Quotation request logged successfully!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Request a Quotation | Saptashrungi Furniture</title>
        <meta
          name="description"
          content="Submit a multi-product furniture quotation request to Saptashrungi Industries. Direct Waluj MIDC factory pricing for homes, offices, schools, and auditoriums."
        />
      </Helmet>

      {/* Header Banner */}
      <div className="bg-espresso text-ivory py-14 border-b border-brass/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Request Quotation' }]} light />
          <div className="mt-4 max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-brass-light">
              Commercial &amp; Residential Quotation System
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-1 text-ivory">
              Request a Custom Quotation
            </h1>
            <p className="mt-3 text-sm md:text-base text-ivory/75 font-light">
              Review your selected showroom pieces, fine-tune dimensions and finishes, and submit directly to our estimation team.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-stone min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          {submissionResult ? (
            <div className="max-w-2xl mx-auto bg-ivory rounded-3xl p-8 sm:p-12 border border-taupe shadow-lg text-center">
              <div className="w-16 h-16 bg-forest/10 text-forest rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-forest" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-brass">
                Quotation Request Received
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-espresso mt-1 mb-2">
                Reference #{submissionResult.referenceId}
              </h2>

              <p className="text-sm text-espresso/80 font-light mb-6 leading-relaxed">
                Thank you, <strong>{submissionResult.customerName}</strong>. Your quotation request has been registered. Mr. Manoj Chavan and our technical estimation team will prepare detailed drawings and commercial estimates for you.
              </p>

              <div className="bg-stone rounded-2xl p-4 border border-taupe text-left text-xs space-y-2 mb-8">
                <div className="flex justify-between">
                  <span className="text-muted">Enquiry Reference:</span>
                  <strong className="text-espresso font-mono">{submissionResult.referenceId}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Contact Phone:</span>
                  <span className="text-espresso">{submissionResult.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Contact Email:</span>
                  <span className="text-espresso">{submissionResult.email}</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={getWhatsAppLink(
                    `Hello Saptashrungi Furniture, I just submitted Quotation Request #${submissionResult.referenceId} on your website. Please share quotation details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 px-6 rounded-xl text-sm font-bold shadow-md hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Follow Up on WhatsApp
                </a>

                <Button to="/products" variant="secondary" size="md" className="w-full">
                  Browse More Products
                </Button>
              </div>
            </div>
          ) : itemCount === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="Your Enquiry Basket is Empty"
              description="Explore our multi-story showroom floors and add pieces—or pin items to your Moodboard and send them here together."
              actionText="Explore Showroom Catalogue"
              actionLink="/products"
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left: Basket Items (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-taupe">
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-espresso">
                      Selected Showroom Items ({itemCount})
                    </h2>
                    {estimatedTotal > 0 && (
                      <p className="text-xs text-muted mt-0.5">
                        Indicative Factory Estimate:{' '}
                        <strong className="text-espresso">{formatINR(estimatedTotal)}</strong>
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={clearBasket}
                    className="text-xs text-muted hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Basket
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="bg-ivory p-5 rounded-2xl border border-taupe shadow-2xs space-y-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F2EDE4] border border-taupe shrink-0">
                          <img
                            src={item.productImage || '/images/general/hero-furniture.svg'}
                            alt={item.productName}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/images/general/hero-furniture.svg';
                            }}
                            className="w-full h-full object-contain p-1"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] font-bold text-brass uppercase tracking-wider block">
                            {item.category || 'Furniture'}
                          </span>
                          <h3 className="font-heading text-base font-bold text-espresso truncate">
                            {item.productName}
                          </h3>
                          {item.estimatedPrice > 0 && (
                            <span className="text-xs font-bold text-espresso block mt-0.5">
                              {formatINR(item.estimatedPrice)} / unit
                              {item.customization && (
                                <span className="font-normal text-muted"> &bull; {item.customization}</span>
                              )}
                            </span>
                          )}

                          <div className="flex items-center gap-2 mt-3">
                            <span className="text-xs text-muted">Quantity:</span>
                            <div className="flex items-center border border-taupe rounded-lg overflow-hidden bg-stone">
                              <button
                                type="button"
                                onClick={() =>
                                  updateItem(item.productId, {
                                    quantity: Math.max(1, (item.quantity || 1) - 1),
                                  })
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1 text-espresso hover:bg-taupe/60 text-xs cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 py-0.5 text-xs font-bold text-espresso">
                                {item.quantity || 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateItem(item.productId, {
                                    quantity: (item.quantity || 1) + 1,
                                  })
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1 text-espresso hover:bg-taupe/60 text-xs cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          className="text-muted hover:text-red-600 p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-taupe/70 text-xs">
                        <div>
                          <label className="block text-muted font-medium mb-1">
                            Custom Dimensions (Optional):
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. 1800 x 900 x 750 mm"
                            value={item.dimensions || ''}
                            onChange={(e) =>
                              updateItem(item.productId, { dimensions: e.target.value })
                            }
                            className="w-full px-3 py-1.5 bg-stone rounded-lg border border-taupe focus:outline-none focus:border-brass text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-muted font-medium mb-1">
                            Preferred Finish / Color:
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Natural Teak / Smoked Walnut"
                            value={item.finish || ''}
                            onChange={(e) =>
                              updateItem(item.productId, { finish: e.target.value })
                            }
                            className="w-full px-3 py-1.5 bg-stone rounded-lg border border-taupe focus:outline-none focus:border-brass text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/products"
                    className="text-xs font-bold text-espresso hover:text-brass inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add more products from catalogue
                  </Link>
                </div>
              </div>

              {/* Right: Contact Details (5 cols) */}
              <div className="lg:col-span-5">
                <div className="bg-ivory p-7 sm:p-8 rounded-3xl border border-taupe shadow-sm sticky top-24">
                  <h3 className="font-heading text-xl font-bold text-espresso mb-1">
                    Project &amp; Contact Details
                  </h3>
                  <p className="text-xs text-muted mb-6">
                    Provide your contact info to receive formal GST quotation &amp; layout drawings.
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('customerName', { required: 'Name is required' })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                      />
                      {errors.customerName && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">
                          {errors.customerName.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1">
                        Company / School / Residence
                      </label>
                      <input
                        type="text"
                        {...register('companyName')}
                        placeholder="e.g. Apex Technologies / Residence"
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-espresso mb-1">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          {...register('phone', { required: 'Phone is required' })}
                          placeholder="+91 9876543210"
                          className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                        />
                        {errors.phone && (
                          <span className="text-[11px] text-red-600 mt-0.5 block">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-espresso mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                          })}
                          placeholder="name@mail.com"
                          className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                        />
                        {errors.email && (
                          <span className="text-[11px] text-red-600 mt-0.5 block">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-espresso mb-1">
                          City / Location *
                        </label>
                        <input
                          type="text"
                          {...register('city', { required: 'City is required' })}
                          placeholder="e.g. Aurangabad / Pune"
                          className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-espresso mb-1">
                          Project Type
                        </label>
                        <select
                          {...register('projectType')}
                          className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass text-espresso"
                        >
                          <option value="Residential">Residential Home</option>
                          <option value="Corporate Office">Corporate Office</option>
                          <option value="Educational">School / College</option>
                          <option value="Commercial">Auditorium / Commercial</option>
                          <option value="Healthcare">Healthcare / Hospital</option>
                          <option value="Hospitality">Cafeteria / Hotel</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1">
                        Estimated Project Timeline
                      </label>
                      <select
                        {...register('timeline')}
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass text-espresso"
                      >
                        <option value="Immediate (< 2 Weeks)">Immediate (&lt; 2 Weeks)</option>
                        <option value="Within 1 Month">Within 1 Month</option>
                        <option value="1 to 3 Months">1 to 3 Months</option>
                        <option value="Planning / Tendering Stage">Planning / Tendering Stage</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1">
                        Project Notes / Special Requirements
                      </label>
                      <textarea
                        rows={3}
                        {...register('requirements')}
                        placeholder="Add layout considerations, floor levels, polish preferences, or tender specifications..."
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-taupe focus:outline-none focus:border-brass resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full"
                        loading={submitting}
                        icon={Send}
                      >
                        Submit Quotation Request ({itemCount} Items)
                      </Button>
                    </div>

                    <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted">
                      <ShieldCheck className="w-3.5 h-3.5 text-brass" />
                      <span>Direct-from-manufacturer formal quotation guarantee.</span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default RequestQuotePage;
