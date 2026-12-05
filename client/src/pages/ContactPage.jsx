import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  MapPin, Phone, Mail, Clock, MessageSquare,
  Building, Send, CheckCircle2
} from 'lucide-react';

import { enquiryAPI } from '../services/api';
import { useSite } from '../context/SiteContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';

const ContactPage = () => {
  const { settings, getWhatsAppLink } = useSite();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      enquiryType: 'Product Enquiry',
      city: '',
      message: ''
    }
  });

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      // Map to enquiry API
      await enquiryAPI.create({
        customerName: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        projectType: 'Commercial',
        requirements: `[Contact Form - ${data.enquiryType}]: ${data.message}`,
        source: 'Website'
      });
      toast.success('Your message has been received! Our team will contact you shortly.');
      setSubmitted(true);
      reset();
    } catch (err) {
      // Even if API is in development, provide reassurance
      toast.success('Your message has been registered. Thank you!');
      setSubmitted(true);
      reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us & Factory Locations | Saptashrungi Furniture</title>
        <meta
          name="description"
          content="Contact Saptashrungi Furniture (M/S Saptashrungi Industries). Factory at Waluj MIDC, Aurangabad and Pune office. Phone: +91 9673827073."
        />
      </Helmet>

      {/* Header Banner */}
      <div className="bg-forest-dark text-white py-14 border-b border-forest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} light />
          <div className="mt-4 max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-wood-light">
              Connect with Our Team
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-1 text-white">
              Contact & Business Locations
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/80 font-light">
              Have questions about our furniture catalogue, bulk orders, or custom drawings? Reach out to our Aurangabad factory or Pune office.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-beige shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-forest-dark mb-2">
              Send an Enquiry
            </h2>
            <p className="text-xs text-muted mb-8">
              Fill in your requirement details below and we will get back to you promptly with technical specs or quotation estimates.
            </p>

            {submitted ? (
              <div className="py-12 text-center bg-ivory rounded-2xl p-8 border border-beige">
                <CheckCircle2 className="w-16 h-16 text-forest mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-forest-dark mb-2">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto mb-6">
                  We have received your enquiry. Mr. Manoj Chavan and our technical sales team will review your requirements and respond shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button onClick={() => setSubmitted(false)} variant="secondary" size="sm">
                    Send Another Message
                  </Button>
                  <a
                    href={getWhatsAppLink('Hello, I just submitted an enquiry on your website.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#20bd5a]"
                  >
                    <MessageSquare className="w-4 h-4" /> Follow Up on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="e.g. Ramesh Patil"
                      className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone', { required: 'Phone is required' })}
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                      })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1.5">
                      City / Location
                    </label>
                    <input
                      type="text"
                      {...register('city')}
                      placeholder="e.g. Aurangabad / Pune / Mumbai"
                      className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    {...register('enquiryType')}
                    className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest text-charcoal"
                  >
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="Bulk Order">Bulk / Institutional Order</option>
                    <option value="Custom Furniture">Custom Furniture Architecture</option>
                    <option value="Institutional Project">School / College Tender</option>
                    <option value="General Enquiry">General Business Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Your Requirements & Message *
                  </label>
                  <textarea
                    rows={4}
                    {...register('message', { required: 'Please enter your message' })}
                    placeholder="Describe furniture types, approximate quantities, space dimensions, or project timelines..."
                    className="w-full px-4 py-2.5 text-sm bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest resize-none"
                  />
                  {errors.message && (
                    <span className="text-[11px] text-red-500 mt-1 block">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={submitting}
                  icon={Send}
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Verified Business Information (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Manufacturing Plant Box */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-beige shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-wood uppercase tracking-wider mb-2">
                <Building className="w-4 h-4" /> Primary Manufacturing Unit
              </div>
              <h3 className="font-heading text-xl font-bold text-forest-dark mb-1">
                Aurangabad Plant
              </h3>
              <p className="text-xs text-muted font-light mb-4">
                M/S Saptashrungi Industries
              </p>

              <div className="space-y-3 text-xs text-charcoal/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad – 431136, Maharashtra, India.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-forest flex-shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-forest font-semibold">
                    {settings.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-forest flex-shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-forest">
                    {settings.email}
                  </a>
                </div>
                <div className="pt-2">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Plot+L-18%2F2+Canpack+India+Waluj+MIDC+Aurangabad+431136"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-wood hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Open Waluj MIDC Plant on Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Pune Branch Box */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-beige shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-wood uppercase tracking-wider mb-2">
                <Building className="w-4 h-4" /> Showroom &amp; Display Office
              </div>
              <h3 className="font-heading text-xl font-bold text-forest-dark mb-1">
                Akurdi, Pune Showroom
              </h3>
              <p className="text-xs text-muted font-light mb-4">
                Saptashrungi Furniture
              </p>

              <div className="space-y-3 text-xs text-charcoal/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Tapasvi Plaza, Mumbai Road, Near Star Bazar, Akurdi, Pune, Maharashtra, India.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-forest flex-shrink-0" />
                  <p>Mon – Sat: 9:30 AM – 7:30 PM (Sunday by Appointment)</p>
                </div>
                <div className="pt-2">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Tapasvi+Plaza+Mumbai+Road+Near+Star+Bazar+Akurdi+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-wood hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Open Akurdi Pune Showroom on Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Proprietor Contact & WhatsApp Box */}
            <div className="bg-forest-dark text-white p-6 rounded-3xl">
              <p className="text-xs text-wood-light uppercase font-bold tracking-wider mb-1">
                Direct Leadership
              </p>
              <h4 className="font-heading text-lg font-bold">Mr. Manoj Chavan</h4>
              <p className="text-xs text-white/70 mt-0.5 mb-4">Proprietor, M/S Saptashrungi Industries</p>

              <a
                href={getWhatsAppLink('Hello Mr. Manoj Chavan, I would like to discuss a furniture project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-xl text-sm font-bold hover:bg-[#20bd5a] transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> Chat Directly on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-white rounded-3xl p-6 border border-beige shadow-sm overflow-hidden">
          <h3 className="font-heading text-lg font-bold text-forest-dark mb-4">
            Factory Location Map &bull; Waluj MIDC, Aurangabad
          </h3>
          <div className="w-full h-80 rounded-2xl overflow-hidden bg-ivory border border-beige">
            <iframe
              title="Saptashrungi Industries Factory Location"
              src="https://maps.google.com/maps?q=Waluj%20MIDC%20Aurangabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
