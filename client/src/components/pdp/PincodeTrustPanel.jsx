import { useState } from 'react';
import {
  MapPin, Truck, ShieldCheck, Factory, Ruler, CheckCircle2
} from 'lucide-react';
import { lookupPincodeDelivery } from '../../data/mallCatalog';

const TRUST_BADGES = [
  { icon: Factory, title: 'Direct from Waluj MIDC Factory', sub: 'Zero middleman markups' },
  { icon: Ruler, title: 'Custom Sizes & Layouts', sub: 'Built to CAD & site dimensions' },
  { icon: ShieldCheck, title: 'Strict Quality Inspection', sub: 'Multi-point structural audit' },
  { icon: Truck, title: 'On-Time Bulk Delivery', sub: 'Pune, Aurangabad & Maharashtra' },
];

const PincodeTrustPanel = ({ warrantyYears = 5 }) => {
  const [pincode, setPincode] = useState('411035');
  const [deliveryInfo, setDeliveryInfo] = useState(() => lookupPincodeDelivery('411035'));
  const [pincodeError, setPincodeError] = useState('');

  const handleCheck = (e) => {
    e.preventDefault();
    const clean = pincode.replace(/\D/g, '');
    if (clean.length !== 6) {
      setPincodeError('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    setPincodeError('');
    setDeliveryInfo(lookupPincodeDelivery(clean));
  };

  return (
    <div className="space-y-4">
      {/* Factory-Direct Trust Strip (4 Pillars) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {TRUST_BADGES.map((badge) => {
          const IconC = badge.icon;
          return (
            <div
              key={badge.title}
              className="bg-ivory border border-hairline rounded-2xl p-3 flex items-start gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-stone border border-hairline text-bronze flex items-center justify-center shrink-0">
                <IconC className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-charcoal block leading-snug">
                  {badge.title}
                </span>
                <span className="text-[10px] text-steel block">{badge.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pincode Dispatch Checker */}
      <div className="bg-ivory rounded-2xl border border-hairline p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-charcoal flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-bronze" /> Maharashtra &amp; Pan-India Dispatch Check
          </span>
          <span className="text-[10px] text-steel">{warrantyYears} Yr Warranty</span>
        </div>

        <form onSubmit={handleCheck} className="flex gap-2">
          <input
            type="text"
            maxLength={6}
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 411035 or 431136"
            aria-label="Enter 6-digit delivery pincode"
            className="min-w-0 flex-1 px-3 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze font-semibold tracking-wider tabular-nums"
          />
          <button
            type="submit"
            className="px-3 sm:px-4 py-2 bg-charcoal text-ivory rounded-xl text-xs font-bold hover:bg-bronze transition-colors cursor-pointer shrink-0"
          >
            Check
          </button>
        </form>

        {pincodeError && <p className="text-[11px] text-red-600 font-medium">{pincodeError}</p>}

        {deliveryInfo && !pincodeError && (
          <div className="bg-stone rounded-xl border border-hairline p-3 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-charcoal">{deliveryInfo.region}</strong>
              <span className="inline-flex items-center gap-1 text-forest font-bold text-[11px]">
                <Truck className="w-3.5 h-3.5" /> {deliveryInfo.deliveryDays}
              </span>
            </div>
            <p className="text-[11px] text-steel flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0" />
              {deliveryInfo.installation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PincodeTrustPanel;
