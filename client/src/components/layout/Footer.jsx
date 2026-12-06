import { Link } from 'react-router-dom';
import {
  MapPin, Phone, Mail, MessageSquare, ArrowRight,
  ShieldCheck, Award, Factory, Lock, ExternalLink
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { SHOWROOM_LOCATIONS } from '../../data/mallCatalog';

const FOOTER_CATEGORIES = [
  { name: 'Office Furniture', slug: 'office-furniture' },
  { name: 'School Furniture', slug: 'school-furniture' },
  { name: 'Conference Hall Furniture', slug: 'conference-furniture' },
  { name: 'Auditorium Furniture', slug: 'auditorium-furniture' },
  { name: 'Modular Workstations', slug: 'modular-workstations' },
  { name: 'Executive Chairs', slug: 'executive-chairs' },
  { name: 'Modular Kitchens', slug: 'modular-kitchens' },
  { name: 'Modular Wardrobes', slug: 'modular-wardrobes' },
  { name: 'Bedroom Furniture', slug: 'bedroom-furniture' },
  { name: 'Cafeteria & Library Chairs', slug: 'cafeteria-library-chairs' },
  { name: 'Kids Room Furniture', slug: 'kids-room-furniture' },
  { name: 'Other Seating Solutions', slug: 'other-seating-solutions' },
];

const Footer = () => {
  const { settings, getWhatsAppLink } = useSite();

  return (
    <footer className="bg-charcoal text-ivory/90 pt-16 pb-8 border-t-4 border-bronze">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Factory-Direct Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-bronze-light shrink-0">
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-ivory">Direct from Waluj MIDC Factory</h4>
              <p className="text-sm text-ivory/70 mt-1">
                Automated CNC sizing, 7-tank steel powder coating, and precision fabrication at Plot No. L-18/2, Aurangabad.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-bronze-light shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-ivory">Custom Sizes &amp; Layouts</h4>
              <p className="text-sm text-ivory/70 mt-1">
                Engineered to architects&apos; drawings, institutional tenders, and tailored residential kitchen/wardrobe plans.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-bronze-light shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-ivory">Trusted Institutional Partner</h4>
              <p className="text-sm text-ivory/70 mt-1">
                Proven supply to Godrej, Wipro, Videocon, Symbiosis, NRB &amp; Reliance across Maharashtra.
              </p>
            </div>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 min-w-0 space-y-4">
            <div className="flex flex-col">
              <span className="font-heading text-2xl font-bold tracking-wider text-ivory">
                SAPTASHRUNGI <span className="text-bronze-light">FURNITURE</span>
              </span>
              <span className="text-xs uppercase tracking-widest text-bronze font-semibold">
                M/S Saptashrungi Industries
              </span>
            </div>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              Maharashtra manufacturer of commercial seating, modular workstations, school/campus systems, and residential modular kitchens &amp; wardrobes under Proprietor <strong>Mr. Manoj Chavan</strong>.
            </p>

            <div className="pt-2">
              <a
                href={getWhatsAppLink('Hello Saptashrungi Industries, I would like to request a factory-direct quotation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-[#20bd5a] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp +91 9673827073</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 min-w-0 space-y-4">
            <h4 className="font-heading text-base font-bold text-bronze-light uppercase tracking-wider">
              Showroom Wings
            </h4>
            <ul className="space-y-2 text-sm text-ivory/70">
              <li>
                <Link to="/" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Virtual Mall Atrium
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Full Product Catalogue
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Institutional Projects
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Waluj MIDC Facility
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/request-quote" className="hover:text-ivory transition-colors flex items-center gap-1.5 font-bold text-bronze-light">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Bulk / Project Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-bronze" /> Contact &amp; Maps
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="lg:col-span-3 min-w-0 space-y-4">
            <h4 className="font-heading text-base font-bold text-bronze-light uppercase tracking-wider">
              12 Divisions
            </h4>
            <ul className="space-y-1.5 text-xs text-ivory/70">
              {FOOTER_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="hover:text-ivory transition-colors block py-0.5"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="text-bronze-light font-bold hover:underline">
                  All 12 Categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Showroom & Factory Locations with Google Maps */}
          <div className="lg:col-span-3 min-w-0 space-y-4">
            <h4 className="font-heading text-base font-bold text-bronze-light uppercase tracking-wider">
              Verified Locations
            </h4>
            <div className="space-y-3.5 text-xs text-ivory/70">
              {SHOWROOM_LOCATIONS.map((loc) => (
                <div key={loc.id}>
                  <p className="font-bold text-ivory flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-bronze shrink-0" /> {loc.title}:
                  </p>
                  <p className="mt-0.5 leading-relaxed">{loc.address}</p>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-bronze-light hover:underline mt-1"
                  >
                    Open in Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}

              <div className="pt-2 border-t border-white/10">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-1.5 text-ivory font-semibold hover:text-bronze-light"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze" /> {settings.phone}
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-1.5 text-ivory/80 hover:text-ivory mt-1 min-w-0"
                >
                  <Mail className="w-3.5 h-3.5 text-bronze shrink-0 mt-0.5" />
                  <span className="break-all min-w-0">{settings.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/50 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Saptashrungi Furniture (M/S Saptashrungi Industries). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Proprietor: Mr. Manoj Chavan</span>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1 text-ivory/40 hover:text-ivory transition-colors"
            >
              <Lock className="w-3 h-3" /> Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
