import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Factory, ShieldCheck, Target, HeartHandshake,
  MapPin, CheckCircle2, Award, Users, ArrowRight
} from 'lucide-react';

import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';

const INDUSTRIES = [
  'Corporate & Commercial Offices',
  'Schools, Colleges & Universities',
  'Auditoriums & Public Convention Halls',
  'Hospitals & Healthcare Facilities',
  'Hospitality & Cafeteria Spaces',
  'Architectural Residential Interiors'
];

const VALUES = [
  {
    title: 'Precision Craftsmanship',
    desc: 'Automated panel cutting, hot-melt edge sealing, and accurate joinery engineering for durable performance.'
  },
  {
    title: 'Customer-Centric Customization',
    desc: 'We do not force standard sizes. Every desk, partition, and wardrobe can be fabricated to your architectural drawings.'
  },
  {
    title: 'Direct Manufacturer Pricing',
    desc: 'Transparent pricing directly from our manufacturing unit at Waluj MIDC, eliminating dealer overheads.'
  },
  {
    title: 'On-Time Project Delivery',
    desc: 'Structured production cycles and dedicated installation crews ensure timely handover for corporate and institutional tenders.'
  }
];

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Saptashrungi Furniture (M/S Saptashrungi Industries)</title>
        <meta
          name="description"
          content="Learn about Saptashrungi Furniture, founded and led by Mr. Manoj Chavan. Direct furniture manufacturer based in Waluj MIDC, Aurangabad and Pune, Maharashtra."
        />
      </Helmet>

      {/* Hero Banner */}
      <div className="bg-forest-dark text-white py-16 border-b border-forest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About Us' }]} light />
          <div className="mt-4 max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-wood-light">
              Corporate Overview
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-1 text-white">
              About Saptashrungi Furniture
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/80 font-light leading-relaxed">
              M/S Saptashrungi Industries is a premier furniture manufacturing enterprise established in Maharashtra, delivering customized commercial, educational, and modular residential furniture solutions.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Leadership & Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-wood">
              Founding Leadership
            </span>
            <h2 className="font-heading text-3xl font-bold text-forest-dark leading-tight">
              Driven by Quality, Grounded in Engineering Excellence
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-light">
              Under the visionary stewardship of <strong>Mr. Manoj Chavan (Proprietor)</strong>, M/S Saptashrungi Industries has developed from a dedicated workshop into an advanced furniture manufacturing enterprise operating from <strong>Waluj MIDC, Aurangabad</strong> with branch operations in <strong>Akurdi, Pune</strong>.
            </p>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-light">
              Our core competency lies in understanding that furniture is not merely decorative; it is an active productivity tool for offices, an ergonomic foundation for students in schools, and an enduring investment for homes and institutions.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Button to="/manufacturing" variant="primary">
                Explore Manufacturing Facility
              </Button>
              <Button to="/contact" variant="secondary">
                Visit Our Locations
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-forest">
              <img
                src="/images/general/factory-plant.svg"
                alt="Furniture Manufacturing Workshop"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/general/factory-plant.svg';
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-forest-dark text-white p-5 rounded-2xl shadow-xl hidden sm:block max-w-xs border border-forest">
              <p className="font-heading text-lg font-bold text-wood-light">Waluj MIDC Plant</p>
              <p className="text-xs text-white/70 mt-1">Direct fabrication from raw board to finished installed spaces.</p>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-20">
          <div className="bg-white p-8 rounded-2xl border border-beige shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-forest-dark mb-3">Our Vision</h3>
            <p className="text-sm text-charcoal/80 leading-relaxed font-light">
              To be Maharashtra's most trusted and technologically competent manufacturer of commercial and institutional furniture, recognized for durable engineering, uncompromised material integrity, and prompt project execution.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-beige shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-forest-dark mb-3">Our Mission</h3>
            <p className="text-sm text-charcoal/80 leading-relaxed font-light">
              To provide institutional purchasers, architects, interior designers, and home owners with precision-built furniture that merges ergonomic comfort, aesthetic beauty, and long-term durability at direct-from-manufacturer economics.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <SectionHeading
            subtitle="Guiding Principles"
            title="Our Commitment to Quality"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-beige/80">
                <span className="text-xs font-bold text-wood font-mono">0{i + 1}</span>
                <h4 className="font-heading text-lg font-bold text-forest-dark mt-2 mb-2">
                  {v.title}
                </h4>
                <p className="text-xs text-muted leading-relaxed font-light">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sectors Served */}
        <div className="mt-20 bg-ivory p-8 md:p-12 rounded-3xl border border-beige">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-dark text-center mb-8">
            Industries We Proudly Serve
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIES.map((ind, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 bg-white rounded-xl border border-beige/60 text-sm font-semibold text-charcoal"
              >
                <CheckCircle2 className="w-5 h-5 text-wood flex-shrink-0" />
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
