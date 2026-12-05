import { Check, Sliders } from 'lucide-react';
import { getConfiguratorSchema, formatINR } from '../../utils/productHelpers';

const CustomConfigurator = ({
  product,
  selectedFinish,
  onSelectFinish,
  selectedLayout,
  onSelectLayout,
  selectedAddons,
  onToggleAddon,
  configuredPrice,
  estimatedBuildDays,
}) => {
  const schema = getConfiguratorSchema(product);

  return (
    <div className="bg-ivory rounded-2xl border border-hairline p-5 space-y-5 shadow-2xs">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-bronze" />
          <h3 className="font-heading text-base font-bold text-charcoal">
            {schema?.title || 'Material & Configuration Options'}
          </h3>
        </div>
        <span className="text-[11px] font-bold bg-stone border border-hairline px-2.5 py-0.5 rounded-full text-charcoal tabular-nums">
          Build Time: ~{estimatedBuildDays} days
        </span>
      </div>

      {/* 1. Layout / Scale Selector */}
      {schema?.layouts && (
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-steel block mb-2">
            1. Layout &amp; Scale
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {schema.layouts.map((layout) => {
              const active = selectedLayout?.id === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => onSelectLayout(layout)}
                  aria-pressed={active}
                  className={`text-left p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-charcoal text-ivory border-charcoal shadow-xs'
                      : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold">{layout.label}</span>
                    {layout.priceDelta !== 0 && (
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          active ? 'text-bronze-light' : 'text-bronze'
                        }`}
                      >
                        {layout.priceDelta > 0
                          ? `+${formatINR(layout.priceDelta)}`
                          : `-${formatINR(Math.abs(layout.priceDelta))}`}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] block mt-0.5 ${
                      active ? 'text-ivory/75' : 'text-steel'
                    }`}
                  >
                    {layout.dimLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Category-Authentic Finish Swatches */}
      {product.finishSwatches?.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-steel">
              2. {product.finishGroupLabel}
            </span>
            <span className="text-xs font-bold text-charcoal">{selectedFinish?.name}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {product.finishSwatches.map((swatch) => {
              const active = selectedFinish?.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => onSelectFinish(swatch)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-charcoal bg-stone ring-1 ring-charcoal'
                      : 'border-hairline bg-stone/50 hover:border-bronze'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-[11px] font-bold text-charcoal leading-tight">
                    {swatch.shortName || swatch.name}
                  </span>
                </button>
              );
            })}
          </div>
          {selectedFinish?.note && (
            <p className="text-[11px] text-steel mt-1.5">{selectedFinish.note}</p>
          )}
        </div>
      )}

      {/* 3. Manufacturing Add-Ons */}
      {schema?.addons?.length > 0 && (
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-steel block mb-2">
            3. Hardware &amp; Spec Upgrades
          </span>
          <div className="space-y-2">
            {schema.addons.map((addon) => {
              const active = selectedAddons.some((a) => a.id === addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => onToggleAddon(addon)}
                  aria-pressed={active}
                  className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-bronze/12 border-bronze text-charcoal'
                      : 'bg-stone/70 border-hairline text-charcoal/85 hover:border-bronze'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-left">
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                        active ? 'bg-bronze border-bronze text-ivory' : 'border-muted-light bg-ivory'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                    </span>
                    <span className="font-semibold">{addon.label}</span>
                  </div>
                  <span className="font-bold text-bronze shrink-0 tabular-nums">
                    +{formatINR(addon.priceDelta)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs tabular-nums">
        <span className="text-steel">Indicative Unit Spec Value:</span>
        <strong className="text-base font-extrabold text-charcoal">
          {formatINR(configuredPrice)}
        </strong>
      </div>
    </div>
  );
};

export default CustomConfigurator;
