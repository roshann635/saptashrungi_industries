import { ASSET_HOOKS, FINISH_PALETTES } from '../data/mallCatalog.js';

const CATEGORY_TO_FLOOR = {
  'auditorium-furniture': 'g',
  'executive-chairs': 'g',
  'cafeteria-library-chairs': 'g',
  'other-seating-solutions': 'g',
  'modular-workstations': '1',
  'office-furniture': '1',
  'conference-furniture': '1',
  'school-furniture': '2',
  'kids-room-furniture': '2',
  'modular-kitchens': '3',
  'modular-wardrobes': '3',
  'bedroom-furniture': '3',
};

const FLOOR_LABELS = {
  g: 'Ground Floor • Commercial & Institutional Seating',
  '1': 'Floor 1 • Corporate & Modular Office',
  '2': 'Floor 2 • Educational & Campus Wing',
  '3': 'Floor 3 • Residential Modular Studio',
  b2b: 'B2B / Factory Wing • Institutional Tenders',
};

const DEFAULT_PRICES_BY_SLUG = {
  'apex-executive-director-desk-system': 54500,
  'scholastic-dual-student-desk-and-bench': 8950,
  'forum-16-seater-modular-conference-table': 128000,
  'civic-tiered-auditorium-seat-with-auto-tip-up': 11400,
  'linear-4-person-cluster-office-workstation': 46800,
  'ergopro-high-back-mesh-executive-chair': 14900,
  'regalia-acrylic-high-gloss-modular-kitchen': 145000,
  'horizon-sliding-3-door-floor-to-ceiling-wardrobe': 78500,
  'deccan-royal-l-shape-teak-velvet-sofa': 52900,
  'aurangabad-walnut-travertine-coffee-table': 18400,
  'sahyadri-brass-cognac-lounge-chair': 26500,
  'heritage-8-seater-sheesham-dining-ensemble': 68500,
  'veranda-glass-walnut-crockery-unit': 42000,
  'bistro-brass-walnut-bar-stool-set': 16800,
  'ellora-king-teak-hydraulic-storage-bed': 58900,
  'orthorest-pocket-spring-memory-foam-mattress': 24500,
  'aria-walnut-dressing-console-bench': 29800,
  'junior-scholar-kids-study-desk': 27400,
  'plaza-3-seater-airport-waiting-bench': 17800,
  'atlas-high-grade-steel-office-storewell': 19400,
  'scholar-ergonomic-tablet-chair': 5450,
  'nexus-steel-library-lab-rack-system': 22600,
};

export const formatINR = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return 'On Request';
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
};

export const calculateEMI = (price, months = 12, annualInterestPct = 12) => {
  const p = Number(price) || 0;
  if (p <= 0) return { monthly: 0, totalPayable: 0, interestAmount: 0 };
  if (months <= 6) {
    return {
      monthly: Math.round(p / months),
      totalPayable: p,
      interestAmount: 0,
      noCost: true,
    };
  }
  const r = annualInterestPct / 12 / 100;
  const pow = Math.pow(1 + r, months);
  const monthly = Math.round((p * r * pow) / (pow - 1));
  const totalPayable = monthly * months;
  return {
    monthly,
    totalPayable,
    interestAmount: totalPayable - p,
    noCost: false,
  };
};

export const parseMmValue = (val, unit = 'mm') => {
  const num = parseFloat(String(val || '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(num)) return 0;
  if (unit === 'cm') return num * 10;
  if (unit === 'inches' || unit === 'in') return num * 25.4;
  if (unit === 'feet' || unit === 'ft') return num * 304.8;
  return num;
};

export const formatDimensionUnit = (val, sourceUnit = 'mm', targetUnit = 'mm') => {
  const mm = parseMmValue(val, sourceUnit);
  if (!mm) return '—';
  if (targetUnit === 'cm') {
    return `${Math.round(mm / 10)} cm`;
  }
  if (targetUnit === 'mm') {
    return `${Math.round(mm)} mm (${Math.round(mm / 10)} cm)`;
  }
  const totalInches = Math.round(mm / 25.4);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  if (feet === 0) return `${inches}"`;
  return `${feet}' ${inches}"`;
};

export const resolveFinishPalette = (rawProduct) => {
  const catSlug = rawProduct?.category?.slug || '';
  const type =
    rawProduct?.finishType ||
    (['school-furniture'].includes(catSlug) ||
    rawProduct?.slug?.includes('storewell') ||
    rawProduct?.slug?.includes('waiting-bench')
      ? 'steel'
      : ['executive-chairs', 'auditorium-furniture', 'other-seating-solutions', 'cafeteria-library-chairs'].includes(catSlug) &&
        !rawProduct?.slug?.includes('dining-ensemble') &&
        !rawProduct?.slug?.includes('coffee-table')
      ? 'seating'
      : 'modular');

  return {
    finishType: type,
    ...(FINISH_PALETTES[type] || FINISH_PALETTES.modular),
  };
};

export const getConfiguratorSchema = (product) => {
  const type = product?.configuratorType;
  if (!type) return null;

  if (type === 'sofa') {
    return {
      title: 'Sofa Layout & Seating Configurator',
      layouts: [
        { id: '3-seater', label: '3-Seater Executive', priceDelta: -13000, buildDays: 10, dimLabel: '2250 × 920 × 840 mm' },
        { id: 'l-left', label: 'L-Shape Left Chaise', priceDelta: 0, buildDays: 14, dimLabel: '2800 × 1650 × 840 mm' },
        { id: 'l-right', label: 'L-Shape Right Chaise', priceDelta: 0, buildDays: 14, dimLabel: '2800 × 1650 × 840 mm' },
        { id: '3-plus-2', label: '3 + 2 Lounge Suite', priceDelta: 15500, buildDays: 16, dimLabel: 'Modular 5-Seat Pair' },
      ],
      addons: [
        { id: 'fire-retardant', label: 'Fire-Retardant Corporate Upholstery Spec', priceDelta: 3200, buildDays: 2 },
        { id: 'storage-chaise', label: 'Hydraulic Chaise Storage Box', priceDelta: 4800, buildDays: 2 },
      ],
    };
  }

  if (type === 'dining') {
    return {
      title: 'Dining Scale & Seating Capacity',
      layouts: [
        { id: '4-seater', label: '4-Seater Compact', priceDelta: -18000, buildDays: 10, dimLabel: '1350 × 900 × 760 mm' },
        { id: '6-seater', label: '6-Seater Family Scale', priceDelta: -8500, buildDays: 12, dimLabel: '1800 × 980 × 760 mm' },
        { id: '8-seater', label: '8-Seater Hosting', priceDelta: 0, buildDays: 15, dimLabel: '2280 × 1060 × 760 mm' },
      ],
      addons: [
        { id: 'brass-inlay', label: 'Brushed Bronze Table Inlay', priceDelta: 5200, buildDays: 3 },
      ],
    };
  }

  if (type === 'kitchen') {
    return {
      title: 'Modular Kitchen Shape & Rollout Hardware',
      layouts: [
        { id: 'parallel', label: 'Parallel Galley Layout', priceDelta: -15000, buildDays: 16, dimLabel: '3000 × 2100 × 2100 mm' },
        { id: 'l-shape', label: 'L-Shape Corner Layout', priceDelta: 0, buildDays: 21, dimLabel: '3600 × 2400 × 2100 mm' },
        { id: 'u-shape', label: 'U-Shape Chef Island', priceDelta: 34000, buildDays: 25, dimLabel: '4200 × 3000 × 2100 mm' },
      ],
      addons: [
        { id: 'rollout-pantry', label: 'Tall SS-304 Rollout Pantry Hardware', priceDelta: 12500, buildDays: 2 },
        { id: 'magic-corner', label: 'Blum Soft-Close Magic Corner Unit', priceDelta: 8900, buildDays: 2 },
        { id: 'under-led', label: 'Profile Warm LED Under-Cabinet Strips', priceDelta: 4200, buildDays: 1 },
      ],
    };
  }

  if (type === 'wardrobe') {
    return {
      title: 'Wardrobe Door System & Compartments',
      layouts: [
        { id: '2-door', label: '2-Door Sliding / Hinged (6 ft)', priceDelta: -18000, buildDays: 14, dimLabel: '1800 × 650 × 2400 mm' },
        { id: '3-door', label: '3-Door Sliding System (9 ft)', priceDelta: 0, buildDays: 18, dimLabel: '2700 × 650 × 2400 mm' },
        { id: '4-door', label: '4-Door Walk-In Span (12 ft)', priceDelta: 24000, buildDays: 22, dimLabel: '3600 × 650 × 2400 mm' },
      ],
      addons: [
        { id: 'lockable-bay', label: 'Lockable Valuables & Document Compartment', priceDelta: 4800, buildDays: 1 },
        { id: 'soft-close-track', label: 'Bidirectional Soft-Close Aluminum Track', priceDelta: 6500, buildDays: 2 },
        { id: 'sensor-led', label: 'Motion-Sensor Interior LED Strips', priceDelta: 3800, buildDays: 1 },
      ],
    };
  }

  if (type === 'bed') {
    return {
      title: 'Bedroom Scale & Hydraulic Storage',
      layouts: [
        { id: 'queen', label: 'Queen Size (60" × 78")', priceDelta: -7500, buildDays: 12, dimLabel: '2050 × 1620 × 1140 mm' },
        { id: 'king', label: 'King Size (72" × 78")', priceDelta: 0, buildDays: 14, dimLabel: '2100 × 1920 × 1140 mm' },
        { id: 'super-king', label: 'Super King (78" × 84")', priceDelta: 9500, buildDays: 16, dimLabel: '2250 × 2080 × 1140 mm' },
      ],
      addons: [
        { id: 'hydraulic-lift', label: '1500N German Hydraulic Lift Storage', priceDelta: 6200, buildDays: 2 },
        { id: 'side-tables', label: 'Matching UV-Coated Nightstand Pair', priceDelta: 9800, buildDays: 3 },
      ],
    };
  }

  return {
    title: 'Configuration Scale & Commercial Upgrades',
    layouts: [
      { id: 'compact', label: 'Standard Institutional Spec', priceDelta: 0, buildDays: 10, dimLabel: 'Factory Standard' },
      { id: 'extended', label: 'Heavy-Duty / Extended Span', priceDelta: 6500, buildDays: 14, dimLabel: 'Extended Footprint' },
    ],
    addons: [
      { id: 'cable-hub', label: 'Integrated Cable Management / Power Hub', priceDelta: 3400, buildDays: 2 },
      { id: 'lockable-storage', label: 'Lockable Compartment / Pedestal', priceDelta: 4800, buildDays: 2 },
    ],
  };
};

export const enrichProduct = (rawProduct) => {
  if (!rawProduct) return null;
  const catSlug = rawProduct.category?.slug || '';
  const floorKey = rawProduct.floor || CATEGORY_TO_FLOOR[catSlug] || '1';
  const basePrice =
    Number(rawProduct.price) ||
    DEFAULT_PRICES_BY_SLUG[rawProduct.slug] ||
    22500;

  const hooks = ASSET_HOOKS.arModels?.[rawProduct.slug] || {};
  const palette = resolveFinishPalette(rawProduct);

  return {
    ...rawProduct,
    price: basePrice,
    floor: floorKey,
    floorLabel: FLOOR_LABELS[floorKey] || 'Showroom Collection',
    leadTimeDays: rawProduct.leadTimeDays || 12,
    warrantyYears: rawProduct.warrantyYears || 5,
    finishType: palette.finishType,
    finishGroupLabel: palette.groupLabel,
    finishSwatches: palette.swatches,
    // Keep compatibility aliases
    woodSwatches: palette.swatches,
    upholsterySwatches: [],
    configuratorType: rawProduct.configuratorType || (floorKey === '3' ? 'wardrobe' : 'commercial'),
    modelUrl: rawProduct.modelUrl || hooks.glb || null,
    usdzUrl: rawProduct.usdzUrl || hooks.usdz || null,
  };
};
