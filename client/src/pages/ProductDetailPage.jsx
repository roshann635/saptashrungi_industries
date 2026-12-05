import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ShoppingBag, MessageSquare, Check, Bookmark, Video,
  Sparkles, Clock, Plus, Minus, Sliders
} from 'lucide-react';

import { productAPI } from '../services/api';
import { INITIAL_PRODUCTS } from '../utils/seedData';
import {
  enrichProduct,
  formatINR,
  getConfiguratorSchema,
} from '../utils/productHelpers';
import { useEnquiry } from '../context/EnquiryContext';
import { useSite } from '../context/SiteContext';
import { useMoodboard } from '../context/MoodboardContext';

import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import ProductCard from '../components/common/ProductCard';
import Loader from '../components/common/Loader';

import ProductGalleryStage from '../components/pdp/ProductGalleryStage';
import RoomFitGuide from '../components/pdp/RoomFitGuide';
import CustomConfigurator from '../components/pdp/CustomConfigurator';
import PincodeTrustPanel from '../components/pdp/PincodeTrustPanel';

const ProductDetailContent = ({ slug }) => {
  const localMatch = useMemo(
    () => INITIAL_PRODUCTS.find((p) => p.slug === slug) || null,
    [slug]
  );

  const { addItem } = useEnquiry();
  const { getWhatsAppLink } = useSite();
  const { isPinned, togglePin, openTourModal, openSpaceModal } = useMoodboard();

  const [rawProduct, setRawProduct] = useState(localMatch);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loading, setLoading] = useState(!localMatch);
  const [added, setAdded] = useState(false);

  const [finishChoice, setFinishChoice] = useState(null);
  const [layoutChoice, setLayoutChoice] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getBySlug(slug);
        if (active && data?.data) {
          setRawProduct(data.data);
        }
      } catch {
        // Keep localMatch fallback
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProduct();
    return () => {
      active = false;
    };
  }, [slug]);

  const product = useMemo(() => enrichProduct(rawProduct), [rawProduct]);
  const schema = useMemo(() => getConfiguratorSchema(product), [product]);

  const selectedFinish = finishChoice || product?.finishSwatches?.[0] || null;
  const selectedLayout = layoutChoice || schema?.layouts?.[1] || schema?.layouts?.[0] || null;

  const isBulkOrder = quantity >= 10;

  const handleToggleOrderType = (targetType) => {
    if (targetType === 'bulk') {
      if (quantity < 10) setQuantity(15);
    } else {
      setQuantity(1);
    }
  };

  const handleToggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  if (loading && !product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-stone">
        <Loader size="lg" text="Entering Showroom Piece Inspection..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h2 className="font-heading text-2xl font-bold text-charcoal mb-4">
          Showroom Piece Not Found
        </h2>
        <p className="text-steel text-sm mb-6">
          The requested furniture design could not be located in our current floor directory.
        </p>
        <Button to="/products" variant="primary">
          Return to Catalogue
        </Button>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [{ url: `/images/products/${product.slug}.svg` }];

  const categoryName =
    product.mallCategory || product.category?.name || product.categoryName || 'Furniture';

  const basePrice = Number(product.price) || 0;
  const layoutDelta = selectedLayout?.priceDelta || 0;
  const addonsDelta = selectedAddons.reduce((sum, a) => sum + (a.priceDelta || 0), 0);
  const unitPrice = Math.max(1500, basePrice + layoutDelta + addonsDelta);
  const totalEstimate = unitPrice * quantity;

  const estimatedBuildDays =
    (selectedLayout?.buildDays || product.leadTimeDays || 12) +
    selectedAddons.reduce((sum, a) => sum + (a.buildDays || 0), 0);

  const activeFinishLabel = selectedFinish?.name || product.finishes?.[0] || 'Factory Standard';
  const customizationSummary = [
    selectedLayout?.label,
    ...selectedAddons.map((a) => a.label),
  ]
    .filter(Boolean)
    .join(' + ');

  const handleAddToQuoteCart = () => {
    addItem(product, {
      quantity,
      finish: activeFinishLabel,
      dimensions:
        selectedLayout?.dimLabel ||
        `${product.dimensions?.length} × ${product.dimensions?.width} × ${product.dimensions?.height} ${product.dimensions?.unit || 'mm'}`,
      customization: `${isBulkOrder ? 'Bulk / Institutional Order' : 'Single Unit'} — ${customizationSummary}`,
      price: unitPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const handleToggleShortlist = () => {
    togglePin(product, {
      finishSwatch: selectedFinish,
      quantity,
      price: unitPrice,
      layoutLabel: selectedLayout?.label || '',
    });
  };

  const pinned = isPinned(product._id || product.slug);

  const whatsappMessage = `Hello Saptashrungi Industries, I configured ${quantity} unit(s) of "${product.name}" (${activeFinishLabel}${customizationSummary ? `, ${customizationSummary}` : ''}) [${isBulkOrder ? 'Bulk / Institutional Order' : 'Single Unit'}]. Please share factory quotation details.`;

  const relatedProducts = INITIAL_PRODUCTS.filter((p) => p.slug !== product.slug)
    .slice(0, 3)
    .map(enrichProduct);

  return (
    <>
      <Helmet>
        <title>{`${product.name} | Saptashrungi Virtual Furniture Mall`}</title>
        <meta
          name="description"
          content={
            product.shortDescription ||
            `Configure ${product.name} direct from M/S Saptashrungi Industries Waluj MIDC plant & Akurdi Pune showroom.`
          }
        />
      </Helmet>

      <div className="bg-stone min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-14">
          <Breadcrumbs
            items={[
              { label: 'Showroom Catalogue', to: '/products' },
              {
                label: product.floorLabel?.split('•')[0]?.trim() || categoryName,
                to: `/products?floor=${product.floor}`,
              },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 mt-6 items-start">
            {/* LEFT COLUMN: Gallery Stage + Dimensions/Ergonomics Guide + Tech Specs */}
            <div className="lg:col-span-7 space-y-6">
              <ProductGalleryStage
                product={product}
                images={images}
                activeImageIndex={activeImageIndex}
                setActiveImageIndex={setActiveImageIndex}
                selectedWood={selectedFinish}
                selectedUpholstery={null}
                activeFinishLabel={activeFinishLabel}
              />

              <RoomFitGuide
                dimensions={product.dimensions}
                materials={product.materials}
                specifications={product.specifications}
              />

              <div className="bg-ivory rounded-2xl p-6 border border-hairline shadow-2xs space-y-5">
                <div>
                  <h2 className="font-heading text-xl font-bold text-charcoal mb-2">
                    Engineering &amp; Technical Specifications
                  </h2>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {product.description || product.shortDescription}
                  </p>
                </div>

                {product.specifications?.length > 0 && (
                  <div className="pt-4 border-t border-hairline divide-y divide-hairline">
                    {product.specifications.map((spec, idx) => (
                      <div key={idx} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-xs sm:text-sm">
                        <span className="font-bold text-charcoal">{spec.label}</span>
                        <span className="sm:col-span-2 text-steel">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Enquiry & Conversion Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="bg-ivory rounded-3xl border border-hairline p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-bronze">
                    <Sparkles className="w-3.5 h-3.5" /> {product.floorLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleShortlist}
                    aria-pressed={pinned}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                      pinned
                        ? 'bg-bronze text-ivory border-bronze'
                        : 'bg-stone text-charcoal border-hairline hover:border-charcoal'
                    }`}
                  >
                    {pinned ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                    {pinned ? 'Shortlisted' : 'Shortlist'}
                  </button>
                </div>

                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal leading-tight">
                  {product.name}
                </h1>

                {/* Price & Build Time */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-hairline tabular-nums">
                  <div>
                    <span className="font-heading text-3xl font-extrabold text-charcoal">
                      {formatINR(totalEstimate)}
                    </span>
                    <span className="block text-xs text-steel mt-0.5">
                      {quantity > 1
                        ? `${quantity} units × ${formatINR(unitPrice)} indicative factory rate`
                        : 'Indicative Factory-Direct Unit Estimate'}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-forest bg-forest/10 px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3" /> ~{estimatedBuildDays} days build
                    </span>
                    <span className="block text-[10px] text-steel mt-1">
                      Finish: <strong className="text-charcoal">{activeFinishLabel}</strong>
                    </span>
                  </div>
                </div>

                {/* Automatic Single Unit vs. Bulk / Institutional Order Toggle + Qty Selector */}
                <div className="bg-stone rounded-2xl border border-hairline p-3.5 space-y-3">
                  <div className="flex items-center gap-1 bg-ivory p-1 rounded-xl border border-hairline text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => handleToggleOrderType('single')}
                      className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        !isBulkOrder ? 'bg-charcoal text-ivory' : 'text-steel hover:text-charcoal'
                      }`}
                    >
                      Single Unit (1–9)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleOrderType('bulk')}
                      className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        isBulkOrder ? 'bg-bronze text-ivory' : 'text-steel hover:text-charcoal'
                      }`}
                    >
                      Bulk / Institutional (10+)
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-charcoal">Order Quantity:</span>
                    <div className="flex items-center border border-hairline rounded-xl bg-ivory overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="px-3 py-1.5 text-charcoal hover:bg-stone cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min="1"
                        max="5000"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                        aria-label="Order quantity"
                        className="w-14 text-center text-xs font-bold text-charcoal bg-ivory py-1.5 tabular-nums focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="px-3 py-1.5 text-charcoal hover:bg-stone cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Primary CTAs */}
                <div className="space-y-2.5">
                  <Button
                    onClick={handleAddToQuoteCart}
                    variant={added ? 'brass' : 'primary'}
                    size="lg"
                    className="w-full"
                    icon={added ? Check : ShoppingBag}
                  >
                    {added
                      ? 'Added to Quote Cart!'
                      : `Add to Quote Cart (${quantity} ${quantity === 1 ? 'Unit' : 'Units'})`}
                  </Button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getWhatsAppLink(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-xl font-bold text-xs hover:bg-[#20bd5a] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => openSpaceModal(product.floor === '3' ? 'home' : product.floor === '2' ? 'campus' : 'office')}
                      className="flex items-center justify-center gap-2 bg-stone border border-hairline hover:border-bronze text-charcoal py-3 px-4 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Sliders className="w-4 h-4 text-bronze" />
                      <span>Plan Full Space</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openTourModal(product.floor)}
                    className="w-full flex items-center justify-center gap-2 text-xs font-bold text-bronze hover:underline py-1 cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" /> Book Akurdi Pune Showroom / Live Video Inspection
                  </button>
                </div>
              </div>

              <CustomConfigurator
                product={product}
                selectedFinish={selectedFinish}
                onSelectFinish={setFinishChoice}
                selectedLayout={selectedLayout}
                onSelectLayout={setLayoutChoice}
                selectedAddons={selectedAddons}
                onToggleAddon={handleToggleAddon}
                configuredPrice={unitPrice}
                estimatedBuildDays={estimatedBuildDays}
              />

              <PincodeTrustPanel warrantyYears={product.warrantyYears} />
            </div>
          </div>

          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-bronze">
                  Companion Showroom Pieces
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mt-0.5">
                  Complete Your Floor Schedule
                </h2>
              </div>
              <Link to="/products" className="text-sm font-bold text-bronze hover:underline">
                View Full Catalogue &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p, idx) => (
                <ProductCard key={p._id || p.slug} product={p} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slim Mobile Sticky Conversion Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-ivory/95 backdrop-blur-md border-t border-hairline px-3.5 py-2.5 z-40 shadow-2xl flex items-center justify-between gap-2.5">
        <div className="flex-1 min-w-0">
          <span className="block text-xs font-bold text-charcoal truncate">{product.name}</span>
          <span className="block text-[11px] font-extrabold text-bronze tabular-nums">
            {formatINR(totalEstimate)} &bull;{' '}
            <span className="font-medium text-steel">{quantity} Unit{quantity > 1 ? 's' : ''}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={handleAddToQuoteCart}
          className="px-4 py-2.5 bg-charcoal text-ivory rounded-xl text-xs font-bold hover:bg-bronze transition-colors flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{added ? 'Added!' : 'Add to Quote'}</span>
        </button>
        <a
          href={getWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          className="p-2.5 bg-[#25D366] text-white rounded-xl shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
        </a>
      </div>
    </>
  );
};

const ProductDetailPage = () => {
  const { slug } = useParams();
  return <ProductDetailContent key={slug} slug={slug} />;
};

export default ProductDetailPage;
