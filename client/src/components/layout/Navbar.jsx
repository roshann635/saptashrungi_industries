import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, ShoppingBag, MessageSquare, Phone,
  Search, Shield, Video, Bookmark, ArrowRight, Layers, Sliders
} from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useSite } from '../../context/SiteContext';
import { useMoodboard } from '../../context/MoodboardContext';
import { MALL_FLOORS } from '../../data/mallCatalog';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../../utils/seedData';
import { enrichProduct, formatINR } from '../../utils/productHelpers';
import Button from '../common/Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [floorsMenuOpen, setFloorsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { itemCount } = useEnquiry();
  const { totalUnits, setDrawerOpen, openTourModal, openSpaceModal } = useMoodboard();
  const { settings, getWhatsAppLink } = useSite();
  const location = useLocation();
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);

  const enrichedCatalog = useMemo(() => INITIAL_PRODUCTS.map(enrichProduct), []);

  const predictiveResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enrichedCatalog.slice(0, 5);
    return enrichedCatalog
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.mallCategory?.toLowerCase().includes(q) ||
          p.categoryName?.toLowerCase().includes(q) ||
          p.floorLabel?.toLowerCase().includes(q) ||
          p.materials?.some((m) => m.toLowerCase().includes(q)) ||
          p.shortDescription?.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, enrichedCatalog]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setFloorsMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setFloorsMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleFloorNavigate = (floor) => {
    setFloorsMenuOpen(false);
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(floor.sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'smooth' });
        return;
      }
    }
    navigate(`/products?floor=${floor.key}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    } else {
      navigate('/products');
    }
  };

  const navLinks = [
    { name: 'Showroom Floors', path: '/', hasMegaMenu: true },
    { name: 'Catalogue', path: '/products' },
    { name: 'Projects', path: '/projects' },
    { name: 'Manufacturing', path: '/manufacturing' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      {/* Top Industrial & Showroom Micro-Bar */}
      <div className="bg-charcoal text-ivory/85 text-[11px] sm:text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-bronze-light font-medium">
              <Shield className="w-3.5 h-3.5" /> Factory-Direct Manufacturer &bull; Waluj MIDC, Aurangabad &bull; Akurdi, Pune
            </span>
            <span className="md:hidden text-ivory/80 truncate">
              Waluj MIDC Plant &bull; Akurdi Pune Showroom
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => openSpaceModal('office')}
              className="hidden sm:inline-flex items-center gap-1 text-ivory/85 hover:text-bronze-light font-semibold transition-colors cursor-pointer"
            >
              <Sliders className="w-3 h-3 text-bronze-light" />
              <span>Plan Your Space</span>
            </button>
            <button
              type="button"
              onClick={() => openTourModal('g')}
              className="inline-flex items-center gap-1.5 text-bronze-light hover:text-ivory font-semibold transition-colors cursor-pointer"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Book Visit / Video Tour</span>
            </button>
            <a
              href={`tel:${settings.phone}`}
              className="hidden lg:inline-flex items-center gap-1 hover:text-ivory transition-colors"
            >
              <Phone className="w-3 h-3 text-bronze-light" />
              <span>{settings.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Mall Navbar */}
      <header
        className={`sticky top-0 z-40 h-16 flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-md border-b border-hairline'
            : 'bg-ivory border-b border-hairline'
        }`}
      >
        <div className="relative w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-6 xl:px-8 flex items-center justify-between gap-2 lg:gap-3">
          {/* Brand Logo */}
          <Link to="/" className="flex flex-col group min-w-0 shrink">
            <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
              <span className="font-heading text-[13px] min-[375px]:text-[15px] sm:text-xl lg:text-lg xl:text-2xl font-extrabold tracking-tight text-charcoal group-hover:text-bronze transition-colors truncate">
                SAPTASHRUNGI
              </span>
              <span className="font-heading text-[13px] min-[375px]:text-[15px] sm:text-xl lg:text-lg xl:text-2xl font-semibold text-bronze shrink-0">
                FURNITURE
              </span>
            </div>
            <span className="hidden min-[360px]:block text-[8px] min-[375px]:text-[9px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-steel -mt-0.5 font-semibold truncate">
              M/S Saptashrungi Industries &bull; Virtual Mall
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center lg:space-x-0.5 xl:space-x-1 shrink-0" aria-label="Showroom Floor Navigation">
            {navLinks.map((link) => {
              if (link.hasMegaMenu) {
                return (
                  <div
                    key={link.name}
                    onMouseEnter={() => setFloorsMenuOpen(true)}
                    onMouseLeave={() => setFloorsMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setFloorsMenuOpen((prev) => !prev)}
                      aria-expanded={floorsMenuOpen}
                      className={`inline-flex items-center gap-1 lg:px-2 xl:px-3 py-2 lg:text-xs xl:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        location.pathname === '/'
                          ? 'text-charcoal font-bold'
                          : 'text-charcoal/80 hover:text-charcoal'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5 text-bronze" />
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          floorsMenuOpen ? 'rotate-180 text-bronze' : ''
                        }`}
                      />
                    </button>

                    {/* Mall Directory Mega Menu */}
                    <AnimatePresence>
                      {floorsMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-[min(94vw,840px)] bg-ivory rounded-3xl shadow-2xl border border-hairline p-6 z-50"
                        >
                          <div className="flex items-center justify-between pb-3 mb-4 border-b border-hairline">
                            <span className="text-xs uppercase font-bold tracking-widest text-bronze">
                              Multi-Floor Virtual Furniture Mall Directory
                            </span>
                            <Link
                              to="/products"
                              className="text-xs font-bold text-charcoal hover:text-bronze inline-flex items-center gap-1"
                            >
                              Browse All 12 Divisions <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                            {MALL_FLOORS.map((floor) => (
                              <button
                                key={floor.key}
                                type="button"
                                onClick={() => handleFloorNavigate(floor)}
                                className="flex items-start gap-3 p-3 rounded-2xl bg-stone/75 hover:bg-stone border border-transparent hover:border-bronze/60 transition-all text-left cursor-pointer group"
                              >
                                <span className="w-9 h-9 rounded-xl bg-charcoal text-bronze-light font-heading font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-bronze group-hover:text-ivory transition-colors">
                                  {floor.code}
                                </span>
                                <div className="min-w-0">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-bronze block">
                                    {floor.label}
                                  </span>
                                  <span className="text-sm font-bold text-charcoal block truncate">
                                    {floor.title}
                                  </span>
                                  <span className="text-[11px] text-steel line-clamp-1">
                                    {floor.subtitle}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>

                          <div className="pt-3 border-t border-hairline flex flex-wrap gap-1.5">
                            {INITIAL_CATEGORIES.map((cat) => (
                              <Link
                                key={cat.slug}
                                to={`/products?category=${cat.slug}`}
                                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-stone border border-hairline text-charcoal/85 hover:border-bronze hover:text-charcoal transition-colors"
                              >
                                {cat.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`lg:px-2 xl:px-3 py-2 lg:text-xs xl:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-charcoal font-bold bg-stone'
                      : 'text-charcoal/80 hover:text-charcoal hover:bg-stone/70'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-0.5 min-[375px]:gap-1 sm:gap-2 shrink-0">
            {/* Visual Predictive Search */}
            <div ref={searchContainerRef} className="sm:relative">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search Furniture Catalogue"
                aria-expanded={searchOpen}
                className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-stone border border-hairline text-charcoal hover:border-bronze transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-bronze" />
                <span className="hidden xl:inline text-xs text-steel font-medium">
                  Search auditorium, workstation, storewell...
                </span>
              </button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-3 right-3 sm:left-auto sm:right-0 top-full mt-3 sm:mt-2 sm:w-[440px] bg-ivory rounded-2xl border border-hairline shadow-2xl p-4 z-50"
                  >
                    <form onSubmit={handleSearchSubmit} className="relative">
                      <Search className="w-4 h-4 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        autoFocus
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Try 'auditorium', 'workstation', 'school bench', 'storewell', 'wardrobe'..."
                        aria-label="Visual Predictive Search"
                        className="w-full pl-10 pr-8 py-2.5 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search query"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-steel hover:text-charcoal cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </form>

                    {/* Quick Jump Filter Chips */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['auditorium', 'workstation', 'school bench', 'storewell', 'wardrobe'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-stone border border-hairline text-steel hover:text-charcoal hover:border-bronze cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 space-y-1.5 max-h-72 overflow-y-auto">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-steel px-1">
                        <span>{searchQuery ? 'Matching Factory Catalogue' : 'Quick-Jump Showroom Pieces'}</span>
                        <span>Factory Est.</span>
                      </div>

                      {predictiveResults.length === 0 ? (
                        <p className="text-xs text-steel py-4 text-center">
                          No direct match for &quot;{searchQuery}&quot;. Try &quot;storewell&quot;, &quot;bench&quot;, or &quot;kitchen&quot;.
                        </p>
                      ) : (
                        predictiveResults.map((prod) => (
                          <Link
                            key={prod._id || prod.slug}
                            to={`/products/${prod.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone transition-colors group"
                          >
                            <img
                              src={prod.images?.[0]?.url || `/images/products/${prod.slug}.svg`}
                              alt={prod.name}
                              className="w-11 h-11 rounded-lg object-contain bg-[#EFECE4] p-1 border border-hairline shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-bronze block">
                                {prod.floorLabel}
                              </span>
                              <span className="text-xs font-bold text-charcoal group-hover:text-bronze line-clamp-1 block">
                                {prod.name}
                              </span>
                            </div>
                            <span className="text-xs font-extrabold text-charcoal shrink-0 tabular-nums">
                              {formatINR(prod.price)}
                            </span>
                          </Link>
                        ))
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="mt-3 w-full py-2 rounded-xl bg-charcoal text-ivory text-xs font-bold hover:bg-bronze transition-colors cursor-pointer"
                    >
                      View All Matching Results &rarr;
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Showroom Shortlist / Quote Builder Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open Project Shortlist Drawer (${totalUnits} units)`}
              className="relative p-1.5 sm:p-2 text-charcoal hover:text-bronze rounded-full hover:bg-stone transition-colors cursor-pointer"
              title="Showroom Shortlist / Quote Builder"
            >
              <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalUnits > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-charcoal text-bronze-light font-bold text-[10px] px-1 min-w-[18px] h-[18px] rounded-full flex items-center justify-center border border-bronze tabular-nums">
                  {totalUnits}
                </span>
              )}
            </button>

            {/* Quote Cart Icon */}
            <Link
              to="/request-quote"
              aria-label={`Quote Cart (${itemCount} items)`}
              className="relative p-1.5 sm:p-2 text-charcoal hover:text-bronze rounded-full hover:bg-stone transition-colors"
              title="Quote Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-bronze text-ivory font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs tabular-nums">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Bulk / Project Quote CTA */}
            <div className="hidden md:block lg:hidden xl:block">
              <Button to="/request-quote" variant="primary" size="sm">
                Quote Cart
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-lg text-charcoal hover:bg-stone focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-charcoal z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-ivory z-50 shadow-2xl flex flex-col lg:hidden overflow-y-auto border-l border-hairline"
            >
              <div className="p-5 border-b border-hairline flex items-center justify-between">
                <div>
                  <span className="font-heading text-lg font-bold text-charcoal">SAPTASHRUNGI</span>
                  <p className="text-[10px] text-bronze uppercase font-bold tracking-wider">
                    Virtual Furniture Mall
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-charcoal"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 flex-1 space-y-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-bronze block mb-2">
                    Showroom Floors
                  </span>
                  <div className="space-y-2">
                    {MALL_FLOORS.map((floor) => (
                      <button
                        key={floor.key}
                        type="button"
                        onClick={() => handleFloorNavigate(floor)}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-stone border border-hairline text-left cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-lg bg-charcoal text-bronze-light text-[10px] font-bold flex items-center justify-center shrink-0">
                          {floor.code}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] text-bronze font-bold block">{floor.label}</span>
                          <span className="text-xs font-bold text-charcoal block truncate">{floor.title}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-hairline">
                  <Link to="/products" className="block py-1.5 text-sm font-bold text-charcoal">
                    Full Catalogue
                  </Link>
                  <Link to="/projects" className="block py-1.5 text-sm font-bold text-charcoal">
                    Institutional &amp; Corporate Projects
                  </Link>
                  <Link to="/manufacturing" className="block py-1.5 text-sm font-bold text-charcoal">
                    Waluj MIDC Manufacturing
                  </Link>
                  <Link to="/about" className="block py-1.5 text-sm font-bold text-charcoal">
                    About M/S Saptashrungi Industries
                  </Link>
                  <Link to="/contact" className="block py-1.5 text-sm font-bold text-charcoal">
                    Showroom &amp; Plant Locations
                  </Link>
                </div>
              </div>

              <div className="p-5 border-t border-hairline space-y-2.5 bg-stone">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSpaceModal('office');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-charcoal bg-ivory border border-hairline rounded-xl cursor-pointer"
                >
                  <Sliders className="w-4 h-4 text-bronze" /> Plan Your Space Configurator
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openTourModal('g');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-charcoal bg-ivory border border-bronze rounded-xl cursor-pointer"
                >
                  <Video className="w-4 h-4 text-bronze" /> Book Visit / Video Tour
                </button>
                <Button to="/request-quote" variant="primary" className="w-full">
                  Open Quote Cart ({itemCount})
                </Button>
                <a
                  href={getWhatsAppLink('Hello Saptashrungi Industries, I would like factory-direct quotation details.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-charcoal"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp {settings.phone}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
