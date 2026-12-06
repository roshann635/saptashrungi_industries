import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Bookmark, Check, X, Sparkles, Ruler, Layers } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useMoodboard } from '../../context/MoodboardContext';
import { enrichProduct, formatINR } from '../../utils/productHelpers';

const ShopTheRoomVignette = ({ vignette, products = [] }) => {
  const [activeHotspotId, setActiveHotspotId] = useState(
    () => vignette?.hotspots?.[0]?.id || null
  );
  const [orderMode, setOrderMode] = useState('unit'); // 'unit' | 'bulk'
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(vignette?.image);

  const { addItem } = useEnquiry();
  const { isPinned, togglePin } = useMoodboard();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveHotspotId(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!vignette) return null;

  const resolveProduct = (slug) => {
    const found = products.find((p) => p.slug === slug);
    return found ? enrichProduct(found) : null;
  };

  const activeHotspot = vignette.hotspots.find((h) => h.id === activeHotspotId) || null;
  const activeProduct = activeHotspot ? resolveProduct(activeHotspot.productSlug) : null;

  const handleQuickAdd = (prod, spot) => {
    const qty = orderMode === 'bulk' ? 10 : 1;
    addItem(prod, {
      quantity: qty,
      finish: spot.finishLabel,
      dimensions: spot.dimensionsLabel,
      customization: orderMode === 'bulk' ? 'Bulk / Institutional Inquiry (10+ Units)' : 'Single Unit Spec',
      price: prod.price,
    });
  };

  return (
    <div className="space-y-4">
      {/* Interactive Full-Width Room Stage */}
      <div className="relative rounded-3xl border border-hairline bg-[#EAE5DB] shadow-md aspect-[16/10] sm:aspect-[16/9]">
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}

          <img
            src={imgSrc}
            alt={`${vignette.title} — ${vignette.floorLabel}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              if (vignette.fallbackImage && imgSrc !== vignette.fallbackImage) {
                setImgSrc(vignette.fallbackImage);
              } else {
                setImgLoaded(true);
              }
            }}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {/* Top Vignette Tag */}
        <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-wrap items-center gap-2 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-charcoal/88 backdrop-blur-md text-ivory text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-bronze/50 shadow-sm">
            <Sparkles className="w-3 h-3 text-bronze-light" />
            Shop the Space &bull; {vignette.title}
          </span>
          {vignette.roomSizeNote && (
            <span className="hidden sm:inline-flex items-center gap-1 bg-ivory/92 backdrop-blur-md text-charcoal text-[11px] font-semibold px-3 py-1 rounded-full border border-hairline shadow-2xs">
              {vignette.roomSizeNote}
            </span>
          )}
        </div>

        {/* Pulsing Hotspot Pins */}
        {vignette.hotspots.map((spot, idx) => {
          const prod = resolveProduct(spot.productSlug);
          if (!prod) return null;
          const isActive = activeHotspotId === spot.id;
          const horizontalClass =
            spot.x > 62
              ? 'right-0 mr-2'
              : spot.x < 38
              ? 'left-0 ml-2'
              : 'left-1/2 -translate-x-1/2';
          const alignTop = spot.y > 52;

          return (
            <div
              key={spot.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => {
                if (window.innerWidth >= 1024) setActiveHotspotId(spot.id);
              }}
            >
              <button
                type="button"
                onClick={() => setActiveHotspotId(isActive ? null : spot.id)}
                aria-label={`Inspect ${prod.name} (${spot.materialNote})`}
                aria-expanded={isActive}
                className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory group"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-bronze/65 animate-hotspot-ripple"
                />
                <span
                  className={`relative w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shadow-lg transition-transform ${
                    isActive
                      ? 'bg-charcoal text-bronze-light border-bronze scale-115'
                      : 'bg-ivory/95 text-charcoal border-bronze group-hover:scale-110'
                  }`}
                >
                  {idx + 1}
                </span>
              </button>

              {/* Laptop & Desktop Floating Mini-Card */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className={`hidden lg:block absolute z-30 w-80 bg-ivory/98 backdrop-blur-md rounded-2xl border border-hairline shadow-2xl p-4 text-left ${horizontalClass} ${
                      alignTop ? 'bottom-11' : 'top-11'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={prod.images?.[0]?.url || `/images/products/${prod.slug}.svg`}
                          alt={prod.name}
                          className="w-12 h-12 rounded-xl object-contain bg-[#EFECE4] p-1 border border-hairline shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-heading text-sm font-bold text-charcoal leading-snug line-clamp-2">
                            {prod.name}
                          </h4>
                          <span className="text-xs font-extrabold text-bronze mt-0.5 block tabular-nums">
                            {formatINR(prod.price)} <span className="font-normal text-steel">/ unit est.</span>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveHotspotId(null)}
                        aria-label="Close hotspot details"
                        className="p-1 text-steel hover:text-charcoal rounded-lg cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 pt-2.5 border-t border-hairline space-y-1 text-[11px] text-steel">
                      <p className="font-semibold text-charcoal/90 flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-bronze shrink-0" /> {spot.materialNote}
                      </p>
                      <p>{spot.finishLabel}</p>
                      <p className="inline-flex items-center gap-1 tabular-nums">
                        <Ruler className="w-3 h-3 text-bronze shrink-0" /> {spot.dimensionsLabel}
                      </p>
                    </div>

                    {/* Unit vs Bulk Inquiry Toggle */}
                    <div className="mt-3 flex items-center gap-1 bg-stone p-1 rounded-xl border border-hairline text-[10px] font-bold">
                      <button
                        type="button"
                        onClick={() => setOrderMode('unit')}
                        className={`flex-1 py-1 rounded-lg transition-colors cursor-pointer ${
                          orderMode === 'unit' ? 'bg-charcoal text-ivory' : 'text-steel hover:text-charcoal'
                        }`}
                      >
                        Single Unit (1)
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderMode('bulk')}
                        className={`flex-1 py-1 rounded-lg transition-colors cursor-pointer ${
                          orderMode === 'bulk' ? 'bg-bronze text-ivory' : 'text-steel hover:text-charcoal'
                        }`}
                      >
                        Bulk Inquiry (10+)
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(prod, spot)}
                        className="flex-1 inline-flex items-center justify-center gap-1 bg-charcoal text-ivory py-2 px-2.5 rounded-xl text-[11px] font-bold hover:bg-bronze transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        {orderMode === 'bulk' ? 'Add 10+ to Quote' : 'Add to Quote'}
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePin(prod, { price: prod.price, quantity: orderMode === 'bulk' ? 10 : 1 })}
                        aria-label={`Pin ${prod.name} to shortlist`}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                          isPinned(prod._id || prod.slug)
                            ? 'bg-bronze text-ivory border-bronze'
                            : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                        }`}
                      >
                        {isPinned(prod._id || prod.slug) ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl border border-hairline text-[11px] font-bold text-charcoal hover:border-charcoal transition-colors"
                      >
                        <Eye className="w-3 h-3" /> Inspect Details
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Selector Strip & Mobile Hotspot Card */}
      <div className="bg-ivory rounded-2xl border border-hairline p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-steel">
            Interactive Hotspots ({vignette.hotspots.length} Pieces)
          </span>
          <span className="text-[11px] text-bronze font-semibold">
            Hover or tap any numbered pin to inspect specs
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {vignette.hotspots.map((spot, idx) => {
            const prod = resolveProduct(spot.productSlug);
            if (!prod) return null;
            const isSelected = activeHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspotId(spot.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    isSelected ? 'bg-bronze text-ivory' : 'bg-hairline text-charcoal'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="truncate max-w-[180px] sm:max-w-none">{prod.name}</span>
              </button>
            );
          })}
        </div>

        {activeHotspot && activeProduct && (
          <div className="lg:hidden mt-3 pt-3 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={activeProduct.images?.[0]?.url || `/images/products/${activeProduct.slug}.svg`}
                alt={activeProduct.name}
                className="w-14 h-14 rounded-xl object-contain bg-[#EFECE4] p-1 border border-hairline shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-heading text-sm font-bold text-charcoal truncate">
                  {activeProduct.name}
                </h4>
                <p className="text-[11px] text-steel">{activeHotspot.materialNote}</p>
                <p className="text-xs font-bold text-bronze mt-0.5 tabular-nums">
                  {formatINR(activeProduct.price)} &bull; {activeHotspot.dimensionsLabel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleQuickAdd(activeProduct, activeHotspot)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-charcoal text-ivory py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Add to Quote
              </button>
              <Link
                to={`/products/${activeProduct.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-hairline text-xs font-bold text-charcoal"
              >
                <Eye className="w-3.5 h-3.5" /> Inspect Details
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopTheRoomVignette;
