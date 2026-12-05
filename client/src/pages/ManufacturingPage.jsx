import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Factory, ShieldCheck, Cog, CheckSquare2,
  Package, Truck, ArrowRight, Layers, Ruler
} from 'lucide-react';

import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Design Analysis & CAD Layouts',
    desc: 'Every project commences with deep analysis of client floor blueprints, optimizing ergonomics, gangway clearances, cable management pathways, and modular layout density.',
    icon: Ruler
  },
  {
    step: '02',
    title: 'Certified Material Procurement',
    desc: 'We procure boiling waterproof (BWP) 710 marine ply, certified pre-laminated boards, prime CRCA mild steel tubing, and tested hardware fittings from established suppliers.',
    icon: Layers
  },
  {
    step: '03',
    title: 'Precision Sizing & CNC Machining',
    desc: 'Panels and steel structures are cut, mitered, and drilled on high-precision woodworking and metal fabrication machinery, eliminating dimensional variance.',
    icon: Cog
  },
  {
    step: '04',
    title: 'Automated Hot-Melt Edge Sealing',
    desc: 'Moisture ingress is the primary cause of furniture degradation. We utilize high-temperature PVC edge banding machines applying 2mm edge bands with waterproof polyurethane hot-melt glue.',
    icon: ShieldCheck
  },
  {
    step: '05',
    title: 'Structural Pre-Assembly & Inspection',
    desc: 'Trial assemblies test load distribution, hinge fluidity, drawer runner alignment, and cable raceway continuities before batch manufacturing finishes.',
    icon: CheckSquare2
  },
  {
    step: '06',
    title: 'Protective Packaging & On-Site Installation',
    desc: 'Finished units receive multi-layer foam, bubble, and corrugated corner guards for transit from our Waluj MIDC facility to client premises across Maharashtra, installed by trained technicians.',
    icon: Truck
  }
];

const QUALITY_PILLARS = [
  {
    title: 'Structural Load Stability',
    desc: 'Workstations and student benches engineered to comfortably sustain heavy institutional load cycles without flexing.'
  },
  {
    title: 'Anti-Corrosion Metal Frames',
    desc: 'Mild steel CRCA components undergo multi-tank anti-rust phosphating prior to scratch-resistant powder coating.'
  },
  {
    title: 'Moisture & Termite Resistance',
    desc: 'BWP Grade marine plywood treated for termite resistance, specifically utilized in modular kitchens and base plinths.'
  },
  {
    title: 'BIFMA Ergonomic Guidelines',
    desc: 'Desks, keyboard clearances, seat depths, and backrest contours adhere to international ergonomic standards for human posture.'
  }
];

const ManufacturingPage = () => {
  return (
    <>
      <Helmet>
        <title>Manufacturing Capabilities & Plant | Saptashrungi Furniture</title>
        <meta
          name="description"
          content="Explore the furniture manufacturing facility of Saptashrungi Industries at Waluj MIDC, Aurangabad. Precision wood machining, edge banding, and powder coating."
        />
      </Helmet>

      {/* Hero Banner */}
      <div className="bg-forest-dark text-white py-16 border-b border-forest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Manufacturing' }]} light />
          <div className="mt-4 max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-wood-light">
              Waluj MIDC &bull; Aurangabad
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-1 text-white">
              Manufacturing Excellence
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/80 font-light leading-relaxed">
              Inside our manufacturing facility at Plot No. L-18/2, Waluj MIDC, Aurangabad, precision engineering meets dependable industrial craftsmanship.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Plant Overview */}
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-beige shadow-sm mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-wood">
                Direct Production Plant
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest-dark mt-1 mb-4">
                Waluj MIDC Industrial Manufacturing Facility
              </h2>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light mb-4">
                Our manufacturing plant is located in the prominent industrial hub of <strong>Waluj MIDC, Aurangabad</strong> (Plot No. L-18/2, In front of Canpack India Ltd).
              </p>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light mb-6">
                Equipped with panel saws, multi-spindle boring units, edge-banding machinery, and specialized steel fabrication stations, we execute both bespoke modular designs and large-scale bulk tenders under one roof.
              </p>
              <div className="p-4 bg-ivory rounded-xl border border-beige/80">
                <p className="text-xs font-semibold text-forest-dark">
                  Factory Address:
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad – 431136, Maharashtra
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-forest shadow-md">
              <img
                src="/images/general/factory-plant.svg"
                alt="Waluj MIDC Factory Machinery"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/general/factory-plant.svg';
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 6 Step Production Workflow */}
        <SectionHeading
          subtitle="Precision Engineering Cycle"
          title="Our Manufacturing Process"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step) => {
            const IconC = step.icon;
            return (
              <div
                key={step.step}
                className="bg-white p-7 rounded-2xl border border-beige shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading text-3xl font-extrabold text-wood">
                    {step.step}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-forest/10 text-forest flex items-center justify-center">
                    <IconC className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-bold text-forest-dark mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quality Standards */}
        <div className="mt-20">
          <SectionHeading
            subtitle="Zero Compromise"
            title="Quality Assurance Pillars"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUALITY_PILLARS.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-beige/80">
                <div className="w-10 h-10 rounded-lg bg-forest text-white flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-heading text-base font-bold text-forest-dark mb-2">
                  {p.title}
                </h4>
                <p className="text-xs text-muted leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Plant Visit / Quotation CTA */}
        <div className="mt-20 bg-forest-dark text-white p-8 md:p-12 rounded-3xl text-center">
          <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            Schedule a Factory Visit or Request a Quotation
          </h3>
          <p className="text-xs md:text-sm text-white/70 max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Architects, contractors, and institutional procurement officers are welcome to inspect our Waluj MIDC plant and examine material samples firsthand.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/request-quote" variant="wood" size="lg">
              Submit Quotation Request
            </Button>
            <Button to="/contact" variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-forest-dark">
              Contact Factory Directly
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManufacturingPage;
