import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  X, Building2, GraduationCap, Home, ShoppingBag,
  MessageSquare, CheckCircle2, Layers
} from 'lucide-react';
import { useMoodboard } from '../../context/MoodboardContext';
import { useEnquiry } from '../../context/EnquiryContext';
import { useSite } from '../../context/SiteContext';
import { FINISH_PALETTES } from '../../data/mallCatalog';
import { INITIAL_PRODUCTS } from '../../utils/seedData';
import { enrichProduct, formatINR } from '../../utils/productHelpers';

const SpaceConfiguratorModal = () => {
  const { spaceModalOpen, setSpaceModalOpen, spaceDefaultMode } = useMoodboard();
  const { addItem } = useEnquiry();
  const { getWhatsAppLink } = useSite();

  const [mode, setMode] = useState(spaceDefaultMode || 'office');

  // Office Mode State
  const [officeLayout, setOfficeLayout] = useState('Cluster 6-Seater');
  const [partitionHeight, setPartitionHeight] = useState('1200 mm (Acoustic Pinboard)');
  const [officeFinish, setOfficeFinish] = useState(FINISH_PALETTES.modular.swatches[0].name);
  const [officeSeats, setOfficeSeats] = useState(24);
  const [includeStorewells, setIncludeStorewells] = useState(true);

  // School / Auditorium Mode State
  const [campusType, setCampusType] = useState('Scholastic Steel-Pipe & FRP Dual Bench');
  const [campusRows, setCampusRows] = useState(8);
  const [seatsPerRow, setSeatsPerRow] = useState(12);
  const [campusFinish, setCampusFinish] = useState(FINISH_PALETTES.steel.swatches[2].name);

  // Modular Home Mode State
  const [homeScope, setHomeScope] = useState('Modular Kitchen (L-Shape)');
  const [wardrobeDoors, setWardrobeDoors] = useState('3-Door Sliding (Lockable Bay)');
  const [homeFinish, setHomeFinish] = useState(FINISH_PALETTES.modular.swatches[2].name);
  const [includeBedroomBed, setIncludeBedroomBed] = useState(true);

  useEffect(() => {
    setMode(spaceDefaultMode || 'office');
  }, [spaceDefaultMode]);

  useEffect(() => {
    if (!spaceModalOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSpaceModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [spaceModalOpen, setSpaceModalOpen]);

  const summary = useMemo(() => {
    const catalog = INITIAL_PRODUCTS.map(enrichProduct);

    if (mode === 'office') {
      const workstationUnit = 11700; // per seat benchmark from 4-seat cluster ₹46,800
      const chairUnit = 14900;
      const storewellCount = includeStorewells ? Math.max(2, Math.ceil(officeSeats / 6)) : 0;
      const storewellTotal = storewellCount * 19400;
      const estTotal = officeSeats * (workstationUnit + chairUnit) + storewellTotal;
      return {
        title: `Corporate Office Package — ${officeSeats} Workstations + Seating`,
        specs: [
          `Layout: ${officeLayout}`,
          `Partition Height: ${partitionHeight}`,
          `Laminate Finish: ${officeFinish}`,
          `Workstations & ErgoPro Chairs: ${officeSeats} Seats`,
          ...(includeStorewells ? [`Atlas 20G Steel Storewells: ${storewellCount} Units`] : []),
        ],
        estimatedTotal: estTotal,
        primaryProduct: catalog.find((p) => p.slug === 'linear-4-person-cluster-office-workstation'),
        qty: Math.max(1, Math.ceil(officeSeats / 4)),
        finish: officeFinish,
        customization: `${officeLayout} | ${partitionHeight} | ${officeSeats} Seats${includeStorewells ? ` + ${storewellCount} Steel Storewells` : ''}`,
      };
    }

    if (mode === 'campus') {
      const totalCapacity = campusRows * seatsPerRow;
      const isAuditorium = campusType.includes('Auditorium');
      const unitPrice = isAuditorium ? 11400 : campusType.includes('Tablet') ? 5450 : 4475; // per student seat
      const estTotal = totalCapacity * unitPrice;
      return {
        title: `Institutional Campus Schedule — ${totalCapacity} Student / Hall Seats`,
        specs: [
          `Furniture Spec: ${campusType}`,
          `Hall Grid: ${campusRows} Rows × ${seatsPerRow} Seats/Row`,
          `Total Capacity: ${totalCapacity} Positions`,
          `Frame / FRP Finish: ${campusFinish}`,
        ],
        estimatedTotal: estTotal,
        primaryProduct: catalog.find((p) =>
          isAuditorium
            ? p.slug === 'civic-tiered-auditorium-seat-with-auto-tip-up'
            : campusType.includes('Tablet')
            ? p.slug === 'scholar-ergonomic-tablet-chair'
            : p.slug === 'scholastic-dual-student-desk-and-bench'
        ),
        qty: isAuditorium || campusType.includes('Tablet') ? totalCapacity : Math.ceil(totalCapacity / 2),
        finish: campusFinish,
        customization: `${campusType} | ${campusRows} Rows × ${seatsPerRow} Seats (${totalCapacity} Total Capacity)`,
      };
    }

    const kitchenBase = homeScope.includes('U-Shape')
      ? 179000
      : homeScope.includes('Parallel')
      ? 130000
      : 145000;
    const wardrobeBase = wardrobeDoors.includes('4-Door')
      ? 102500
      : wardrobeDoors.includes('2-Door')
      ? 60500
      : 78500;
    const bedBase = includeBedroomBed ? 58900 : 0;
    const estTotal = kitchenBase + wardrobeBase + bedBase;

    return {
      title: `Modular Home Package — ${homeScope} + ${wardrobeDoors}`,
      specs: [
        `Kitchen Layout: ${homeScope} (BWP 710 Ply + Rollout Hardware)`,
        `Wardrobe System: ${wardrobeDoors}`,
        `Laminate / Melamine Shutter Finish: ${homeFinish}`,
        ...(includeBedroomBed ? ['Bedroom: Ellora UV-Coated Hydraulic Storage Bed'] : []),
      ],
      estimatedTotal: estTotal,
      primaryProduct: catalog.find((p) => p.slug === 'regalia-acrylic-high-gloss-modular-kitchen'),
      qty: 1,
      finish: homeFinish,
      customization: `${homeScope} + ${wardrobeDoors}${includeBedroomBed ? ' + UV Hydraulic Bed' : ''}`,
    };
  }, [
    mode,
    officeLayout,
    partitionHeight,
    officeFinish,
    officeSeats,
    includeStorewells,
    campusType,
    campusRows,
    seatsPerRow,
    campusFinish,
    homeScope,
    wardrobeDoors,
    homeFinish,
    includeBedroomBed,
  ]);

  const handleAddSpecToQuote = () => {
    if (summary.primaryProduct) {
      addItem(summary.primaryProduct, {
        quantity: summary.qty,
        finish: summary.finish,
        customization: summary.customization,
        price: Math.round(summary.estimatedTotal / Math.max(1, summary.qty)),
        notes: summary.specs.join(' | '),
      });
    }
    setSpaceModalOpen(false);
    toast.success('Configured Space Specification added to Quote Cart!');
  };

  const whatsappBody = `Hello Saptashrungi Industries, I configured a space plan on your Virtual Mall:\n${summary.title}\n${summary.specs.map((s) => `- ${s}`).join('\n')}\nIndicative Estimate: ${formatINR(summary.estimatedTotal)}`;

  return (
    <AnimatePresence>
      {spaceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpaceModalOpen(false)}
            className="fixed inset-0 bg-charcoal"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Space and Bulk Configurator"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-3xl bg-ivory rounded-3xl border border-hairline shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-charcoal text-ivory px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-bronze/25 border border-bronze text-bronze-light flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-bronze-light block">
                    Phase 4 &bull; Plan Your Space
                  </span>
                  <h2 className="font-heading text-xl font-bold text-ivory">
                    Interactive Space &amp; Bulk Configurator
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSpaceModalOpen(false)}
                aria-label="Close Space Configurator"
                className="p-2 rounded-xl text-ivory/75 hover:text-ivory hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="px-6 py-3 bg-stone border-b border-hairline flex flex-wrap gap-2">
              {[
                { id: 'office', label: 'Office Mode', icon: Building2 },
                { id: 'campus', label: 'School / Auditorium Mode', icon: GraduationCap },
                { id: 'home', label: 'Modular Home Mode', icon: Home },
              ].map((t) => {
                const IconComp = t.icon;
                const active = mode === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMode(t.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-charcoal text-ivory shadow-xs'
                        : 'bg-ivory text-charcoal border border-hairline hover:border-bronze'
                    }`}
                  >
                    <IconComp className={`w-3.5 h-3.5 ${active ? 'text-bronze-light' : 'text-bronze'}`} />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Controls (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                {mode === 'office' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Workstation Cluster Layout
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {['Linear 4-Seater', 'Cluster 6-Seater', 'L-Shape Manager Desk'].map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => setOfficeLayout(l)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-left cursor-pointer ${
                              officeLayout === l
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="cfg-partition" className="block text-xs font-bold text-charcoal mb-1">
                          Acoustic Partition Height
                        </label>
                        <select
                          id="cfg-partition"
                          value={partitionHeight}
                          onChange={(e) => setPartitionHeight(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-stone rounded-xl border border-hairline"
                        >
                          <option>1050 mm (Open Collaboration)</option>
                          <option>1200 mm (Acoustic Pinboard)</option>
                          <option>1350 mm (Semi-Private Focus)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="cfg-seats" className="block text-xs font-bold text-charcoal mb-1">
                          Total Seat Count ({officeSeats} Seats)
                        </label>
                        <input
                          id="cfg-seats"
                          type="range"
                          min="4"
                          max="120"
                          step="4"
                          value={officeSeats}
                          onChange={(e) => setOfficeSeats(Number(e.target.value))}
                          className="w-full accent-bronze mt-2 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Worktop Laminate Finish
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {FINISH_PALETTES.modular.swatches.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setOfficeFinish(s.name)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              officeFinish === s.name
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: s.hex }} />
                            {s.shortName}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 p-3 rounded-xl bg-stone border border-hairline text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeStorewells}
                        onChange={(e) => setIncludeStorewells(e.target.checked)}
                        className="accent-bronze w-4 h-4"
                      />
                      Include Atlas 20-Gauge Steel Office Storewells (1 per 6 seats)
                    </label>
                  </>
                )}

                {mode === 'campus' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Bench / Auditorium Seating Type
                      </label>
                      <div className="space-y-2">
                        {[
                          'Scholastic Steel-Pipe & FRP Dual Bench',
                          'Scholar Ergonomic Tablet Chair',
                          'Civic Tiered Auditorium Tip-Up Seat',
                        ].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setCampusType(type)}
                            className={`w-full p-2.5 rounded-xl border text-xs font-semibold text-left cursor-pointer ${
                              campusType === type
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="cfg-rows" className="block text-xs font-bold text-charcoal mb-1">
                          Row Count: {campusRows} Rows
                        </label>
                        <input
                          id="cfg-rows"
                          type="range"
                          min="2"
                          max="30"
                          value={campusRows}
                          onChange={(e) => setCampusRows(Number(e.target.value))}
                          className="w-full accent-bronze cursor-pointer"
                        />
                      </div>
                      <div>
                        <label htmlFor="cfg-per-row" className="block text-xs font-bold text-charcoal mb-1">
                          Seats / Row: {seatsPerRow}
                        </label>
                        <input
                          id="cfg-per-row"
                          type="range"
                          min="4"
                          max="28"
                          value={seatsPerRow}
                          onChange={(e) => setSeatsPerRow(Number(e.target.value))}
                          className="w-full accent-bronze cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Powder-Coated Frame &amp; FRP Finish
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {FINISH_PALETTES.steel.swatches.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setCampusFinish(s.name)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              campusFinish === s.name
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: s.hex }} />
                            {s.shortName}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {mode === 'home' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Modular Kitchen Shape
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Modular Kitchen (L-Shape)', 'Modular Kitchen (U-Shape)', 'Modular Kitchen (Parallel)'].map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setHomeScope(k)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-center cursor-pointer ${
                              homeScope === k
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            {k.replace('Modular Kitchen ', '')}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Wardrobe Door &amp; Shutter System
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['2-Door Hinged (Lockable)', '3-Door Sliding (Lockable Bay)', '4-Door Walk-In Span'].map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setWardrobeDoors(w)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-center cursor-pointer ${
                              wardrobeDoors === w
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1.5">
                        Laminate / Melamine Shutter Finish
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {FINISH_PALETTES.modular.swatches.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setHomeFinish(s.name)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              homeFinish === s.name
                                ? 'bg-charcoal text-ivory border-charcoal'
                                : 'bg-stone text-charcoal border-hairline'
                            }`}
                          >
                            <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: s.hex }} />
                            {s.shortName}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 p-3 rounded-xl bg-stone border border-hairline text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeBedroomBed}
                        onChange={(e) => setIncludeBedroomBed(e.target.checked)}
                        className="accent-bronze w-4 h-4"
                      />
                      Pair with Ellora UV-Coated Hydraulic Storage Bed
                    </label>
                  </>
                )}
              </div>

              {/* Right Structured Specification Summary (5 cols) */}
              <div className="lg:col-span-5 bg-stone rounded-2xl border border-hairline p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-bronze">
                    Structured Factory Spec
                  </span>
                  <h3 className="font-heading text-lg font-bold text-charcoal leading-snug">
                    {summary.title}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-charcoal/85">
                    {summary.specs.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-hairline space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-steel">Indicative Plant Estimate:</span>
                    <strong className="font-heading text-2xl font-bold text-charcoal tabular-nums">
                      {formatINR(summary.estimatedTotal)}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSpecToQuote}
                    className="w-full py-3 bg-charcoal text-ivory rounded-xl text-xs font-bold hover:bg-bronze transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add Plan to Quote Cart
                  </button>

                  <a
                    href={getWhatsAppLink(whatsappBody)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-[#25D366] text-white rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> Send Spec on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SpaceConfiguratorModal;
