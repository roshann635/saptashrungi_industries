import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight, Video, Sparkles, Factory,
  Compass, CheckCircle2, PhoneCall, Sliders, Award
} from 'lucide-react';

import { productAPI, projectAPI } from '../services/api';
import { INITIAL_PRODUCTS, INITIAL_PROJECTS, INITIAL_CATEGORIES } from '../utils/seedData';
import { HERO_WORLDS, MALL_FLOORS, ROOM_VIGNETTES, TRUSTED_CLIENTS } from '../data/mallCatalog';
import { enrichProduct } from '../utils/productHelpers';
import { useSite } from '../context/SiteContext';
import { useMoodboard } from '../context/MoodboardContext';

import ElevatorRail from '../components/mall/ElevatorRail';
import ShopTheRoomVignette from '../components/mall/ShopTheRoomVignette';
import B2BWingSection from '../components/mall/B2BWingSection';
import ProductCard from '../components/common/ProductCard';
import ProjectCard from '../components/common/ProjectCard';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';

const MANUFACTURING_PILLARS = [
  { step: '01', title: 'CAD & Space Planning', desc: 'Translating corporate floor plates, school halls, and residential blueprints into accurate modular schedules.' },
  { step: '02', title: 'Prime Steel, FRP & BWP 710', desc: 'CRCA 18–20G steel tubes, molded FRP checkered sheets, UV-coated boards, and IS:710 marine plywood.' },
  { step: '03', title: '7-Tank Phosphating & CNC', desc: 'Automated panel sizing, 2mm polyurethane edge banding, and anti-rust epoxy powder coating in Waluj MIDC.' },
  { step: '04', title: 'On-Time Site Installation', desc: 'Strict quality audit, protected freight from Aurangabad & Pune, and installation by trained factory crews.' },
];

const HomePage = () => {
  const [catalogProducts, setCatalogProducts] = useState(INITIAL_PRODUCTS);
  const [featuredProjects, setFeaturedProjects] = useState(INITIAL_PROJECTS);
  const [heroWorldIdx, setHeroWorldIdx] = useState(0);

  const { getWhatsAppLink } = useSite();
  const { openTourModal, openSpaceModal } = useMoodboard();

  // Cycle smoothly across Saptashrungi's 3 core worlds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroWorldIdx((prev) => (prev + 1) % HERO_WORLDS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [prodRes, projRes] = await Promise.allSettled([
          productAPI.getAll({ limit: 60 }),
          projectAPI.getFeatured(),
        ]);

        if (prodRes.status === 'fulfilled' && prodRes.value.data?.data?.length > 0) {
          const apiItems = prodRes.value.data.data;
          const apiSlugs = new Set(apiItems.map((p) => p.slug));
          setCatalogProducts([
            ...apiItems,
            ...INITIAL_PRODUCTS.filter((p) => !apiSlugs.has(p.slug)),
          ]);
        }

        if (projRes.status === 'fulfilled' && projRes.value.data?.data?.length > 0) {
          setFeaturedProjects(projRes.value.data.data);
        }
      } catch {
        // Gracefully use verified seed catalog
      }
    };
    loadData();
  }, []);

  const enrichedProducts = useMemo(
    () => catalogProducts.map(enrichProduct),
    [catalogProducts]
  );

  const scrollToFloor = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const activeWorld = HERO_WORLDS[heroWorldIdx] || HERO_WORLDS[0];
  const showcaseFloors = MALL_FLOORS.filter((f) => f.key !== 'b2b');

  return (
    <>
      <Helmet>
        <title>M/S Saptashrungi Industries | Virtual Furniture Mall &amp; Factory-Direct Experience Center</title>
        <meta
          name="description"
          content="Factory-Direct Commercial, Educational & Modular Furniture — Crafted in Waluj MIDC, Aurangabad & Akurdi, Pune. Trusted by Godrej, Wipro, Videocon, Symbiosis, NRB & Reliance."
        />
      </Helmet>

      {/* Sticky Right-Edge Elevator Floor Switcher */}
      <ElevatorRail />

      {/* ===================================================================== */}
      {/* PHASE 2.1: GRAND SHOWROOM ATRIUM HERO (CYCLING 3 WORLDS)              */}
      {/* ===================================================================== */}
      <section className="relative min-h-[82vh] sm:min-h-[86vh] flex items-end bg-charcoal text-ivory overflow-hidden">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeWorld.id}
              src={activeWorld.image}
              alt={activeWorld.caption}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.88 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.9 }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = activeWorld.fallbackImage;
              }}
              className="w-full h-full object-cover animate-kenburns"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/95 via-charcoal/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/25" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Lower-Left Third Editorial Block */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal/80 backdrop-blur-md border border-bronze/55 text-bronze-light text-[11px] font-bold tracking-widest uppercase mb-5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>M/S Saptashrungi Industries &bull; Factory-Direct Experience Center</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-ivory leading-[1.08]"
            >
              Multi-Floor Virtual Furniture Mall.{' '}
              <span className="text-bronze-light italic font-normal block sm:inline">
                Engineered Direct at Plant Scale.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 text-sm sm:text-base text-ivory/88 font-light leading-relaxed max-w-xl"
            >
              Factory-Direct Commercial, Educational &amp; Modular Furniture &mdash; Crafted in Waluj MIDC, Aurangabad &amp; Akurdi, Pune.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToFloor('floor-g')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-bronze text-ivory rounded-xl text-sm sm:text-base font-bold shadow-xl hover:bg-[#9D7035] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <span>Walk the Showroom</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-ivory/70 bg-charcoal/45 backdrop-blur-xs text-ivory text-sm sm:text-base font-bold hover:bg-ivory hover:text-charcoal transition-all"
              >
                <span>Request Bulk / Project Quote</span>
              </Link>
            </motion.div>
          </div>

          {/* World Switcher Indicator Pills */}
          <div className="flex flex-col gap-2 w-full lg:w-72">
            <span className="text-[10px] font-bold uppercase tracking-widest text-bronze-light">
              Showcasing Wing ({heroWorldIdx + 1} / {HERO_WORLDS.length})
            </span>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-1.5">
              {HERO_WORLDS.map((world, idx) => {
                const isActive = idx === heroWorldIdx;
                return (
                  <button
                    key={world.id}
                    type="button"
                    onClick={() => setHeroWorldIdx(idx)}
                    className={`w-full text-left px-2.5 sm:px-3.5 py-2 rounded-xl border backdrop-blur-md transition-all cursor-pointer ${
                      isActive
                        ? 'bg-charcoal/90 border-bronze text-ivory shadow-lg'
                        : 'bg-charcoal/45 border-white/15 text-ivory/75 hover:text-ivory'
                    }`}
                  >
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-bronze-light block truncate">
                      {world.id === 'office' ? 'Floor 1 • Office' : world.id === 'campus' ? 'Floor 2 • Campus' : 'Floor 3 • Home'}
                    </span>
                    <span className="hidden lg:block text-[11px] line-clamp-1">{world.caption}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* "TRUSTED BY" CLIENT TRUST STRIP                                       */}
      {/* ===================================================================== */}
      <section aria-label="Trusted Institutional and Corporate Clients" className="bg-ivory border-b border-hairline py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <Award className="w-4 h-4 text-bronze" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
              Trusted By Leading Enterprises &amp; Institutions
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5 items-center flex-1 lg:max-w-3xl">
            {TRUSTED_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="text-center px-3 py-2 rounded-xl bg-stone/80 border border-hairline"
              >
                <span className="font-heading text-sm sm:text-base font-bold text-charcoal tracking-wide block">
                  {client.name}
                </span>
                <span className="text-[9px] text-steel hidden sm:block truncate">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MULTI-FLOOR DIRECTORY BAR                                             */}
      {/* ===================================================================== */}
      <section className="bg-stone border-b border-hairline py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-bronze">
              Multi-Floor Mall Directory &bull; Select Any Level
            </span>
            <button
              type="button"
              onClick={() => openSpaceModal('office')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal hover:text-bronze cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-bronze" /> Launch Space &amp; Bulk Configurator &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {MALL_FLOORS.map((floor) => (
              <button
                key={floor.key}
                type="button"
                onClick={() => scrollToFloor(floor.sectionId)}
                className="group flex items-start gap-3 p-3.5 rounded-2xl bg-ivory hover:bg-charcoal hover:text-ivory border border-hairline transition-all text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-charcoal text-bronze-light group-hover:bg-bronze group-hover:text-ivory font-heading font-bold text-xs flex items-center justify-center shrink-0 transition-colors">
                  {floor.code}
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-bronze group-hover:text-bronze-light block">
                    {floor.label}
                  </span>
                  <span className="font-heading text-sm font-bold block truncate">
                    {floor.title}
                  </span>
                  <span className="text-[11px] text-steel group-hover:text-ivory/75 line-clamp-1">
                    {floor.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FLOOR-BY-FLOOR EDITORIAL SHOWCASE & 3 INTERACTIVE VIGNETTES           */}
      {/* ===================================================================== */}
      {showcaseFloors.map((floor, floorIdx) => {
        const floorProducts = enrichedProducts.filter((p) => p.floor === floor.key);
        const vignette = floor.vignetteId ? ROOM_VIGNETTES[floor.vignetteId] : null;
        const isEven = floorIdx % 2 === 0;
        const leadPiece = floorProducts[0];
        const secondaryPieces = floorProducts.slice(1, 5);
        const spaceMode = floor.key === '3' ? 'home' : floor.key === '2' ? 'campus' : 'office';

        return (
          <section
            key={floor.key}
            id={floor.sectionId}
            aria-labelledby={`${floor.sectionId}-title`}
            className={`section-padding border-b border-hairline ${
              isEven ? 'bg-ivory' : 'bg-stone'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 2xl:pr-8 space-y-10 lg:space-y-12">
              {/* Floor Masthead */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="px-3 py-1 rounded-full bg-charcoal text-bronze-light text-xs font-bold uppercase tracking-widest">
                      {floor.label}
                    </span>
                    <span className="text-xs font-semibold text-bronze">{floor.subtitle}</span>
                  </div>

                  <h2
                    id={`${floor.sectionId}-title`}
                    className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight"
                  >
                    {floor.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-steel leading-relaxed">
                    {floor.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openSpaceModal(spaceMode)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline bg-stone hover:border-bronze text-xs font-bold text-charcoal transition-colors cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-bronze" />
                    Configure {floor.code} Bulk Plan
                  </button>
                  <button
                    type="button"
                    onClick={() => openTourModal(floor.key)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline bg-ivory hover:border-bronze text-xs font-bold text-charcoal transition-colors cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5 text-bronze" />
                    Tour {floor.label}
                  </button>
                  <Link
                    to={`/products?floor=${floor.key}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-charcoal text-ivory text-xs font-bold hover:bg-bronze transition-colors"
                  >
                    <span>View Wing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Interactive "Shop the Space" Vignette (Floors 1, 2, 3) */}
              {vignette && (
                <ShopTheRoomVignette vignette={vignette} products={enrichedProducts} />
              )}

              {/* Asymmetric Lookbook Showcase */}
              {floorProducts.length > 0 && (
                <div className="space-y-6">
                  {leadPiece && (
                    <ProductCard
                      product={leadPiece}
                      index={0}
                      featuredEditorial={true}
                    />
                  )}

                  {secondaryPieces.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {secondaryPieces.map((prod, idx) => (
                        <ProductCard
                          key={prod._id || prod.slug}
                          product={prod}
                          index={idx + 1}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Floor Specs Footer Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hairline text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  {floor.highlights.map((h) => (
                    <span key={h} className="inline-flex items-center gap-1.5 text-charcoal/90 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/products?floor=${floor.key}`}
                  className="font-bold text-bronze hover:underline"
                >
                  Explore all {floorProducts.length} solutions on {floor.label} &rarr;
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      {/* ===================================================================== */}
      {/* B2B / FACTORY WING (WALUJ MIDC, TENDERS & ARCHITECTS)                 */}
      {/* ===================================================================== */}
      <B2BWingSection />

      {/* ===================================================================== */}
      {/* ALL 12 DIVISIONS STRIP                                                */}
      {/* ===================================================================== */}
      <section className="py-14 bg-ivory border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-bronze">
                Complete Manufacturing Taxonomy
              </span>
              <h3 className="font-heading text-2xl font-bold text-charcoal mt-0.5">
                All 12 Saptashrungi Furniture Divisions
              </h3>
            </div>
            <Link to="/products" className="text-xs font-bold text-bronze hover:underline">
              Full Catalogue &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INITIAL_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="p-3 rounded-2xl bg-stone border border-hairline hover:border-bronze transition-all text-center group"
              >
                <img
                  src={cat.image?.url}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-16 object-contain mb-2 group-hover:scale-105 transition-transform"
                />
                <span className="text-xs font-bold text-charcoal group-hover:text-bronze line-clamp-1 block">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* WALUJ MIDC MANUFACTURING HERITAGE                                     */}
      {/* ===================================================================== */}
      <section className="section-padding bg-stone border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Plot No. L-18/2 • Waluj MIDC, Aurangabad"
            title="Factory-Direct Manufacturing Standards"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MANUFACTURING_PILLARS.map((item) => (
              <div
                key={item.step}
                className="bg-ivory p-6 rounded-2xl border border-hairline shadow-2xs"
              >
                <span className="font-heading text-2xl font-extrabold text-bronze">
                  {item.step}
                </span>
                <h3 className="font-heading text-lg font-bold text-charcoal mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-steel leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/manufacturing" variant="primary" size="md" icon={Factory}>
              Explore Factory Process
            </Button>
            <Button to="/contact" variant="secondary" size="md" icon={Compass}>
              Akurdi Pune &amp; Waluj Plant Maps
            </Button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* COMPLETED PROJECTS                                                    */}
      {/* ===================================================================== */}
      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-bronze">
                Verified Installations Across Maharashtra
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mt-1">
                Completed Corporate &amp; Campus Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-sm font-bold text-charcoal hover:text-bronze inline-flex items-center gap-1"
            >
              View All Projects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.slice(0, 3).map((proj, idx) => (
              <ProjectCard key={proj._id || proj.slug} project={proj} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FINAL CONCIERGE CTA                                                   */}
      {/* ===================================================================== */}
      <section className="bg-stone border-t border-hairline py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-bronze">
            Direct Consultation with Mr. Manoj Chavan &amp; Engineering Desk
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2 mb-4">
            Visit Our Akurdi Showroom or Waluj MIDC Plant
          </h2>
          <p className="text-sm sm:text-base text-steel max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether outfitting 200 corporate workstations, an engineering campus, or a bespoke modular home in Pune and Aurangabad, get factory-direct pricing and exact dimensional execution.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/request-quote" variant="primary" size="lg" iconRight={ArrowRight}>
              Request Bulk / Project Quote
            </Button>
            <Button
              type="button"
              onClick={() => openTourModal('g')}
              variant="brass"
              size="lg"
              icon={Video}
            >
              Book Showroom Visit / Video Tour
            </Button>
            <a
              href={getWhatsAppLink('Hello Saptashrungi Industries, I would like to discuss our project requirements.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold shadow-sm hover:bg-[#20bd5a] transition-colors"
            >
              <PhoneCall className="w-4 h-4" /> WhatsApp +91 9673827073
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
