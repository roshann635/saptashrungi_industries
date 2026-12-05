import { useState } from 'react';
import { Ruler, DoorOpen, User, ShieldCheck } from 'lucide-react';
import { formatDimensionUnit, parseMmValue } from '../../utils/productHelpers';

const RoomFitGuide = ({ dimensions, materials = [], specifications = [] }) => {
  const [unit, setUnit] = useState('mm'); // 'mm' (mm / cm) | 'ft' (ft / in)

  if (!dimensions) return null;

  const srcUnit = dimensions.unit || 'mm';
  const lengthMm = parseMmValue(dimensions.length, srcUnit) || 1800;
  const widthMm = parseMmValue(dimensions.width, srcUnit) || 900;
  const heightMm = parseMmValue(dimensions.height, srcUnit) || 750;

  const minProfileMm = Math.min(widthMm, heightMm);
  const needsModularKnockdown = lengthMm >= 2100 && minProfileMm >= 850;
  const minDoorWidthInches = Math.max(26, Math.round(minProfileMm / 25.4 + 3));

  const humanHeightPct = Math.round((1730 / 2600) * 100);
  const furnitureHeightPct = Math.min(92, Math.max(22, Math.round((heightMm / 2600) * 100)));
  const furnitureWidthPct = Math.min(72, Math.max(26, Math.round((lengthMm / 3600) * 72)));

  const topSpec = specifications[0];

  return (
    <div className="bg-ivory rounded-2xl border border-hairline p-5 space-y-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Ruler className="w-4 h-4 text-bronze" />
          <h3 className="font-heading text-base font-bold text-charcoal">
            Dimensions, Ergonomics &amp; Fit Guide
          </h3>
        </div>

        {/* Toggle between mm/cm and ft/in */}
        <div
          className="inline-flex bg-stone border border-hairline rounded-xl p-0.5"
          role="group"
          aria-label="Dimension unit toggle"
        >
          <button
            type="button"
            onClick={() => setUnit('mm')}
            aria-pressed={unit === 'mm'}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
              unit === 'mm' ? 'bg-charcoal text-ivory' : 'text-steel hover:text-charcoal'
            }`}
          >
            mm / cm
          </button>
          <button
            type="button"
            onClick={() => setUnit('ft')}
            aria-pressed={unit === 'ft'}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
              unit === 'ft' ? 'bg-charcoal text-ivory' : 'text-steel hover:text-charcoal'
            }`}
          >
            ft / in
          </button>
        </div>
      </div>

      {/* L × W × H */}
      <div className="grid grid-cols-3 gap-2.5 text-center tabular-nums">
        <div className="bg-stone rounded-xl p-2.5 border border-hairline">
          <span className="text-[10px] uppercase tracking-wider text-steel block">Length (L)</span>
          <strong className="text-xs sm:text-sm font-extrabold text-charcoal">
            {formatDimensionUnit(dimensions.length, srcUnit, unit)}
          </strong>
        </div>
        <div className="bg-stone rounded-xl p-2.5 border border-hairline">
          <span className="text-[10px] uppercase tracking-wider text-steel block">Width / Depth (W)</span>
          <strong className="text-xs sm:text-sm font-extrabold text-charcoal">
            {formatDimensionUnit(dimensions.width, srcUnit, unit)}
          </strong>
        </div>
        <div className="bg-stone rounded-xl p-2.5 border border-hairline">
          <span className="text-[10px] uppercase tracking-wider text-steel block">Height (H)</span>
          <strong className="text-xs sm:text-sm font-extrabold text-charcoal">
            {formatDimensionUnit(dimensions.height, srcUnit, unit)}
          </strong>
        </div>
      </div>

      {/* Material Grade & Durability Highlights */}
      {(materials.length > 0 || topSpec) && (
        <div className="bg-stone rounded-xl border border-hairline p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-charcoal">
            <ShieldCheck className="w-3.5 h-3.5 text-bronze shrink-0" />
            <span>Material Grade &amp; Durability Highlights</span>
          </div>
          {topSpec && (
            <p className="text-xs text-charcoal/85">
              <strong>{topSpec.label}:</strong> {topSpec.value}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {materials.map((m) => (
              <span
                key={m}
                className="px-2.5 py-0.5 text-[11px] font-semibold bg-ivory border border-hairline rounded-full text-charcoal"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Human-Scale Silhouette Indicator */}
      <div className="bg-stone rounded-xl border border-hairline p-4">
        <div className="flex items-center justify-between text-[10px] font-semibold text-steel mb-2">
          <span className="inline-flex items-center gap-1">
            <User className="w-3 h-3 text-bronze" /> Human Scale Reference: 5&apos; 8&quot; (173 cm)
          </span>
          <span>Proportional Envelope</span>
        </div>

        <div className="h-36 flex items-end justify-center gap-6 border-b-2 border-charcoal/30 pb-1 px-2 relative">
          <div className="flex flex-col items-center justify-end h-full">
            <div
              style={{ height: `${humanHeightPct}%` }}
              className="flex flex-col items-center justify-end"
              aria-hidden="true"
            >
              <svg viewBox="0 0 36 100" className="h-full w-auto text-charcoal/65 fill-current">
                <circle cx="18" cy="10" r="7" />
                <path d="M11 21 C11 18 25 18 25 21 L28 52 L23 52 L22 33 L21 96 L16 96 L15 58 L14 96 L9 96 L8 33 L7 52 L3 52 Z" />
              </svg>
            </div>
            <span className="text-[9px] text-steel mt-1 font-medium">5&apos;8&quot;</span>
          </div>

          <div
            style={{ width: `${furnitureWidthPct}%` }}
            className="flex flex-col items-center justify-end h-full"
          >
            <div
              style={{ height: `${furnitureHeightPct}%` }}
              className="w-full rounded-t-lg bg-bronze/18 border-2 border-bronze flex flex-col items-center justify-center p-1 text-center"
            >
              <span className="text-[10px] font-bold text-charcoal leading-tight tabular-nums">
                {formatDimensionUnit(dimensions.length, srcUnit, unit)} × {formatDimensionUnit(dimensions.height, srcUnit, unit)}
              </span>
            </div>
            <span className="text-[9px] text-bronze font-bold mt-1">Furniture Scale</span>
          </div>
        </div>
      </div>

      {/* Doorway & Lift Clearance */}
      <div className="flex items-start gap-2.5 bg-bronze/10 border border-bronze/30 rounded-xl p-3 text-xs text-charcoal/90">
        <DoorOpen className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">Doorway &amp; Lift Clearance:</strong>{' '}
          {needsModularKnockdown ? (
            <span>
              Shipped in <strong>knock-down modular sections</strong> for effortless entry through standard 30&quot; doorways and service lifts prior to on-site installation.
            </span>
          ) : (
            <span>
              Requires at least <strong>{minDoorWidthInches}&quot; ({Math.round(minDoorWidthInches * 2.54)} cm)</strong> clear doorway width.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomFitGuide;
