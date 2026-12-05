import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/images');

const createSvg = (title, category, subtitle, primaryColor, accentColor, iconType) => {
  // Generate distinct furniture visual graphic based on iconType
  let graphic = '';

  if (iconType === 'desk') {
    graphic = `
      <!-- Executive Desk Visual -->
      <g transform="translate(250, 150)">
        <!-- Wall backdrop & art -->
        <rect x="0" y="0" width="300" height="180" rx="8" fill="${accentColor}" opacity="0.15" />
        <line x1="20" y1="90" x2="280" y2="90" stroke="${accentColor}" stroke-dasharray="4,4" stroke-width="1.5" opacity="0.4" />
        <!-- Desk Surface -->
        <polygon points="40,140 260,140 290,110 70,110" fill="${primaryColor}" />
        <polygon points="40,140 260,140 260,152 40,152" fill="#0d2822" />
        <!-- Modesty Panel -->
        <rect x="75" y="152" width="150" height="90" fill="${primaryColor}" opacity="0.85" />
        <!-- Left Pedestal Drawers -->
        <rect x="40" y="152" width="55" height="120" fill="${accentColor}" opacity="0.9" />
        <line x1="45" y1="185" x2="90" y2="185" stroke="#fff" stroke-width="2" />
        <line x1="45" y1="225" x2="90" y2="225" stroke="#fff" stroke-width="2" />
        <!-- Right Sturdy Leg -->
        <rect x="235" y="152" width="25" height="120" fill="${primaryColor}" />
        <!-- Chair Behind -->
        <ellipse cx="150" cy="90" rx="35" ry="40" fill="${primaryColor}" opacity="0.4" />
        <rect x="135" y="60" width="30" height="40" rx="4" fill="${accentColor}" opacity="0.7" />
        <!-- Laptop & Accessories -->
        <rect x="130" y="125" width="40" height="10" rx="1" fill="#fff" opacity="0.8" />
        <polygon points="135,125 165,125 160,105 140,105" fill="#e2e8f0" opacity="0.9" />
      </g>
    `;
  } else if (iconType === 'bench') {
    graphic = `
      <!-- School Dual Bench Visual -->
      <g transform="translate(250, 160)">
        <!-- Desk Top -->
        <polygon points="30,120 270,120 290,80 50,80" fill="${accentColor}" />
        <polygon points="30,120 270,120 270,132 30,132" fill="#936d46" />
        <!-- CRCA Frame Legs Desk -->
        <path d="M 60,132 L 60,250 M 240,132 L 240,250" stroke="${primaryColor}" stroke-width="8" stroke-linecap="round" />
        <line x1="60" y1="170" x2="240" y2="170" stroke="${primaryColor}" stroke-width="5" />
        <!-- Book Shelf Grid -->
        <line x1="70" y1="180" x2="230" y2="180" stroke="${primaryColor}" stroke-width="3" stroke-dasharray="8,6" />
        <!-- Attached Student Bench -->
        <polygon points="40,210 260,210 275,185 55,185" fill="${accentColor}" opacity="0.95" />
        <!-- Bench Backrest -->
        <polygon points="45,150 255,150 265,130 55,130" fill="${accentColor}" opacity="0.85" />
        <path d="M 50,150 L 50,250 M 250,150 L 250,250" stroke="${primaryColor}" stroke-width="6" />
        <!-- Connectors -->
        <line x1="60" y1="230" x2="50" y2="230" stroke="${primaryColor}" stroke-width="6" />
        <line x1="240" y1="230" x2="250" y2="230" stroke="${primaryColor}" stroke-width="6" />
      </g>
    `;
  } else if (iconType === 'conference') {
    graphic = `
      <!-- Conference Boardroom Table Visual -->
      <g transform="translate(240, 160)">
        <!-- Large Elliptical / Boat-shaped Table Top -->
        <ellipse cx="160" cy="130" rx="150" ry="55" fill="${primaryColor}" />
        <ellipse cx="160" cy="130" rx="145" ry="50" fill="${accentColor}" opacity="0.3" />
        <!-- Center Cable Raceway Inset -->
        <ellipse cx="160" cy="130" rx="90" ry="18" fill="#102F29" />
        <circle cx="120" cy="130" r="5" fill="${accentColor}" />
        <circle cx="160" cy="130" r="5" fill="${accentColor}" />
        <circle cx="200" cy="130" r="5" fill="${accentColor}" />
        <!-- Pedestal Base Pillars -->
        <rect x="90" y="150" width="35" height="90" rx="4" fill="${primaryColor}" />
        <rect x="195" y="150" width="35" height="90" rx="4" fill="${primaryColor}" />
        <polygon points="50,240 270,240 280,248 40,248" fill="${primaryColor}" />
        <!-- Executive Seating Surrounding Table -->
        <circle cx="90" cy="65" r="16" fill="${primaryColor}" opacity="0.5" />
        <circle cx="160" cy="60" r="16" fill="${primaryColor}" opacity="0.6" />
        <circle cx="230" cy="65" r="16" fill="${primaryColor}" opacity="0.5" />
      </g>
    `;
  } else if (iconType === 'auditorium') {
    graphic = `
      <!-- Auditorium Seating Visual -->
      <g transform="translate(260, 150)">
        <!-- Chair 1 -->
        <g transform="translate(0, 0)">
          <!-- Backrest -->
          <rect x="20" y="40" width="60" height="90" rx="8" fill="${primaryColor}" />
          <!-- Headrest / Acoustic curve -->
          <path d="M 20,50 Q 50,30 80,50" stroke="${accentColor}" stroke-width="4" fill="none" />
          <!-- Seat Cushion (Tipped up angle) -->
          <rect x="22" y="120" width="56" height="30" rx="6" fill="${accentColor}" />
          <!-- Pedestal Central Column -->
          <rect x="44" y="145" width="12" height="95" fill="#252925" />
          <polygon points="25,240 75,240 80,246 20,246" fill="#102F29" />
          <!-- Armrests with tablet -->
          <rect x="10" y="100" width="10" height="40" rx="3" fill="#102F29" />
          <rect x="80" y="100" width="10" height="40" rx="3" fill="#102F29" />
        </g>
        <!-- Chair 2 (Tandem) -->
        <g transform="translate(100, 0)">
          <rect x="20" y="40" width="60" height="90" rx="8" fill="${primaryColor}" />
          <path d="M 20,50 Q 50,30 80,50" stroke="${accentColor}" stroke-width="4" fill="none" />
          <rect x="22" y="120" width="56" height="30" rx="6" fill="${accentColor}" />
          <rect x="44" y="145" width="12" height="95" fill="#252925" />
          <polygon points="25,240 75,240 80,246 20,246" fill="#102F29" />
          <rect x="80" y="100" width="10" height="40" rx="3" fill="#102F29" />
          <!-- Fold-out Writing Tablet -->
          <polygon points="80,100 130,85 125,75 75,90" fill="#fff" opacity="0.9" />
        </g>
        <!-- Chair 3 -->
        <g transform="translate(200, 0)">
          <rect x="20" y="40" width="60" height="90" rx="8" fill="${primaryColor}" />
          <path d="M 20,50 Q 50,30 80,50" stroke="${accentColor}" stroke-width="4" fill="none" />
          <rect x="22" y="120" width="56" height="30" rx="6" fill="${accentColor}" />
          <rect x="44" y="145" width="12" height="95" fill="#252925" />
          <polygon points="25,240 75,240 80,246 20,246" fill="#102F29" />
          <rect x="80" y="100" width="10" height="40" rx="3" fill="#102F29" />
        </g>
      </g>
    `;
  } else if (iconType === 'workstation') {
    graphic = `
      <!-- Modular Workstation Cluster Visual -->
      <g transform="translate(240, 150)">
        <!-- Cluster Partition Screen (Acoustic) -->
        <rect x="40" y="70" width="240" height="70" rx="4" fill="${primaryColor}" opacity="0.9" />
        <rect x="50" y="80" width="220" height="50" rx="2" fill="${accentColor}" opacity="0.3" />
        <line x1="160" y1="70" x2="160" y2="140" stroke="#102F29" stroke-width="3" />
        <!-- Left Worktop -->
        <polygon points="40,140 160,140 150,180 30,180" fill="#fff" />
        <!-- Right Worktop -->
        <polygon points="160,140 280,140 290,180 170,180" fill="#fff" />
        <!-- Loop Triangular Legs -->
        <path d="M 40,180 L 30,260 L 50,260 Z" fill="${primaryColor}" />
        <path d="M 160,180 L 155,260 L 165,260 Z" fill="${primaryColor}" />
        <path d="M 280,180 L 290,260 L 270,260 Z" fill="${primaryColor}" />
        <!-- Mobile Pedestals -->
        <rect x="60" y="195" width="45" height="55" rx="3" fill="${accentColor}" opacity="0.8" />
        <rect x="215" y="195" width="45" height="55" rx="3" fill="${accentColor}" opacity="0.8" />
        <!-- Monitors -->
        <rect x="80" y="115" width="35" height="25" rx="2" fill="#252925" />
        <rect x="205" y="115" width="35" height="25" rx="2" fill="#252925" />
      </g>
    `;
  } else if (iconType === 'chair') {
    graphic = `
      <!-- Ergonomic Executive High-Back Chair Visual -->
      <g transform="translate(310, 140)">
        <!-- Headrest -->
        <ellipse cx="90" cy="50" rx="24" ry="12" fill="${primaryColor}" />
        <!-- High-Back Mesh Contour -->
        <path d="M 70,65 Q 90,60 110,65 L 115,140 Q 90,145 65,140 Z" fill="${accentColor}" opacity="0.9" />
        <path d="M 65,110 Q 90,118 115,110" stroke="${primaryColor}" stroke-width="4" fill="none" />
        <!-- Padded Seat Cushion -->
        <path d="M 60,145 Q 90,152 120,145 L 125,165 Q 90,172 55,165 Z" fill="${primaryColor}" />
        <!-- 3D Armrests -->
        <path d="M 50,115 L 50,140 M 45,115 L 60,115" stroke="#252925" stroke-width="5" stroke-linecap="round" />
        <path d="M 130,115 L 130,140 M 120,115 L 135,115" stroke="#252925" stroke-width="5" stroke-linecap="round" />
        <!-- Gas Lift Cylinder -->
        <rect x="86" y="170" width="8" height="40" fill="#252925" />
        <!-- 5-Star Nylon Base -->
        <line x1="90" y1="210" x2="50" y2="235" stroke="#252925" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="210" x2="130" y2="235" stroke="#252925" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="210" x2="90" y2="245" stroke="#252925" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="210" x2="65" y2="215" stroke="#252925" stroke-width="6" stroke-linecap="round" />
        <line x1="90" y1="210" x2="115" y2="215" stroke="#252925" stroke-width="6" stroke-linecap="round" />
        <!-- Castors -->
        <circle cx="50" cy="240" r="5" fill="${accentColor}" />
        <circle cx="130" cy="240" r="5" fill="${accentColor}" />
        <circle cx="90" cy="250" r="5" fill="${accentColor}" />
      </g>
    `;
  } else if (iconType === 'kitchen') {
    graphic = `
      <!-- Modular Kitchen Cabinetry Visual -->
      <g transform="translate(240, 140)">
        <!-- Overhead Wall Cabinets -->
        <rect x="30" y="30" width="260" height="70" rx="4" fill="${primaryColor}" />
        <line x1="95" y1="30" x2="95" y2="100" stroke="#fff" stroke-width="2" />
        <line x1="160" y1="30" x2="160" y2="100" stroke="#fff" stroke-width="2" />
        <line x1="225" y1="30" x2="225" y2="100" stroke="#fff" stroke-width="2" />
        <!-- Backsplash Tiles -->
        <rect x="30" y="100" width="260" height="50" fill="#eae2d7" opacity="0.6" />
        <line x1="30" y1="125" x2="290" y2="125" stroke="#fff" stroke-width="1.5" />
        <!-- Countertop Solid Surface -->
        <rect x="25" y="150" width="270" height="15" rx="2" fill="#252925" />
        <!-- Base Modular Cabinets -->
        <rect x="30" y="165" width="260" height="95" fill="${accentColor}" />
        <line x1="95" y1="165" x2="95" y2="260" stroke="#fff" stroke-width="2" />
        <line x1="160" y1="165" x2="160" y2="260" stroke="#fff" stroke-width="2" />
        <line x1="225" y1="165" x2="225" y2="260" stroke="#fff" stroke-width="2" />
        <!-- Sleek SS Profile Handles -->
        <line x1="45" y1="180" x2="80" y2="180" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        <line x1="110" y1="180" x2="145" y2="180" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        <line x1="175" y1="180" x2="210" y2="180" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        <line x1="240" y1="180" x2="275" y2="180" stroke="#fff" stroke-width="3" stroke-linecap="round" />
      </g>
    `;
  } else if (iconType === 'wardrobe') {
    graphic = `
      <!-- Modular Floor-to-Ceiling Wardrobe Visual -->
      <g transform="translate(260, 130)">
        <!-- Outer Frame -->
        <rect x="20" y="20" width="240" height="240" rx="4" fill="${primaryColor}" />
        <!-- Sliding Doors Partition -->
        <rect x="25" y="25" width="75" height="230" fill="${accentColor}" opacity="0.9" />
        <rect x="103" y="25" width="74" height="230" fill="#f8f6f1" opacity="0.85" />
        <rect x="180" y="25" width="75" height="230" fill="${accentColor}" opacity="0.9" />
        <!-- Top-Hung Track -->
        <rect x="20" y="20" width="240" height="12" fill="#102f29" />
        <line x1="20" y1="26" x2="260" y2="26" stroke="${accentColor}" stroke-width="2" />
        <!-- Full-Length Recessed Edge Handles -->
        <line x1="90" y1="60" x2="90" y2="180" stroke="#102f29" stroke-width="4" stroke-linecap="round" />
        <line x1="168" y1="60" x2="168" y2="180" stroke="#102f29" stroke-width="4" stroke-linecap="round" />
        <line x1="245" y1="60" x2="245" y2="180" stroke="#102f29" stroke-width="4" stroke-linecap="round" />
      </g>
    `;
  } else if (iconType === 'bed') {
    graphic = `
      <!-- Modern Hydraulic Bedroom Set Visual -->
      <g transform="translate(240, 150)">
        <!-- Padded Headboard -->
        <rect x="40" y="40" width="240" height="90" rx="6" fill="${primaryColor}" />
        <rect x="50" y="50" width="65" height="70" rx="4" fill="${accentColor}" opacity="0.4" />
        <rect x="125" y="50" width="70" height="70" rx="4" fill="${accentColor}" opacity="0.4" />
        <rect x="205" y="50" width="65" height="70" rx="4" fill="${accentColor}" opacity="0.4" />
        <!-- Mattress Platform -->
        <polygon points="40,130 280,130 260,230 60,230" fill="#fff" />
        <polygon points="40,130 280,130 275,150 45,150" fill="${accentColor}" opacity="0.7" />
        <!-- Pillows -->
        <ellipse cx="100" cy="145" rx="35" ry="12" fill="#eae2d7" />
        <ellipse cx="220" cy="145" rx="35" ry="12" fill="#eae2d7" />
        <!-- Bedside Nightstand Left -->
        <rect x="5" y="160" width="30" height="50" rx="3" fill="${primaryColor}" />
        <!-- Bedside Nightstand Right -->
        <rect x="285" y="160" width="30" height="50" rx="3" fill="${primaryColor}" />
      </g>
    `;
  } else {
    // Default Architectural Furniture Silhouette
    graphic = `
      <g transform="translate(250, 150)">
        <rect x="30" y="40" width="240" height="180" rx="12" fill="${primaryColor}" opacity="0.1" />
        <path d="M 50,160 L 150,80 L 250,160 L 230,220 L 70,220 Z" fill="${primaryColor}" opacity="0.8" />
        <line x1="50" y1="160" x2="250" y2="160" stroke="${accentColor}" stroke-width="4" />
        <circle cx="150" cy="130" r="25" fill="${accentColor}" opacity="0.9" />
      </g>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F8F6F1" />
      <stop offset="100%" stop-color="#EAE2D7" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${primaryColor}" />
      <stop offset="100%" stop-color="${accentColor}" />
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#777B75" stroke-width="0.5" opacity="0.15" />
    </pattern>
  </defs>

  <!-- Background with Architectural Grid -->
  <rect width="800" height="600" fill="url(#bgGrad)" />
  <rect width="800" height="600" fill="url(#grid)" />

  <!-- Top Brand Banner -->
  <g transform="translate(50, 50)">
    <rect x="0" y="0" width="160" height="28" rx="14" fill="${primaryColor}" />
    <text x="80" y="18" fill="#fff" font-family="sans-serif" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="1">SAPTASHRUNGI</text>
    <text x="175" y="19" fill="${accentColor}" font-family="sans-serif" font-size="12" font-weight="700" letter-spacing="1.5">FURNITURE</text>
  </g>

  <!-- Visual Graphic -->
  ${graphic}

  <!-- Lower Title Banner -->
  <g transform="translate(50, 480)">
    <rect x="0" y="0" width="700" height="80" rx="16" fill="#ffffff" opacity="0.95" />
    <rect x="0" y="0" width="8" height="80" rx="4" fill="${accentColor}" />
    <text x="30" y="32" fill="${accentColor}" font-family="sans-serif" font-size="11" font-weight="800" text-anchor="start" letter-spacing="2" text-transform="uppercase">${category}</text>
    <text x="30" y="58" fill="${primaryColor}" font-family="Georgia, serif" font-size="22" font-weight="700">${title}</text>
    <text x="670" y="46" fill="#777B75" font-family="sans-serif" font-size="11" text-anchor="end">${subtitle}</text>
  </g>
</svg>`;
};

// 1. Categories
const categories = [
  { slug: 'office-furniture', title: 'Office & Executive Furniture', cat: 'Commercial Spaces', icon: 'desk' },
  { slug: 'school-furniture', title: 'School & Educational Furniture', cat: 'Institutions', icon: 'bench' },
  { slug: 'conference-furniture', title: 'Conference Hall Tables & Seating', cat: 'Corporate Boardrooms', icon: 'conference' },
  { slug: 'auditorium-furniture', title: 'Auditorium Tiered Seating', cat: 'Public Convention Halls', icon: 'auditorium' },
  { slug: 'modular-workstations', title: 'Modular Office Workstations', cat: 'Open-Plan Workspaces', icon: 'workstation' },
  { slug: 'executive-chairs', title: 'Ergonomic Executive Chairs', cat: 'Commercial Seating', icon: 'chair' },
  { slug: 'modular-kitchens', title: 'Bespoke Modular Kitchens', cat: 'Residential Interiors', icon: 'kitchen' },
  { slug: 'modular-wardrobes', title: 'Modular Sliding Wardrobes', cat: 'Residential Interiors', icon: 'wardrobe' },
  { slug: 'bedroom-furniture', title: 'Modern Bedroom Furniture', cat: 'Residential Interiors', icon: 'bed' },
  { slug: 'cafeteria-library-chairs', title: 'Cafeteria & Library Chairs', cat: 'Institutional Seating', icon: 'chair' },
  { slug: 'kids-room-furniture', title: 'Youth & Kids Room Furniture', cat: 'Residential Interiors', icon: 'desk' },
  { slug: 'other-seating-solutions', title: 'Lounge & Tandem Seating', cat: 'Public Waiting Areas', icon: 'chair' },
];

categories.forEach((c) => {
  const svg = createSvg(c.title, c.cat, 'Waluj MIDC Plant Manufacture', '#173F35', '#B58A60', c.icon);
  fs.writeFileSync(path.join(outDir, 'categories', `${c.slug}.svg`), svg);
});
console.log(`Generated ${categories.length} category SVGs.`);

// 2. Products
const products = [
  { slug: 'apex-executive-director-desk-system', title: 'Apex Executive Director Desk System', cat: 'Office Furniture', icon: 'desk' },
  { slug: 'scholastic-dual-student-desk-and-bench', title: 'Scholastic Dual Student Desk & Bench', cat: 'School Furniture', icon: 'bench' },
  { slug: 'forum-16-seater-modular-conference-table', title: 'Forum 16-Seater Modular Conference Table', cat: 'Conference Hall', icon: 'conference' },
  { slug: 'civic-tiered-auditorium-seat-with-auto-tip-up', title: 'Civic Tiered Auditorium Seat (Auto Tip-Up)', cat: 'Auditorium Furniture', icon: 'auditorium' },
  { slug: 'linear-4-person-cluster-office-workstation', title: 'Linear 4-Person Cluster Office Workstation', cat: 'Modular Workstations', icon: 'workstation' },
  { slug: 'ergopro-high-back-mesh-executive-chair', title: 'ErgoPro High-Back Mesh Executive Chair', cat: 'Executive Chairs', icon: 'chair' },
  { slug: 'regalia-acrylic-high-gloss-modular-kitchen', title: 'Regalia Acrylic High-Gloss Modular Kitchen', cat: 'Modular Kitchens', icon: 'kitchen' },
  { slug: 'horizon-sliding-3-door-floor-to-ceiling-wardrobe', title: 'Horizon Sliding 3-Door Floor Wardrobe', cat: 'Modular Wardrobes', icon: 'wardrobe' },
];

products.forEach((p) => {
  const svg = createSvg(p.title, p.cat, 'Engineered to Order &bull; SF-STD', '#173F35', '#B58A60', p.icon);
  fs.writeFileSync(path.join(outDir, 'products', `${p.slug}.svg`), svg);
});
console.log(`Generated ${products.length} product SVGs.`);

// 3. Projects
const projects = [
  { slug: 'aurangabad-industrial-corporate-headquarters', title: 'Corporate Headquarters Installation', cat: 'Waluj MIDC, Aurangabad', icon: 'workstation' },
  { slug: 'engineering-college-academic-complex', title: 'Engineering College Academic Complex', cat: 'Pune Region, Maharashtra', icon: 'bench' },
  { slug: 'civic-convention-and-auditorium-center', title: 'Civic Convention & Auditorium Center', cat: 'Maharashtra Tenders', icon: 'auditorium' },
];

projects.forEach((pr) => {
  const svg = createSvg(pr.title, pr.cat, 'Completed Client Project', '#102F29', '#B58A60', pr.icon);
  fs.writeFileSync(path.join(outDir, 'projects', `${pr.slug}.svg`), svg);
});
console.log(`Generated ${projects.length} project SVGs.`);

// 4. Hero Visual
const heroSvg = createSvg('Modern Office & Institutional Environments', 'M/S Saptashrungi Industries', 'Direct Factory Fabrication &bull; Aurangabad & Pune', '#173F35', '#B58A60', 'desk');
fs.writeFileSync(path.join(outDir, 'general', 'hero-furniture.svg'), heroSvg);

const factorySvg = createSvg('Waluj MIDC Manufacturing Facility', 'Plot No. L-18/2, Aurangabad', 'Precision CNC Woodworking & Steel Fabrication', '#102F29', '#B58A60', 'workstation');
fs.writeFileSync(path.join(outDir, 'general', 'factory-plant.svg'), factorySvg);

console.log('All local SVG image assets successfully generated!');
