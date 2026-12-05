import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  X, Trash2, Bookmark, Sparkles, Share2, ShoppingBag,
  ArrowRight, CheckCircle2, Palette, Plus, Minus
} from 'lucide-react';
import { useMoodboard } from '../../context/MoodboardContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { FINISH_PALETTES } from '../../data/mallCatalog';
import { formatINR } from '../../utils/productHelpers';

const MoodboardDrawer = () => {
  const {
    items,
    itemCount,
    totalUnits,
    totalBudget,
    harmonyReport,
    drawerOpen,
    setDrawerOpen,
    updatePinnedFinish,
    updatePinnedQuantity,
    removePinned,
    clearMoodboard,
  } = useMoodboard();

  const { addMultipleItems } = useEnquiry();

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  const handleShareMoodboard = async () => {
    const lines = [
      'M/S Saptashrungi Industries — Project Shortlist & BOQ Summary',
      '==============================================================',
      ...items.map(
        (it, idx) =>
          `${idx + 1}. ${it.name} | Qty: ${it.quantity || 1} | Finish: ${it.woodName} | Est: ${formatINR((it.price || 0) * (it.quantity || 1))}`
      ),
      `Total Units: ${totalUnits} | Indicative Project Estimate: ${formatINR(totalBudget)}`,
      `Waluj MIDC, Aurangabad & Akurdi, Pune | +91 9673827073`,
    ];
    const summaryText = lines.join('\n');

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Saptashrungi Project Shortlist',
          text: summaryText,
        });
        return;
      }
      await navigator.clipboard.writeText(summaryText);
      toast.success('Project Shortlist summary copied to clipboard!');
    } catch {
      toast.success('Ready to submit via Quotation Cart!');
    }
  };

  const handleSendAllToQuote = () => {
    addMultipleItems(
      items.map((it) => ({
        product: it.product || {
          _id: it.productId,
          slug: it.slug,
          name: it.name,
          images: [{ url: it.image }],
          categoryName: it.categoryName,
          price: it.price,
        },
        options: {
          quantity: it.quantity || 1,
          finish: it.woodName,
          price: it.price,
          customization: it.layoutLabel || `${it.quantity || 1} Units Shortlisted`,
        },
      }))
    );
    setDrawerOpen(false);
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-charcoal z-50"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Showroom Shortlist and Quote Builder"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xl bg-stone z-50 shadow-2xl border-l border-hairline flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-ivory border-b border-hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-charcoal text-bronze-light flex items-center justify-center">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-charcoal">
                    Showroom Shortlist &amp; Quote Builder
                  </h2>
                  <p className="text-xs text-steel tabular-nums">
                    {itemCount} product line{itemCount === 1 ? '' : 's'} &bull; {totalUnits} total unit{totalUnits === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Shortlist Drawer"
                className="p-2 rounded-xl text-charcoal hover:bg-hairline/60 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Finish Harmony Check */}
              <div className="bg-ivory rounded-2xl border border-hairline p-4 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bronze">
                    <Palette className="w-3.5 h-3.5" /> Finish Cohesion &amp; BOQ Check
                  </span>
                  {itemCount > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-charcoal text-ivory px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-bronze-light" />
                      {harmonyReport.status} ({harmonyReport.score}%)
                    </span>
                  )}
                </div>
                <p className="text-xs text-charcoal/85 leading-relaxed">
                  {harmonyReport.message}
                </p>
              </div>

              {itemCount === 0 ? (
                <div className="bg-ivory rounded-2xl border border-hairline p-10 text-center space-y-3">
                  <Sparkles className="w-8 h-8 text-bronze mx-auto" />
                  <h3 className="font-heading text-lg font-bold text-charcoal">
                    Build Your Consolidated Furniture BOQ
                  </h3>
                  <p className="text-xs text-steel max-w-xs mx-auto leading-relaxed">
                    Pin items across Floors G–3 (for example, 25 workstations + 25 chairs + 4 steel storewells), set quantities here, compare finishes side by side, and submit a single quote request.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map((item) => {
                    const swatches =
                      FINISH_PALETTES[item.finishType]?.swatches || FINISH_PALETTES.modular.swatches;

                    return (
                      <div
                        key={item.productId}
                        className="bg-ivory rounded-2xl border border-hairline p-3.5 flex flex-col gap-3 shadow-2xs"
                      >
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#EFECE4]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain p-2"
                          />
                          <button
                            type="button"
                            onClick={() => removePinned(item.productId)}
                            aria-label={`Remove ${item.name}`}
                            className="absolute top-2 right-2 p-1.5 rounded-lg bg-ivory/90 text-steel hover:text-red-600 border border-hairline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex-1 flex flex-col">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-bronze">
                            {item.floorLabel?.split('•')[0] || item.categoryName}
                          </span>
                          <Link
                            to={`/products/${item.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="font-heading text-sm font-bold text-charcoal hover:text-bronze line-clamp-1 mt-0.5"
                          >
                            {item.name}
                          </Link>

                          <div className="mt-1 flex items-center justify-between text-xs tabular-nums">
                            <span className="font-bold text-charcoal">
                              {formatINR((item.price || 0) * (item.quantity || 1))}
                            </span>
                            <span className="text-[10px] text-steel">
                              ({formatINR(item.price)} / ea)
                            </span>
                          </div>

                          {/* Direct Quantity Stepper */}
                          <div className="mt-2.5 flex items-center justify-between gap-2 bg-stone rounded-xl px-2.5 py-1.5 border border-hairline">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-steel">
                              Qty:
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => updatePinnedQuantity(item.productId, (item.quantity || 1) - 1)}
                                aria-label="Decrease quantity"
                                className="p-1 rounded-md hover:bg-hairline text-charcoal cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <input
                                type="number"
                                min="1"
                                max="9999"
                                value={item.quantity || 1}
                                onChange={(e) => updatePinnedQuantity(item.productId, e.target.value)}
                                aria-label={`Quantity for ${item.name}`}
                                className="w-12 text-center text-xs font-bold bg-ivory border border-hairline rounded-md py-0.5 tabular-nums"
                              />
                              <button
                                type="button"
                                onClick={() => updatePinnedQuantity(item.productId, (item.quantity || 1) + 1)}
                                aria-label="Increase quantity"
                                className="p-1 rounded-md hover:bg-hairline text-charcoal cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Finish Swatch Switcher */}
                          <div className="mt-2.5 pt-2 border-t border-hairline">
                            <span className="text-[10px] text-steel block mb-1.5">
                              Finish: <strong className="text-charcoal">{item.woodName}</strong>
                            </span>
                            <div className="flex items-center gap-1.5">
                              {swatches.map((s) => (
                                <button
                                  key={s.id}
                                  type="button"
                                  onClick={() => updatePinnedFinish(item.productId, s)}
                                  title={s.name}
                                  aria-label={`Switch ${item.name} finish to ${s.name}`}
                                  className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                                    item.woodId === s.id
                                      ? 'ring-2 ring-offset-1 ring-charcoal scale-110'
                                      : 'ring-1 ring-hairline hover:scale-110'
                                  }`}
                                  style={{ backgroundColor: s.hex }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {itemCount > 0 && (
              <div className="p-5 bg-ivory border-t border-hairline space-y-3">
                <div className="flex items-baseline justify-between tabular-nums">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-steel block">
                      Consolidated Estimate ({totalUnits} Units)
                    </span>
                    <span className="text-[11px] text-steel">
                      {totalUnits >= 10 ? 'Bulk Institutional Pricing Eligible' : 'Factory-Direct Estimate'}
                    </span>
                  </div>
                  <span className="font-heading text-2xl font-bold text-charcoal">
                    {formatINR(totalBudget)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSendAllToQuote}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-charcoal text-ivory py-3 px-4 rounded-xl text-xs sm:text-sm font-bold hover:bg-bronze transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Move All to Quote Request ({totalUnits} Units)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleShareMoodboard}
                    aria-label="Share or copy shortlist summary"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-hairline bg-stone text-charcoal text-xs font-bold hover:border-charcoal transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>

                  <button
                    type="button"
                    onClick={clearMoodboard}
                    className="text-xs text-steel hover:text-red-600 px-2 py-2 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MoodboardDrawer;
