import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Bookmark, Check, Ruler } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import { useMoodboard } from '../../context/MoodboardContext';
import { enrichProduct, formatINR } from '../../utils/productHelpers';

const ProductCard = ({ product: rawProduct, index = 0, featuredEditorial = false }) => {
  const product = useMemo(() => enrichProduct(rawProduct), [rawProduct]);
  const { addItem } = useEnquiry();
  const { isPinned, togglePin } = useMoodboard();

  const [selectedSwatch, setSelectedSwatch] = useState(() => product.finishSwatches?.[0] || null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const imageUrl = product.images?.[0]?.url || `/images/products/${product.slug}.svg`;
  const categoryName = product.mallCategory || product.category?.name || product.categoryName || 'Furniture';
  const pinned = isPinned(product._id || product.slug);

  const activeFinishLabel = selectedSwatch?.name || product.finishes?.[0] || 'Factory Standard';
  const dimText = product.dimensions
    ? `${product.dimensions.length} × ${product.dimensions.width} × ${product.dimensions.height} ${product.dimensions.unit || 'mm'}`
    : '';

  const handleQuoteAdd = () => {
    addItem(product, {
      finish: activeFinishLabel,
      price: product.price,
    });
  };

  const handlePin = () => {
    togglePin(product, {
      finishSwatch: selectedSwatch,
      price: product.price,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      className={`group bg-ivory rounded-2xl overflow-hidden border border-hairline shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex ${
        featuredEditorial ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Image Stage */}
      <div
        className={`relative overflow-hidden bg-[#EFECE4] ${
          featuredEditorial ? 'md:w-1/2 aspect-[4/3] md:aspect-auto' : 'aspect-[4/3]'
        }`}
      >
        <Link
          to={`/products/${product.slug}`}
          className="relative block w-full h-full focus-visible:outline-2 focus-visible:outline-bronze"
          aria-label={`Inspect ${product.name}`}
        >
          {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}

          <img
            src={imageUrl}
            alt={`${product.name} in ${activeFinishLabel}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `/images/products/${product.slug}.svg`;
              setImgLoaded(true);
            }}
            style={{ filter: selectedSwatch?.cssFilter || 'none' }}
            className={`w-full h-full object-contain p-3 transition-all duration-500 group-hover:scale-105 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {selectedSwatch?.tintRgba && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none mix-blend-multiply transition-colors duration-300"
              style={{
                backgroundColor: selectedSwatch.tintRgba,
                opacity: 0.34,
              }}
            />
          )}
        </Link>

        <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
          <span className="bg-charcoal/90 text-ivory text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs">
            {categoryName}
          </span>
        </div>

        <button
          type="button"
          onClick={handlePin}
          aria-label={pinned ? `Remove ${product.name} from shortlist` : `Pin ${product.name} to shortlist`}
          aria-pressed={pinned}
          className={`absolute top-3 right-3 p-2 rounded-full border transition-all cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-bronze ${
            pinned
              ? 'bg-bronze text-ivory border-bronze'
              : 'bg-ivory/92 text-charcoal border-hairline hover:bg-charcoal hover:text-ivory'
          }`}
          title={pinned ? 'In Project Shortlist' : 'Add to Project Shortlist'}
        >
          {pinned ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
        </button>

        {activeFinishLabel && (
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1.5 bg-ivory/94 backdrop-blur-xs border border-hairline px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-charcoal shadow-xs truncate max-w-full">
              <span
                className="w-2 h-2 rounded-full shrink-0 border border-black/15"
                style={{ backgroundColor: selectedSwatch?.hex || '#B88644' }}
              />
              {activeFinishLabel}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-col flex-1 p-5 ${featuredEditorial ? 'md:p-7 justify-center' : ''}`}>
        <Link to={`/products/${product.slug}`} className="block">
          <h3
            className={`font-heading font-bold text-charcoal group-hover:text-bronze transition-colors ${
              featuredEditorial ? 'text-xl sm:text-2xl' : 'text-lg line-clamp-1'
            }`}
          >
            {product.name}
          </h3>
        </Link>

        {/* Indicative Factory Pricing + Dimensions */}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 tabular-nums">
          <span className="text-sm font-extrabold text-charcoal">
            {formatINR(product.price)}
          </span>
          <span className="text-[11px] font-semibold text-bronze">
            Factory-Direct &bull; Bulk Pricing
          </span>
        </div>

        {dimText && (
          <p className="text-[11px] text-steel mt-1 inline-flex items-center gap-1 tabular-nums">
            <Ruler className="w-3 h-3 text-bronze shrink-0" /> {dimText}
          </p>
        )}

        <p className={`text-xs text-steel mt-2 leading-relaxed ${featuredEditorial ? 'line-clamp-3' : 'line-clamp-2'}`}>
          {product.shortDescription || product.description}
        </p>

        {/* Category-Authentic Finish Swatches */}
        <div className="mt-3.5 pt-3 border-t border-hairline space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="uppercase tracking-wider font-bold text-steel">
              {product.finishGroupLabel}:
            </span>
            <span className="font-bold text-charcoal truncate max-w-[130px]">
              {selectedSwatch?.shortName || activeFinishLabel}
            </span>
          </div>
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`${product.finishGroupLabel} for ${product.name}`}
          >
            {product.finishSwatches?.map((swatch) => {
              const active = selectedSwatch?.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setSelectedSwatch(swatch)}
                  aria-label={`Select ${swatch.name}`}
                  aria-pressed={active}
                  title={swatch.name}
                  className={`w-4.5 h-4.5 rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${
                    active
                      ? 'ring-2 ring-offset-1 ring-charcoal scale-110'
                      : 'ring-1 ring-hairline hover:scale-110'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-3.5 mt-auto flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="text-xs font-bold text-charcoal hover:text-bronze transition-colors inline-flex items-center gap-1.5 py-1.5"
          >
            <Eye className="w-3.5 h-3.5" /> Inspect Details
          </Link>

          <button
            type="button"
            onClick={handleQuoteAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-charcoal text-ivory rounded-xl text-xs font-bold hover:bg-bronze transition-colors cursor-pointer shadow-2xs"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Add to Quote
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
