import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Sun, Moon, RotateCw, Box, Smartphone, ShieldCheck, ZoomIn, X
} from 'lucide-react';

const ProductGalleryStage = ({
  product,
  images = [],
  activeImageIndex,
  setActiveImageIndex,
  selectedWood,
  selectedUpholstery,
  activeFinishLabel,
}) => {
  const [lightingMode, setLightingMode] = useState('daylight'); // 'daylight' | 'evening'
  const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | 'spin360' | 'ar'
  const [spinAngle, setSpinAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [arNoticeOpen, setArNoticeOpen] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);

  const activeImage =
    images[activeImageIndex] ||
    images[0] || { url: `/images/products/${product.slug}.svg` };

  const categoryName =
    product.mallCategory || product.category?.name || product.categoryName || 'Furniture';

  // Lazily register @google/model-viewer only when product has a real .glb URL
  useEffect(() => {
    if (product.modelUrl && typeof window !== 'undefined' && !customElements.get('model-viewer')) {
      import('@google/model-viewer').catch(() => {});
    }
  }, [product.modelUrl]);

  useEffect(() => {
    if (!arNoticeOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setArNoticeOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [arNoticeOpen]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX || e.touches?.[0]?.clientX || 0;
    dragStartAngle.current = spinAngle;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX || e.touches?.[0]?.clientX || 0;
    const delta = currentX - dragStartX.current;
    setSpinAngle((dragStartAngle.current + delta * 0.9) % 360);
  };

  const handlePointerUp = () => setIsDragging(false);

  const combinedSwatchFilter = [selectedWood?.cssFilter, selectedUpholstery?.cssFilter]
    .filter(Boolean)
    .join(' ');

  const lightingFilter =
    lightingMode === 'evening'
      ? 'sepia(0.18) brightness(0.92) contrast(1.06)'
      : 'brightness(1.02) contrast(1.0)';

  const fullFilter = [combinedSwatchFilter, lightingFilter].filter(Boolean).join(' ');

  // 360° perspective depth simulation when no .glb file is attached
  const rad = (spinAngle * Math.PI) / 180;
  const yawDeg = Math.sin(rad) * 18;
  const scaleX = Math.cos(rad) < 0 ? -1 : 1;

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Lighting Toggle + 360/AR Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-ivory border border-taupe rounded-2xl p-2 shadow-2xs">
        {/* View Mode Switcher */}
        <div className="flex items-center gap-1" role="tablist" aria-label="Product Stage View Modes">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'gallery'}
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              viewMode === 'gallery'
                ? 'bg-espresso text-ivory'
                : 'text-espresso/75 hover:bg-stone'
            }`}
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="sm:hidden">Studio</span>
            <span className="hidden sm:inline">Studio View</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'spin360'}
            onClick={() => setViewMode('spin360')}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              viewMode === 'spin360'
                ? 'bg-espresso text-ivory'
                : 'text-espresso/75 hover:bg-stone'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="sm:hidden">360°</span>
            <span className="hidden sm:inline">360° Spin</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (product.modelUrl) {
                setViewMode('ar');
              } else {
                setArNoticeOpen(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              viewMode === 'ar'
                ? 'bg-brass text-ivory'
                : 'bg-brass/15 text-espresso hover:bg-brass hover:text-ivory'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="sm:hidden">AR View</span>
            <span className="hidden sm:inline">View in Room (AR)</span>
          </button>
        </div>

        {/* Daylight vs Warm Evening Lighting Toggle */}
        <div
          className="inline-flex items-center bg-stone border border-taupe rounded-xl p-0.5"
          role="group"
          aria-label="Room lighting preview mode"
        >
          <button
            type="button"
            onClick={() => setLightingMode('daylight')}
            aria-pressed={lightingMode === 'daylight'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
              lightingMode === 'daylight'
                ? 'bg-ivory text-espresso shadow-2xs'
                : 'text-muted hover:text-espresso'
            }`}
          >
            <Sun className="w-3 h-3 text-amber-500" /> Daylight
          </button>
          <button
            type="button"
            onClick={() => setLightingMode('evening')}
            aria-pressed={lightingMode === 'evening'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
              lightingMode === 'evening'
                ? 'bg-espresso text-brass-light shadow-2xs'
                : 'text-muted hover:text-espresso'
            }`}
          >
            <Moon className="w-3 h-3 text-brass-light" /> Warm Evening
          </button>
        </div>
      </div>

      {/* Main Stage Container (Aspect-Ratio Locked) */}
      <div
        className={`relative aspect-[4/3] rounded-3xl overflow-hidden border border-taupe shadow-sm transition-colors duration-500 ${
          lightingMode === 'evening' ? 'bg-[#2A221B]' : 'bg-[#F2EDE4]'
        }`}
      >
        {viewMode === 'ar' && product.modelUrl ? (
          <div className="w-full h-full relative">
            <model-viewer
              src={product.modelUrl}
              ios-src={product.usdzUrl || undefined}
              alt={`${product.name} 3D model`}
              ar
              ar-modes="webxr scene-viewer quick-look"
              camera-controls
              auto-rotate
              shadow-intensity="1"
              style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
            />
          </div>
        ) : viewMode === 'spin360' ? (
          <div
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            onMouseLeave={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
            className="w-full h-full flex flex-col items-center justify-center select-none cursor-grab active:cursor-grabbing relative"
          >
            {product.modelUrl ? (
              <model-viewer
                src={product.modelUrl}
                alt={`${product.name} 360 degree view`}
                camera-controls
                auto-rotate
                style={{ width: '100%', height: '100%' }}
              />
            ) : (
              <>
                {/* Turntable Floor Ring */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 w-3/4 h-12 rounded-full border-2 border-dashed border-brass/40"
                />
                <img
                  src={activeImage.url}
                  alt={`${product.name} 360 inspection`}
                  draggable={false}
                  style={{
                    filter: fullFilter,
                    transform: `perspective(1000px) rotateY(${yawDeg}deg) scaleX(${scaleX})`,
                  }}
                  className="w-4/5 h-4/5 object-contain transition-transform duration-75"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 max-w-[92%] flex items-center gap-2 sm:gap-3 bg-espresso/90 text-ivory px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold shadow-lg whitespace-nowrap">
                  <RotateCw className="w-3.5 h-3.5 text-brass-light" />
                  <span>Drag or slide to orbit ({Math.round(((spinAngle % 360) + 360) % 360)}°)</span>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={Math.round(((spinAngle % 360) + 360) % 360)}
                    onChange={(e) => setSpinAngle(Number(e.target.value))}
                    aria-label="Rotate 360 angle"
                    className="w-20 accent-brass cursor-pointer"
                  />
                </div>
              </>
            )}
          </div>
        ) : (
          /* Standard Studio Gallery View */
          <>
            {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}
            <motion.img
              key={activeImage.url}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={activeImage.url}
              alt={`${product.name} — ${activeFinishLabel}`}
              onLoad={() => setImgLoaded(true)}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `/images/products/${product.slug}.svg`;
                setImgLoaded(true);
              }}
              style={{ filter: fullFilter }}
              className="w-full h-full object-contain p-5 transition-all duration-500"
            />
          </>
        )}

        {/* Warm Evening Glow Overlay */}
        {lightingMode === 'evening' && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(255, 198, 120, 0.22), rgba(30, 25, 22, 0.28))',
              mixBlendMode: 'multiply',
            }}
          />
        )}

        {/* Finish Tint Overlay */}
        {(selectedUpholstery?.tintRgba || selectedWood?.tintRgba) && viewMode !== 'ar' && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none mix-blend-multiply transition-colors duration-300"
            style={{
              backgroundColor: selectedUpholstery?.tintRgba || selectedWood?.tintRgba,
              opacity: 0.26,
            }}
          />
        )}

        {/* Category & Lighting Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="bg-espresso/90 text-ivory text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-xs">
            {categoryName}
          </span>
          <span className="bg-ivory/90 text-espresso text-[11px] font-bold px-3 py-1 rounded-full border border-taupe shadow-2xs">
            {lightingMode === 'evening' ? '2700K Warm Evening' : '5500K Natural Daylight'}
          </span>
        </div>

        {/* Active Finish Indicator */}
        {activeFinishLabel && (
          <div className="absolute bottom-4 left-4 pointer-events-none hidden sm:block">
            <span className="inline-flex items-center gap-1.5 bg-ivory/92 backdrop-blur-xs border border-taupe px-3 py-1 rounded-full text-xs font-semibold text-espresso shadow-xs">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: selectedWood?.hex || '#B8935A' }}
              />
              Live Finish: {activeFinishLabel}
            </span>
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setViewMode('gallery');
                setActiveImageIndex(idx);
              }}
              aria-label={`View gallery image ${idx + 1}`}
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                activeImageIndex === idx
                  ? 'border-brass shadow-md scale-105'
                  : 'border-taupe opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt=""
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `/images/products/${product.slug}.svg`;
                }}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Authentic Factory Assurance Banner */}
      <div className="bg-ivory rounded-2xl p-4 border border-taupe flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-brass shrink-0 mt-0.5" />
        <div className="text-xs text-espresso/85 leading-relaxed">
          <strong>Authentic Waluj MIDC Craftsmanship:</strong> Every finish swatch and custom millimeter dimension is fabricated in-house at Plot No. L-18/2, Aurangabad, under multi-stage quality audits.
        </div>
      </div>

      {/* Graceful AR Fallback Modal when .glb/.usdz is not yet supplied */}
      {arNoticeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="AR Preview Information"
            className="bg-ivory rounded-3xl border border-taupe max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-brass/15 text-brass flex items-center justify-center">
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-espresso">
                    AR Room Placement Ready
                  </h3>
                  <p className="text-[11px] text-muted">WebXR / Scene Viewer / Quick Look</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setArNoticeOpen(false)}
                aria-label="Close AR notice"
                className="p-1.5 text-muted hover:text-espresso cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-stone rounded-2xl p-4 border border-taupe space-y-2 text-xs text-espresso/85 leading-relaxed">
              <p>
                <strong>3D Asset Hook Ready:</strong> The WebAR viewer (`@google/model-viewer`) activates automatically as soon as <code className="bg-taupe/50 px-1 rounded">/models/{product.slug}.glb</code> is supplied.
              </p>
              <p className="text-muted">
                Until the 3D scan for <strong>{product.name}</strong> is uploaded, you can inspect proportions using our <strong>360° Orbital Spin</strong> view and the <strong>Check Room Fit</strong> human-scale guide below.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setArNoticeOpen(false);
                  setViewMode('spin360');
                }}
                className="flex-1 py-2.5 bg-espresso text-ivory rounded-xl text-xs font-bold hover:bg-brass transition-colors cursor-pointer"
              >
                Launch 360° Spin Preview
              </button>
              <button
                type="button"
                onClick={() => setArNoticeOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-taupe text-xs font-bold text-espresso hover:bg-stone cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGalleryStage;
