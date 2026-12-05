import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/images');

// Helper to wrap vector paths in pure, W3C compliant SVG
const wrapSVG = (id, sceneContent) => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <defs>
    <!-- Standard W3C Gaussian Blur Filters -->
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" />
    </filter>
    <filter id="softShadowLight" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" />
    </filter>
    
    <!-- Studio Lighting Backdrop -->
    <radialGradient id="studioLighting" cx="50%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="50%" stop-color="#F4EFEA" />
      <stop offset="100%" stop-color="#DDD5C7" />
    </radialGradient>
    
    <!-- Floor Plinth Gradient -->
    <linearGradient id="warmPlinth" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E5DDD0" />
      <stop offset="100%" stop-color="#C2B7A3" />
    </linearGradient>

    <!-- Metallic Accents -->
    <linearGradient id="chromeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E2E8F0" />
      <stop offset="50%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#94A3B8" />
    </linearGradient>

    <linearGradient id="woodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C99D73" />
      <stop offset="100%" stop-color="#9A6F45" />
    </linearGradient>
  </defs>

  <!-- Studio Floor and Neutral Wall Horizon -->
  <rect width="800" height="420" fill="url(#studioLighting)" />
  <rect y="420" width="800" height="140" fill="url(#warmPlinth)" />
  <line x1="0" y1="420" x2="800" y2="420" stroke="#B8AD99" stroke-width="1.5" opacity="0.7" />

  <!-- Vector Model Scene -->
  <g id="${id}">
    ${sceneContent}
  </g>
</svg>`;
};

// 1. Office / Director Desk
const getOfficeDesk = () => `
  <ellipse cx="400" cy="460" rx="280" ry="32" fill="#000" opacity="0.16" filter="url(#softShadow)" />
  <!-- Rear Modesty Panel -->
  <rect x="220" y="270" width="360" height="130" rx="4" fill="#132B25" />
  <line x1="220" y1="330" x2="580" y2="330" stroke="#0e1f1a" stroke-width="2" />
  <!-- Left Side Storage Credenza -->
  <rect x="180" y="260" width="105" height="175" rx="4" fill="#8C6239" />
  <rect x="185" y="266" width="95" height="48" rx="3" fill="#A07347" />
  <rect x="185" y="320" width="95" height="48" rx="3" fill="#A07347" />
  <rect x="185" y="374" width="95" height="54" rx="3" fill="#A07347" />
  <rect x="215" y="288" width="36" height="4" rx="2" fill="url(#chromeGrad)" />
  <rect x="215" y="342" width="36" height="4" rx="2" fill="url(#chromeGrad)" />
  <rect x="215" y="398" width="36" height="4" rx="2" fill="url(#chromeGrad)" />
  <!-- Right Supporting Post Leg -->
  <rect x="520" y="260" width="70" height="175" rx="4" fill="#132B25" />
  <rect x="530" y="270" width="50" height="155" rx="3" fill="#1D3E35" />
  <!-- Beveled Wood Desk Top -->
  <polygon points="140,260 660,260 620,210 180,210" fill="url(#woodGrad)" />
  <polygon points="260,255 540,255 520,225 280,225" fill="#173F35" opacity="0.9" />
  <polygon points="140,260 660,260 660,275 140,275" fill="#8C6239" />
  <!-- Wire Grommet -->
  <ellipse cx="560" cy="230" rx="10" ry="4" fill="#CBD5E1" stroke="#64748B" stroke-width="1" />
  <ellipse cx="560" cy="230" rx="5" ry="2" fill="#1E293B" />
  <!-- Ultra-thin Laptop -->
  <polygon points="360,245 440,245 435,235 365,235" fill="url(#chromeGrad)" />
  <polygon points="365,235 435,235 430,195 370,195" fill="#0F172A" stroke="#94A3B8" stroke-width="1.5" />
  <rect x="373" y="198" width="54" height="34" fill="#38BDF8" opacity="0.3" />
  <!-- Chair Silhouette Behind Desk -->
  <ellipse cx="400" cy="155" rx="42" ry="50" fill="#173F35" />
  <ellipse cx="400" cy="100" rx="26" ry="14" fill="#102F29" />
  <path d="M 370,140 Q 400,150 430,140" stroke="#B58A60" stroke-width="3" fill="none" />
`;

// 2. School Furniture / Dual Student Bench
const getSchoolBench = () => `
  <ellipse cx="400" cy="460" rx="270" ry="28" fill="#000" opacity="0.15" filter="url(#softShadow)" />
  <!-- Steel Tubular Frame -->
  <path d="M 220,440 L 220,240 L 250,220 L 550,220 L 580,240 L 580,440" fill="none" stroke="#173F35" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
  <line x1="220" y1="360" x2="580" y2="360" stroke="#173F35" stroke-width="10" />
  <!-- Book Storage Wire Rack -->
  <rect x="240" y="260" width="320" height="40" rx="4" fill="#102F29" opacity="0.8" />
  <line x1="250" y1="280" x2="550" y2="280" stroke="#B58A60" stroke-width="2" stroke-dasharray="6,4" />
  <!-- Wooden Desk Top -->
  <polygon points="170,250 630,250 590,190 210,190" fill="url(#woodGrad)" />
  <polygon points="170,250 630,250 630,265 170,265" fill="#8C6239" />
  <line x1="260" y1="205" x2="540" y2="205" stroke="#7A5229" stroke-width="3" stroke-linecap="round" />
  <!-- Dual Seat Bench -->
  <polygon points="190,380 610,380 580,330 220,330" fill="url(#woodGrad)" />
  <polygon points="190,380 610,380 610,392 190,392" fill="#8C6239" />
  <!-- Ergonomic Curved Backrest -->
  <polygon points="200,310 600,310 590,270 210,270" fill="url(#woodGrad)" />
  <polygon points="200,310 600,310 600,318 200,318" fill="#8C6239" />
  <!-- Rubber Buffer Feet -->
  <rect x="210" y="435" width="20" height="12" rx="3" fill="#252925" />
  <rect x="570" y="435" width="20" height="12" rx="3" fill="#252925" />
`;

// 3. Conference / Boardroom Table
const getConferenceTable = () => `
  <ellipse cx="400" cy="460" rx="320" ry="35" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- 2 Heavy Pillar Pedestals -->
  <rect x="250" y="270" width="60" height="150" rx="6" fill="#102F29" />
  <rect x="490" y="270" width="60" height="150" rx="6" fill="#102F29" />
  <polygon points="215,420 345,420 355,432 205,432" fill="#173F35" />
  <polygon points="455,420 585,420 595,432 445,432" fill="#173F35" />
  <!-- Distant Conference Chairs -->
  <ellipse cx="280" cy="180" rx="22" ry="26" fill="#173F35" opacity="0.75" />
  <ellipse cx="400" cy="175" rx="22" ry="26" fill="#173F35" opacity="0.85" />
  <ellipse cx="520" cy="180" rx="22" ry="26" fill="#173F35" opacity="0.75" />
  <!-- Boat Shaped Conference Surface -->
  <ellipse cx="400" cy="270" rx="280" ry="85" fill="#B58A60" />
  <ellipse cx="400" cy="270" rx="265" ry="75" fill="url(#woodGrad)" />
  <path d="M 120,270 C 120,320 680,320 680,270 L 680,288 C 680,338 120,338 120,288 Z" fill="#8C6239" />
  <!-- Central Connectivity Pop-up Box -->
  <ellipse cx="400" cy="270" rx="140" ry="24" fill="#102F29" />
  <rect x="310" y="264" width="30" height="12" rx="2" fill="url(#chromeGrad)" />
  <rect x="385" y="264" width="30" height="12" rx="2" fill="url(#chromeGrad)" />
  <rect x="460" y="264" width="30" height="12" rx="2" fill="url(#chromeGrad)" />
  <circle cx="325" cy="270" r="2" fill="#10B981" />
  <circle cx="400" cy="270" r="2" fill="#10B981" />
  <circle cx="475" cy="270" r="2" fill="#10B981" />
`;

// 4. Auditorium Chairs / Stepped Cinema Seating
const getAuditoriumChairs = () => `
  <ellipse cx="400" cy="460" rx="290" ry="30" fill="#000" opacity="0.16" filter="url(#softShadow)" />
  <!-- Chair 1 -->
  <g transform="translate(190, 130)">
    <rect x="20" y="50" width="85" height="135" rx="14" fill="#173F35" />
    <path d="M 25,65 Q 62,45 100,65" stroke="#B58A60" stroke-width="4" fill="none" />
    <rect x="22" y="165" width="81" height="42" rx="10" fill="#102F29" />
    <rect x="55" y="200" width="15" height="130" fill="#252925" />
    <polygon points="30,325 95,325 100,335 25,335" fill="#173F35" />
    <rect x="10" y="130" width="15" height="65" rx="5" fill="#252925" />
    <rect x="8" y="125" width="19" height="12" rx="4" fill="#8C6239" />
  </g>
  <!-- Chair 2 (Tablet Extended) -->
  <g transform="translate(340, 130)">
    <rect x="20" y="50" width="85" height="135" rx="14" fill="#173F35" />
    <path d="M 25,65 Q 62,45 100,65" stroke="#B58A60" stroke-width="4" fill="none" />
    <rect x="22" y="165" width="81" height="42" rx="10" fill="#102F29" />
    <rect x="55" y="200" width="15" height="130" fill="#252925" />
    <polygon points="30,325 95,325 100,335 25,335" fill="#173F35" />
    <rect x="10" y="130" width="15" height="65" rx="5" fill="#252925" />
    <rect x="8" y="125" width="19" height="12" rx="4" fill="#8C6239" />
    <polygon points="85,130 150,110 145,95 80,115" fill="#F8F6F1" stroke="#CBD5E1" stroke-width="1.5" />
  </g>
  <!-- Chair 3 -->
  <g transform="translate(490, 130)">
    <rect x="20" y="50" width="85" height="135" rx="14" fill="#173F35" />
    <path d="M 25,65 Q 62,45 100,65" stroke="#B58A60" stroke-width="4" fill="none" />
    <rect x="22" y="165" width="81" height="42" rx="10" fill="#102F29" />
    <rect x="55" y="200" width="15" height="130" fill="#252925" />
    <polygon points="30,325 95,325 100,335 25,335" fill="#173F35" />
    <rect x="100" y="130" width="15" height="65" rx="5" fill="#252925" />
    <rect x="98" y="125" width="19" height="12" rx="4" fill="#8C6239" />
  </g>
`;

// 5. Modular Workstations / Cluster
const getWorkstations = () => `
  <ellipse cx="400" cy="460" rx="300" ry="30" fill="#000" opacity="0.16" filter="url(#softShadow)" />
  <!-- Center Acoustic Partition -->
  <rect x="180" y="160" width="440" height="110" rx="6" fill="#173F35" />
  <rect x="195" y="175" width="410" height="80" rx="4" fill="#235A4D" />
  <line x1="180" y1="215" x2="620" y2="215" stroke="url(#chromeGrad)" stroke-width="3" />
  <line x1="400" y1="160" x2="400" y2="270" stroke="#102F29" stroke-width="4" />
  <!-- Left Worktop -->
  <polygon points="160,270 395,270 380,340 130,340" fill="#F8F6F1" />
  <polygon points="160,270 395,270 395,285 160,285" fill="#E2E8F0" />
  <!-- Right Worktop -->
  <polygon points="405,270 640,270 670,340 420,340" fill="#F8F6F1" />
  <polygon points="405,270 640,270 640,285 405,285" fill="#E2E8F0" />
  <!-- Steel Loop Legs -->
  <path d="M 150,285 L 130,440 L 155,440 L 175,285" fill="#173F35" />
  <path d="M 390,285 L 390,440 L 410,440 L 410,285" fill="#173F35" />
  <path d="M 645,285 L 670,440 L 645,440 L 620,285" fill="#173F35" />
  <!-- Under-Desk Pedestals -->
  <rect x="200" y="320" width="70" height="90" rx="4" fill="url(#woodGrad)" />
  <line x1="215" y1="345" x2="255" y2="345" stroke="#fff" stroke-width="2" />
  <line x1="215" y1="375" x2="255" y2="375" stroke="#fff" stroke-width="2" />
  <rect x="530" y="320" width="70" height="90" rx="4" fill="url(#woodGrad)" />
  <line x1="545" y1="345" x2="585" y2="345" stroke="#fff" stroke-width="2" />
  <line x1="545" y1="375" x2="585" y2="375" stroke="#fff" stroke-width="2" />
  <!-- Monitors -->
  <rect x="240" y="210" width="60" height="40" rx="2" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5" />
  <rect x="500" y="210" width="60" height="40" rx="2" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5" />
`;

// 6. Ergonomic Executive Chairs
const getExecutiveChair = () => `
  <ellipse cx="400" cy="460" rx="190" ry="22" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Contoured Headrest -->
  <ellipse cx="400" cy="95" rx="36" ry="16" fill="#173F35" />
  <path d="M 395,110 L 400,130 L 405,110" stroke="#252925" stroke-width="4" />
  <!-- Aerodynamic Mesh Backrest -->
  <path d="M 350,130 Q 400,120 450,130 L 460,250 Q 400,265 340,250 Z" fill="#1E3E34" />
  <path d="M 355,138 Q 400,128 445,138 L 452,242 Q 400,255 348,242 Z" fill="#173F35" opacity="0.85" />
  <!-- Lumbar Arch -->
  <path d="M 345,210 Q 400,225 455,210" stroke="#B58A60" stroke-width="7" stroke-linecap="round" fill="none" />
  <!-- Cushion Seat -->
  <path d="M 330,260 Q 400,275 470,260 L 480,295 Q 400,312 320,295 Z" fill="#102F29" />
  <!-- 3D Armrests -->
  <path d="M 315,220 L 315,260 L 325,260" stroke="#252925" stroke-width="8" stroke-linecap="round" fill="none" />
  <rect x="300" y="215" width="30" height="10" rx="4" fill="#8C6239" />
  <path d="M 485,220 L 485,260 L 475,260" stroke="#252925" stroke-width="8" stroke-linecap="round" fill="none" />
  <rect x="470" y="215" width="30" height="10" rx="4" fill="#8C6239" />
  <!-- Gas Lift and 5-Star Base -->
  <rect x="393" y="305" width="14" height="65" fill="#1E293B" />
  <rect x="388" y="315" width="24" height="15" rx="3" fill="#0F172A" />
  <line x1="400" y1="365" x2="330" y2="425" stroke="#102F29" stroke-width="12" stroke-linecap="round" />
  <line x1="400" y1="365" x2="470" y2="425" stroke="#102F29" stroke-width="12" stroke-linecap="round" />
  <line x1="400" y1="365" x2="400" y2="445" stroke="#102F29" stroke-width="12" stroke-linecap="round" />
  <line x1="400" y1="365" x2="350" y2="385" stroke="#102F29" stroke-width="10" stroke-linecap="round" />
  <line x1="400" y1="365" x2="450" y2="385" stroke="#102F29" stroke-width="10" stroke-linecap="round" />
  <circle cx="330" cy="432" r="8" fill="#B58A60" />
  <circle cx="470" cy="432" r="8" fill="#B58A60" />
  <circle cx="400" cy="452" r="8" fill="#B58A60" />
`;

// 7. Modular Kitchens
const getKitchen = () => `
  <ellipse cx="400" cy="470" rx="310" ry="24" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Upper Acrylic Cabinets -->
  <rect x="150" y="80" width="500" height="110" rx="4" fill="#173F35" />
  <line x1="275" y1="80" x2="275" y2="190" stroke="#0E231E" stroke-width="3" />
  <line x1="400" y1="80" x2="400" y2="190" stroke="#0E231E" stroke-width="3" />
  <line x1="525" y1="80" x2="525" y2="190" stroke="#0E231E" stroke-width="3" />
  <rect x="150" y="185" width="500" height="5" fill="#FDE047" opacity="0.6" filter="url(#softShadowLight)" />
  <!-- Backsplash Tile -->
  <rect x="150" y="190" width="500" height="95" fill="#EAE2D7" />
  <line x1="150" y1="237" x2="650" y2="237" stroke="#D4B896" stroke-width="1.5" />
  <!-- Quartz Surface -->
  <rect x="135" y="285" width="530" height="20" rx="3" fill="#1E293B" />
  <!-- Hob and Chimney -->
  <rect x="360" y="287" width="80" height="6" rx="1" fill="#020617" />
  <polygon points="370,80 430,80 445,160 355,160" fill="url(#chromeGrad)" opacity="0.9" />
  <!-- Base Cabinets -->
  <rect x="150" y="305" width="500" height="150" rx="4" fill="url(#woodGrad)" />
  <line x1="275" y1="305" x2="275" y2="455" stroke="#8C6239" stroke-width="3" />
  <line x1="400" y1="305" x2="400" y2="455" stroke="#8C6239" stroke-width="3" />
  <line x1="525" y1="305" x2="525" y2="455" stroke="#8C6239" stroke-width="3" />
  <!-- J-Profile Handles -->
  <line x1="175" y1="325" x2="250" y2="325" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
  <line x1="300" y1="325" x2="375" y2="325" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
  <line x1="425" y1="325" x2="500" y2="325" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
  <line x1="550" y1="325" x2="625" y2="325" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
  <rect x="150" y="445" width="500" height="15" fill="#173F35" />
`;

// 8. Modular Wardrobes
const getWardrobe = () => `
  <ellipse cx="400" cy="470" rx="270" ry="22" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Outer Box Frame -->
  <rect x="170" y="70" width="460" height="390" rx="6" fill="#102F29" />
  <!-- Door 1 Wood -->
  <rect x="180" y="80" width="140" height="370" rx="3" fill="url(#woodGrad)" />
  <line x1="305" y1="120" x2="305" y2="380" stroke="#102F29" stroke-width="5" stroke-linecap="round" />
  <!-- Door 2 Mirror -->
  <rect x="325" y="80" width="150" height="370" rx="3" fill="#E2E8F0" />
  <rect x="335" y="90" width="130" height="350" rx="2" fill="#F8FAFC" opacity="0.9" />
  <polygon points="340,90 380,90 360,440 340,440" fill="#fff" opacity="0.4" />
  <line x1="465" y1="120" x2="465" y2="380" stroke="#102F29" stroke-width="5" stroke-linecap="round" />
  <!-- Door 3 Wood -->
  <rect x="480" y="80" width="140" height="370" rx="3" fill="url(#woodGrad)" />
  <line x1="495" y1="120" x2="495" y2="380" stroke="#102F29" stroke-width="5" stroke-linecap="round" />
  <!-- Aluminum Track -->
  <rect x="170" y="70" width="460" height="15" fill="#1E293B" />
  <line x1="170" y1="77" x2="630" y2="77" stroke="#B58A60" stroke-width="2" />
`;

// 9. Bedroom Furniture
const getBedroom = () => `
  <ellipse cx="400" cy="460" rx="290" ry="30" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Fluted Acoustic Headboard -->
  <rect x="180" y="110" width="440" height="160" rx="10" fill="#173F35" />
  <line x1="224" y1="110" x2="224" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="268" y1="110" x2="268" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="312" y1="110" x2="312" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="356" y1="110" x2="356" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="400" y1="110" x2="400" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="444" y1="110" x2="444" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="488" y1="110" x2="488" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="532" y1="110" x2="532" y2="270" stroke="#0E231E" stroke-width="3" />
  <line x1="576" y1="110" x2="576" y2="270" stroke="#0E231E" stroke-width="3" />
  <!-- Floating Nightstands -->
  <rect x="110" y="290" width="60" height="90" rx="4" fill="url(#woodGrad)" />
  <line x1="120" y1="330" x2="160" y2="330" stroke="#fff" stroke-width="2" />
  <rect x="630" y="290" width="60" height="90" rx="4" fill="url(#woodGrad)" />
  <line x1="640" y1="330" x2="680" y2="330" stroke="#fff" stroke-width="2" />
  <!-- Mattress Bed Base -->
  <polygon points="180,260 620,260 590,420 210,420" fill="#FFFFFF" />
  <polygon points="180,260 620,260 610,290 190,290" fill="url(#woodGrad)" />
  <!-- Pillows and Throw Blanket -->
  <ellipse cx="280" cy="280" rx="55" ry="18" fill="#EAE2D7" />
  <ellipse cx="520" cy="280" rx="55" ry="18" fill="#EAE2D7" />
  <polygon points="200,340 600,340 585,420 215,420" fill="#173F35" />
`;

// 10. Cafeteria and Library Chairs
const getCafeteriaChairs = () => `
  <ellipse cx="400" cy="460" rx="250" ry="24" fill="#000" opacity="0.16" filter="url(#softShadow)" />
  <!-- Center Round Table -->
  <rect x="385" y="280" width="30" height="150" fill="url(#chromeGrad)" />
  <ellipse cx="400" cy="430" rx="60" ry="15" fill="#1E293B" />
  <ellipse cx="400" cy="280" rx="140" ry="35" fill="url(#woodGrad)" />
  <!-- Left Chair -->
  <g transform="translate(180, 200)">
    <path d="M 50,40 Q 80,30 90,70 L 80,140 Q 60,150 40,140 Z" fill="#173F35" />
    <path d="M 45,140 L 25,240 M 80,140 L 95,240" stroke="url(#chromeGrad)" stroke-width="6" stroke-linecap="round" />
  </g>
  <!-- Right Chair -->
  <g transform="translate(480, 200)">
    <path d="M 90,40 Q 60,30 50,70 L 60,140 Q 80,150 100,140 Z" fill="#B58A60" />
    <path d="M 55,140 L 40,240 M 95,140 L 115,240" stroke="url(#chromeGrad)" stroke-width="6" stroke-linecap="round" />
  </g>
`;

// 11. Kids Room Furniture
const getKidsFurniture = () => `
  <ellipse cx="400" cy="460" rx="260" ry="26" fill="#000" opacity="0.16" filter="url(#softShadow)" />
  <!-- Study Desk with Book Hutch -->
  <rect x="220" y="140" width="360" height="160" rx="8" fill="#173F35" />
  <rect x="240" y="160" width="140" height="120" rx="4" fill="#F8F6F1" />
  <rect x="400" y="160" width="160" height="50" rx="4" fill="url(#woodGrad)" />
  <rect x="400" y="225" width="160" height="55" rx="4" fill="#EAE2D7" />
  <!-- Writing Desk Top -->
  <polygon points="180,300 620,300 590,360 210,360" fill="url(#woodGrad)" />
  <polygon points="180,300 620,300 620,315 180,315" fill="#8C6239" />
  <!-- Wooden Tapered Legs -->
  <polygon points="210,315 200,445 220,445 230,315" fill="#173F35" />
  <polygon points="590,315 600,445 580,445 570,315" fill="#173F35" />
  <!-- Fun Pastel Ergonomic Stool -->
  <ellipse cx="400" cy="380" rx="45" ry="14" fill="#B58A60" />
  <path d="M 370,380 L 350,445 M 430,380 L 450,445" stroke="#102F29" stroke-width="8" stroke-linecap="round" />
`;

// 12. Other Seating Solutions / Reception Lounge Sofa
const getLoungeSofa = () => `
  <ellipse cx="400" cy="460" rx="280" ry="28" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Emerald Green Low-Profile Lounge Sofa -->
  <rect x="180" y="220" width="440" height="140" rx="14" fill="#173F35" />
  <!-- Backrest cushions -->
  <rect x="195" y="235" width="195" height="110" rx="10" fill="#205246" />
  <rect x="410" y="235" width="195" height="110" rx="10" fill="#205246" />
  <!-- Deep Seat Cushions -->
  <rect x="170" y="320" width="460" height="60" rx="10" fill="#13362E" />
  <!-- Solid Oak Base Plinth and Peg Legs -->
  <rect x="175" y="375" width="450" height="16" rx="4" fill="url(#woodGrad)" />
  <polygon points="210,391 195,445 215,445 230,391" fill="url(#woodGrad)" />
  <polygon points="590,391 605,445 585,445 570,391" fill="url(#woodGrad)" />
  <polygon points="390,391 385,445 405,445 410,391" fill="url(#woodGrad)" />
`;

// 13. High-Tech Factory Plant / Manufacturing Scene
const getFactoryPlant = () => `
  <ellipse cx="400" cy="460" rx="340" ry="32" fill="#000" opacity="0.18" filter="url(#softShadow)" />
  <!-- Industrial Plant Structure -->
  <rect x="120" y="100" width="560" height="340" rx="6" fill="#173F35" />
  <!-- Overhead Gantry Crane Rail -->
  <line x1="120" y1="140" x2="680" y2="140" stroke="#F59E0B" stroke-width="8" />
  <line x1="120" y1="148" x2="680" y2="148" stroke="#102F29" stroke-width="3" />
  <!-- Automated CNC Beam Saw and Edge Bander Line -->
  <rect x="160" y="240" width="480" height="120" rx="6" fill="#1E293B" />
  <rect x="180" y="260" width="200" height="70" rx="4" fill="#334155" />
  <rect x="420" y="260" width="200" height="70" rx="4" fill="#334155" />
  <!-- Precision Digital Control Panel Screen -->
  <rect x="190" y="270" width="60" height="40" rx="3" fill="#0284C7" />
  <line x1="200" y1="280" x2="240" y2="280" stroke="#FFFFFF" stroke-width="2" />
  <line x1="200" y1="290" x2="230" y2="290" stroke="#FFFFFF" stroke-width="2" />
  <!-- Rollers and Conveyor Bed -->
  <line x1="160" y1="360" x2="640" y2="360" stroke="url(#chromeGrad)" stroke-width="12" />
  <circle cx="200" cy="360" r="10" fill="#94A3B8" />
  <circle cx="280" cy="360" r="10" fill="#94A3B8" />
  <circle cx="360" cy="360" r="10" fill="#94A3B8" />
  <circle cx="440" cy="360" r="10" fill="#94A3B8" />
  <circle cx="520" cy="360" r="10" fill="#94A3B8" />
  <circle cx="600" cy="360" r="10" fill="#94A3B8" />
  <!-- Heavy Base Floor Mounts -->
  <rect x="220" y="370" width="40" height="70" fill="#0F172A" />
  <rect x="540" y="370" width="40" height="70" fill="#0F172A" />
`;

// Map of slug to vector renderer
const categoryMap = {
  'office-furniture': { id: 'office-desk-scene', fn: getOfficeDesk },
  'school-furniture': { id: 'school-bench-scene', fn: getSchoolBench },
  'conference-furniture': { id: 'conference-table-scene', fn: getConferenceTable },
  'auditorium-furniture': { id: 'auditorium-scene', fn: getAuditoriumChairs },
  'modular-workstations': { id: 'workstation-scene', fn: getWorkstations },
  'executive-chairs': { id: 'executive-chair-scene', fn: getExecutiveChair },
  'modular-kitchens': { id: 'kitchen-scene', fn: getKitchen },
  'modular-wardrobes': { id: 'wardrobe-scene', fn: getWardrobe },
  'bedroom-furniture': { id: 'bedroom-scene', fn: getBedroom },
  'cafeteria-library-chairs': { id: 'cafeteria-scene', fn: getCafeteriaChairs },
  'kids-room-furniture': { id: 'kids-scene', fn: getKidsFurniture },
  'other-seating-solutions': { id: 'lounge-scene', fn: getLoungeSofa }
};

const productMap = {
  'apex-executive-director-desk-system': { id: 'apex-desk', fn: getOfficeDesk },
  'scholastic-dual-student-desk-and-bench': { id: 'scholastic-bench', fn: getSchoolBench },
  'forum-16-seater-modular-conference-table': { id: 'forum-table', fn: getConferenceTable },
  'civic-tiered-auditorium-seat-with-auto-tip-up': { id: 'civic-chair', fn: getAuditoriumChairs },
  'linear-4-person-cluster-office-workstation': { id: 'linear-workstation', fn: getWorkstations },
  'ergopro-high-back-mesh-executive-chair': { id: 'ergopro-chair', fn: getExecutiveChair },
  'regalia-acrylic-high-gloss-modular-kitchen': { id: 'regalia-kitchen', fn: getKitchen },
  'horizon-sliding-3-door-floor-to-ceiling-wardrobe': { id: 'horizon-wardrobe', fn: getWardrobe }
};

const projectMap = {
  'aurangabad-industrial-corporate-headquarters': { id: 'aurangabad-project', fn: getWorkstations },
  'engineering-college-academic-complex': { id: 'college-project', fn: getSchoolBench },
  'civic-convention-and-auditorium-center': { id: 'convention-project', fn: getAuditoriumChairs }
};

// Generate Categories
Object.entries(categoryMap).forEach(([slug, info]) => {
  const content = wrapSVG(info.id, info.fn());
  fs.writeFileSync(path.join(outDir, 'categories', `${slug}.svg`), content);
});
console.log(`Generated ${Object.keys(categoryMap).length} categories.`);

// Generate Products
Object.entries(productMap).forEach(([slug, info]) => {
  const content = wrapSVG(info.id, info.fn());
  fs.writeFileSync(path.join(outDir, 'products', `${slug}.svg`), content);
});
console.log(`Generated ${Object.keys(productMap).length} products.`);

// Generate Projects
Object.entries(projectMap).forEach(([slug, info]) => {
  const content = wrapSVG(info.id, info.fn());
  fs.writeFileSync(path.join(outDir, 'projects', `${slug}.svg`), content);
});
console.log(`Generated ${Object.keys(projectMap).length} projects.`);

// Generate General Assets
fs.writeFileSync(path.join(outDir, 'general', 'hero-furniture.svg'), wrapSVG('hero-scene', getOfficeDesk()));
fs.writeFileSync(path.join(outDir, 'general', 'factory-plant.svg'), wrapSVG('factory-scene', getFactoryPlant()));
console.log('Generated general assets (hero & factory plant).');

console.log('ALL realistic vector SVG assets generated successfully!');
