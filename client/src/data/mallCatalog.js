/**
 * M/S Saptashrungi Industries — Virtual Furniture Mall Directory, Materials, Hotspots & Asset Hooks
 *
 * ASSET DROP-IN HOOKS:
 * - Showroom Hero Video: Drop an MP4 at `client/public/videos/atrium-walkthrough.mp4`
 *   and set `ASSET_HOOKS.showroomVideoUrl = '/videos/atrium-walkthrough.mp4'`.
 * - 3D / AR Models: Drop `.glb` / `.usdz` files into `client/public/models/<slug>.glb`
 *   and register under `ASSET_HOOKS.arModels[slug]`.
 */

export const ASSET_HOOKS = {
  showroomVideoUrl: null, // Optional: '/videos/atrium-walkthrough.mp4'
  showroomHeroPoster: '/images/mall/atrium-hero.jpg',
  showroomHeroFallbackSvg: '/images/general/hero-furniture.svg',
  arModels: {},
};

export const TRUSTED_CLIENTS = [
  { name: 'Godrej', sector: 'Corporate & Industrial' },
  { name: 'Wipro', sector: 'IT Workspaces' },
  { name: 'Videocon', sector: 'Manufacturing & Admin' },
  { name: 'Symbiosis', sector: 'University Campuses' },
  { name: 'NRB', sector: 'Bearings & Engineering' },
  { name: 'Reliance', sector: 'Commercial & Retail' },
];

export const HERO_WORLDS = [
  {
    id: 'office',
    label: 'Floor 1 • Corporate & Modular Office Wing',
    caption: 'Modular Workstations, Executive Cabins, Boardrooms & Steel Storewells',
    image: '/images/mall/room-office.jpg',
    fallbackImage: '/images/general/hero-furniture.svg',
    floorAnchor: '#floor-1',
  },
  {
    id: 'campus',
    label: 'Floor 2 & Ground Hall • Smart Campus & Auditorium',
    caption: 'Steel-Pipe & FRP Classroom Benches, Tablet Chairs & Tiered Auditorium Seating',
    image: '/images/mall/room-campus.jpg',
    fallbackImage: '/images/general/hero-furniture.svg',
    floorAnchor: '#floor-2',
  },
  {
    id: 'home',
    label: 'Floor 3 • Residential Modular Studio',
    caption: 'BWP 710 Modular Kitchens, Lockable Wardrobes & UV-Coated Bedroom Suites',
    image: '/images/mall/room-home-studio.jpg',
    fallbackImage: '/images/general/hero-furniture.svg',
    floorAnchor: '#floor-3',
  },
];

export const SHOWROOM_LOCATIONS = [
  {
    id: 'pune-showroom',
    title: 'Akurdi, Pune Showroom',
    badge: 'Showroom & Display Center',
    address: 'Saptashrungi Furniture, Tapasvi Plaza, Mumbai Road, Near Star Bazar, Akurdi, Pune, Maharashtra',
    hours: 'Mon – Sat: 9:30 AM – 7:30 PM',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tapasvi+Plaza+Mumbai+Road+Near+Star+Bazar+Akurdi+Pune',
  },
  {
    id: 'aurangabad-plant',
    title: 'Waluj MIDC Manufacturing Unit',
    badge: 'Factory-Direct Plant',
    address: 'Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad – 431136, Maharashtra',
    hours: 'Mon – Sat: 9:00 AM – 6:30 PM',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plot+L-18%2F2+Canpack+India+Waluj+MIDC+Aurangabad+431136',
  },
];

/**
 * Category-Specific Manufacturing Finish Palettes
 */
export const FINISH_PALETTES = {
  modular: {
    groupLabel: 'Laminate & Melamine Finish',
    swatches: [
      {
        id: 'walnut',
        name: 'Smoked Walnut',
        shortName: 'Walnut',
        hex: '#593C2B',
        tintRgba: 'rgba(89, 60, 43, 0.2)',
        cssFilter: 'sepia(0.2) contrast(1.05) brightness(0.9)',
        note: 'Textured American Walnut HPL laminate / melamine shutter',
      },
      {
        id: 'teak',
        name: 'Natural Teak',
        shortName: 'Teak',
        hex: '#A57242',
        tintRgba: 'rgba(165, 114, 66, 0.14)',
        cssFilter: 'sepia(0.16) saturate(1.12)',
        note: 'Warm seasoned golden teak vertical grain laminate',
      },
      {
        id: 'frosty-white',
        name: 'Frosty White',
        shortName: 'Frosty White',
        hex: '#F2F0EC',
        tintRgba: 'rgba(242, 240, 236, 0.25)',
        cssFilter: 'brightness(1.08) saturate(0.7)',
        note: 'Anti-fingerprint crisp alabaster matte / high-gloss shutter',
      },
      {
        id: 'matte-charcoal',
        name: 'Matte Charcoal',
        shortName: 'Charcoal',
        hex: '#2C2B29',
        tintRgba: 'rgba(44, 43, 41, 0.22)',
        cssFilter: 'saturate(0.5) contrast(1.12) brightness(0.84)',
        note: 'Architectural graphite suede laminate with 2mm edge band',
      },
      {
        id: 'oak',
        name: 'Natural Oak',
        shortName: 'Natural Oak',
        hex: '#D2B48C',
        tintRgba: 'rgba(210, 180, 140, 0.16)',
        cssFilter: 'brightness(1.04) saturate(0.88)',
        note: 'Light European Oak pre-laminated worktop / panel',
      },
    ],
  },
  seating: {
    groupLabel: 'Mesh, Leatherette & Fabric',
    swatches: [
      {
        id: 'black-mesh',
        name: 'Breathable Black Mesh',
        shortName: 'Black Mesh',
        hex: '#232322',
        tintRgba: 'rgba(35, 35, 34, 0.18)',
        cssFilter: 'saturate(0.75) contrast(1.06)',
        note: 'High-tension breathable Korean mesh & molded foam seat',
      },
      {
        id: 'espresso-leatherette',
        name: 'Espresso Leatherette',
        shortName: 'Espresso',
        hex: '#463228',
        tintRgba: 'rgba(70, 50, 40, 0.22)',
        cssFilter: 'sepia(0.26) brightness(0.9)',
        note: 'Heavy-duty corporate & auditorium easy-clean leatherette',
      },
      {
        id: 'cognac-leatherette',
        name: 'Cognac Leatherette',
        shortName: 'Cognac',
        hex: '#9D5734',
        tintRgba: 'rgba(157, 87, 52, 0.18)',
        cssFilter: 'sepia(0.28) saturate(1.16)',
        note: 'Supple stitched saddle-tan performance leatherette',
      },
      {
        id: 'emerald-fabric',
        name: 'Emerald Fabric',
        shortName: 'Emerald',
        hex: '#1B4B3E',
        tintRgba: 'rgba(27, 75, 62, 0.16)',
        cssFilter: 'saturate(1.1)',
        note: 'Fire-retardant commercial & lounge acoustic upholstery',
      },
      {
        id: 'oat-linen',
        name: 'Oat Linen Fabric',
        shortName: 'Oat Linen',
        hex: '#DCD3C3',
        tintRgba: 'rgba(220, 211, 195, 0.24)',
        cssFilter: 'brightness(1.06) saturate(0.75)',
        note: '40,000-rub woven Belgian linen-blend institutional fabric',
      },
    ],
  },
  steel: {
    groupLabel: 'Steel Frame & FRP Finish',
    swatches: [
      {
        id: 'steel-grey',
        name: 'Industrial Steel Grey',
        shortName: 'Steel Grey',
        hex: '#6B6862',
        tintRgba: 'rgba(107, 104, 98, 0.18)',
        cssFilter: 'saturate(0.7) contrast(1.04)',
        note: '7-tank phosphated CRCA steel with textured epoxy grey coat',
      },
      {
        id: 'oxford-blue',
        name: 'Oxford Blue FRP',
        shortName: 'Oxford Blue',
        hex: '#1E4B63',
        tintRgba: 'rgba(30, 75, 99, 0.18)',
        cssFilter: 'hue-rotate(-8deg) saturate(1.1)',
        note: 'High-impact molded FRP shell & powder-coated campus blue',
      },
      {
        id: 'teak-black',
        name: 'Teak & Matte Black',
        shortName: 'Teak / Black',
        hex: '#9C6B3F',
        tintRgba: 'rgba(156, 107, 63, 0.15)',
        cssFilter: 'sepia(0.18) saturate(1.08)',
        note: 'Post-formed teak laminate top on black CRCA pipe frame',
      },
      {
        id: 'sage-coat',
        name: 'Sage Powder Coat',
        shortName: 'Sage Green',
        hex: '#4A6456',
        tintRgba: 'rgba(74, 100, 86, 0.18)',
        cssFilter: 'hue-rotate(12deg) saturate(0.95)',
        note: 'Anti-rust industrial sage coat for labs, libraries & storewells',
      },
      {
        id: 'crimson-frp',
        name: 'Crimson FRP',
        shortName: 'Crimson FRP',
        hex: '#842E30',
        tintRgba: 'rgba(132, 46, 48, 0.18)',
        cssFilter: 'sepia(0.24) hue-rotate(-14deg) saturate(1.2)',
        note: 'UV-stabilized fiberglass reinforced polymer for schools & halls',
      },
    ],
  },
};

export const MALL_FLOORS = [
  {
    key: 'g',
    sectionId: 'floor-g',
    code: 'G',
    label: 'Ground Floor',
    title: 'Commercial & Institutional Seating Hall',
    subtitle: 'Auditorium, Cafeteria, Library, Dining, Bar, Multi-Seater, Fixed & Executive Chairs',
    description:
      'Step into our ground-level seating gallery engineered for convention halls, corporate cafeterias, hospitals, classrooms, and executive suites—combining cold-cured PU foam with heavy-gauge CRCA frames.',
    vignetteId: null,
    categories: ['auditorium-furniture', 'executive-chairs', 'cafeteria-library-chairs', 'other-seating-solutions'],
    highlights: ['Cold-Cure 50 kg/m³ PU Foam', 'BIFMA Class-4 Gas Lifts', 'Multi-Seater Public Beams'],
  },
  {
    key: '1',
    sectionId: 'floor-1',
    code: '1',
    label: 'Floor 1',
    title: 'Corporate & Modular Office Wing',
    subtitle: 'Modular Workstations, Desking, Conference Tables, Office Sofas & Steel Storewells',
    description:
      'Complete office ecosystems fabricated at Waluj MIDC—linear & cluster workstations with concealed raceways, executive cabins, boardroom tables, waiting lounges, and 20-gauge steel office storewells.',
    vignetteId: 'office',
    categories: ['modular-workstations', 'office-furniture', 'conference-furniture', 'executive-chairs'],
    highlights: ['1.6mm Laser-Cut CRCA Steel Legs', '20G Steel Storewells (3-Way Lock)', 'Concealed AV & Wire Raceways'],
  },
  {
    key: '2',
    sectionId: 'floor-2',
    code: '2',
    label: 'Floor 2',
    title: 'Educational, Campus & Institutional Wing',
    subtitle: 'School Desk Benches (Steel Pipe & FRP), Tablet Chairs, Library, Lab, Hostel & Play-School',
    description:
      'Built to endure decades of student energy—7-tank powder-coated steel pipe classroom benches, FRP tops, lecture tablet chairs, library racks, lab cabinets, hostel bunks, and safe play-school tables.',
    vignetteId: 'campus',
    categories: ['school-furniture', 'kids-room-furniture'],
    highlights: ['25×25mm CRCA Pipe & FRP Tops', '7-Tank Anti-Rust Powder Coat', 'Radiused Zero-VOC Play-School Edges'],
  },
  {
    key: '3',
    sectionId: 'floor-3',
    code: '3',
    label: 'Floor 3',
    title: 'Residential Modular Studio',
    subtitle: 'Modular Kitchens (Rollout Hardware), Laminate/Melamine Wardrobes, UV-Coated Bedrooms & Kids Rooms',
    description:
      'Precision residential modular joinery engineered in Waluj MIDC and displayed at Akurdi, Pune—featuring BWP 710 marine ply kitchens with rollout hardware, lockable wardrobes, and UV-coated bedroom suites.',
    vignetteId: 'home',
    categories: ['modular-kitchens', 'modular-wardrobes', 'bedroom-furniture', 'kids-room-furniture'],
    highlights: ['BWP 710 Marine Ply + Rollouts', 'Lockable Wardrobe Compartments', 'UV-Coated Anti-Scratch Panels'],
  },
  {
    key: 'b2b',
    sectionId: 'floor-b2b',
    code: 'B2B',
    label: 'B2B / Factory Wing',
    title: 'Waluj MIDC Manufacturing, Institutional Tenders & Trade Partners',
    subtitle: 'Direct Plant Production, Custom CAD Execution & Architect Partnerships',
    description:
      'Direct-from-manufacturer execution under Mr. Manoj Chavan for corporates, universities, hospitals, and interior architects across Pune, Aurangabad, and Maharashtra.',
    vignetteId: null,
    categories: ['auditorium-furniture', 'school-furniture', 'conference-furniture', 'office-furniture'],
    highlights: ['Direct Waluj MIDC Plant Economics', 'Custom Drawings & Bulk Tenders', 'On-Time Maharashtra Delivery'],
  },
];

/**
 * 3 Full-Width Interactive "Shop the Space" Vignettes
 */
export const ROOM_VIGNETTES = {
  office: {
    id: 'office',
    floorKey: '1',
    floorLabel: 'Floor 1 • Corporate & Modular Office Wing',
    title: 'Corporate Office Floor',
    description:
      'Inspect modular workstation clusters, BIFMA executive chairs, boardroom tables, and high-grade steel office storewells staged in an active enterprise layout.',
    image: '/images/mall/room-office.jpg',
    fallbackImage: '/images/products/linear-4-person-cluster-office-workstation.svg',
    roomSizeNote: '24 ft × 18 ft Executive & Cluster Bay',
    hotspots: [
      {
        id: 'hs-office-chair',
        productSlug: 'ergopro-high-back-mesh-executive-chair',
        x: 37,
        y: 49,
        finishLabel: 'Korean Breathable Mesh • Class-4 Lift',
        dimensionsLabel: '650 × 650 × 1220 mm',
        materialNote: 'BIFMA Class-4 • Synchro-Tilt Lock',
      },
      {
        id: 'hs-office-workstation',
        productSlug: 'linear-4-person-cluster-office-workstation',
        x: 81,
        y: 53,
        finishLabel: 'Natural Oak • Acoustic Felt Partition',
        dimensionsLabel: '2400 × 1200 × 1150 mm',
        materialNote: '1.6mm CRCA Legs • 25mm E1 Board',
      },
      {
        id: 'hs-office-storewell',
        productSlug: 'atlas-high-grade-steel-office-storewell',
        x: 61,
        y: 46,
        finishLabel: '20G CRCA Steel • 3-Way Locking Lever',
        dimensionsLabel: '910 × 480 × 1980 mm',
        materialNote: '7-Tank Epoxy Coat • 60 kg/Shelf',
      },
      {
        id: 'hs-office-conference',
        productSlug: 'forum-16-seater-modular-conference-table',
        x: 94,
        y: 55,
        finishLabel: 'Smoked Walnut • Pop-Up AV Raceways',
        dimensionsLabel: '4800 × 1500 × 750 mm',
        materialNote: '8–24 Seat Scalable Boardroom',
      },
    ],
  },
  campus: {
    id: 'campus',
    floorKey: '2',
    floorLabel: 'Floor 2 • Educational, Campus & Auditorium Wing',
    title: 'Smart Campus & Auditorium',
    description:
      'Tap pulsing bronze pins across our institutional showcase to inspect steel-pipe & FRP school benches, lecture tablet chairs, auditorium seats, and slotted library racks.',
    image: '/images/mall/room-campus.jpg',
    fallbackImage: '/images/products/scholastic-dual-student-desk-and-bench.svg',
    roomSizeNote: 'Institutional Campus & Auditorium Hall',
    hotspots: [
      {
        id: 'hs-campus-bench',
        productSlug: 'scholastic-dual-student-desk-and-bench',
        x: 24,
        y: 63,
        finishLabel: 'CRCA Steel Pipe • Teak / FRP Checkered Top',
        dimensionsLabel: '1050 × 850 × 750 mm',
        materialNote: '25×25mm / 1.6mm Steel Pipe Frame',
      },
      {
        id: 'hs-campus-tablet',
        productSlug: 'scholar-ergonomic-tablet-chair',
        x: 51,
        y: 68,
        finishLabel: 'Oxford Blue FRP Shell • Flip Tablet Arm',
        dimensionsLabel: '620 × 680 × 810 mm',
        materialNote: '22mm CRCA Tube • Wire Book Rack',
      },
      {
        id: 'hs-campus-auditorium',
        productSlug: 'civic-tiered-auditorium-seat-with-auto-tip-up',
        x: 78,
        y: 54,
        finishLabel: 'Acoustic Charcoal / Crimson • Tip-Up Seat',
        dimensionsLabel: '560 × 680 × 980 mm',
        materialNote: '50 kg/m³ Cold-Cure PU Foam',
      },
      {
        id: 'hs-campus-library',
        productSlug: 'nexus-steel-library-lab-rack-system',
        x: 23,
        y: 46,
        finishLabel: '18G/20G CRCA Steel • 5 Adjustable Shelves',
        dimensionsLabel: '1800 × 450 × 2100 mm',
        materialNote: '85 kg Load/Shelf • Lab & Library Ready',
      },
    ],
  },
  home: {
    id: 'home',
    floorKey: '3',
    floorLabel: 'Floor 3 • Residential Modular Studio',
    title: 'Modern Home Studio',
    description:
      'Explore residential modular engineering—from BWP 710 rollout kitchens and lockable melamine/laminate wardrobes to UV-coated hydraulic platform beds.',
    image: '/images/mall/room-home-studio.jpg',
    fallbackImage: '/images/products/regalia-acrylic-high-gloss-modular-kitchen.svg',
    roomSizeNote: 'Turnkey 2/3 BHK Modular Home Studio',
    hotspots: [
      {
        id: 'hs-home-kitchen',
        productSlug: 'regalia-acrylic-high-gloss-modular-kitchen',
        x: 15,
        y: 64,
        finishLabel: 'Frosty White & Walnut • SS-304 Rollouts',
        dimensionsLabel: '3600 × 2400 × 2100 mm',
        materialNote: 'IS:710 BWP Marine Ply + Blum Hardware',
      },
      {
        id: 'hs-home-wardrobe',
        productSlug: 'horizon-sliding-3-door-floor-to-ceiling-wardrobe',
        x: 54,
        y: 51,
        finishLabel: 'Matte Alabaster & Walnut Laminate',
        dimensionsLabel: '2700 × 650 × 2400 mm',
        materialNote: 'Lockable Valuables Bay + Soft-Close Track',
      },
      {
        id: 'hs-home-bed',
        productSlug: 'ellora-king-teak-hydraulic-storage-bed',
        x: 87,
        y: 62,
        finishLabel: 'UV-Coated Walnut Panel • Linen Headboard',
        dimensionsLabel: '2100 × 1920 × 1140 mm',
        materialNote: '1500N Hydraulic Lift Storage Deck',
      },
    ],
  },
};

export const PINCODE_ZONES = [
  {
    prefixes: ['431'],
    region: 'Aurangabad & Waluj MIDC Region',
    deliveryDays: '2 – 4 Business Days',
    installation: 'Direct Factory Team Installation & Leveling',
    shippingCost: 'Factory-Direct Plant Dispatch',
  },
  {
    prefixes: ['411', '412', '410'],
    region: 'Pune, Akurdi & Pimpri-Chinchwad',
    deliveryDays: '3 – 5 Business Days',
    installation: 'Akurdi Branch Crew On-Site Assembly',
    shippingCost: 'Scheduled Showroom Fleet Delivery',
  },
  {
    prefixes: ['400', '401', '421', '422', '440', '416'],
    region: 'Mumbai, Thane, Nashik, Nagpur & Kolhapur',
    deliveryDays: '5 – 8 Business Days',
    installation: 'White-Glove Room Placement & Assembly',
    shippingCost: 'Insured Direct Maharashtra Dispatch',
  },
  {
    prefixes: ['40', '41', '42', '43', '44'],
    region: 'Across Maharashtra',
    deliveryDays: '6 – 10 Business Days',
    installation: 'Trained Saptashrungi Installation Crew',
    shippingCost: 'Direct Waluj MIDC Transport',
  },
];

export const lookupPincodeDelivery = (pincode) => {
  const clean = String(pincode || '').replace(/\D/g, '');
  if (clean.length !== 6) return null;

  for (const zone of PINCODE_ZONES) {
    if (zone.prefixes.some((pre) => clean.startsWith(pre))) {
      return { pincode: clean, ...zone };
    }
  }

  return {
    pincode: clean,
    region: 'Pan-India Commercial & Institutional Dispatch',
    deliveryDays: '8 – 14 Business Days',
    installation: 'Pre-Fitted Modular Hardware + Site Guide',
    shippingCost: 'Insured Freight from Waluj MIDC Plant',
  };
};
