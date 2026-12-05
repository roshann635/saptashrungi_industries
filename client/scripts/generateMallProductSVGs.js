import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/images/products');
fs.mkdirSync(outDir, { recursive: true });

const wrapSvg = (id, inner) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <defs>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" />
    </filter>
    <radialGradient id="studioLighting" cx="50%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FCFBF8" />
      <stop offset="55%" stop-color="#F2EEE6" />
      <stop offset="100%" stop-color="#E4DFD6" />
    </radialGradient>
    <linearGradient id="warmPlinth" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#EAE4D9" />
      <stop offset="100%" stop-color="#CCC4B5" />
    </linearGradient>
    <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D4AA6E" />
      <stop offset="50%" stop-color="#B88644" />
      <stop offset="100%" stop-color="#8A612C" />
    </linearGradient>
    <linearGradient id="woodTeak" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#B98756" />
      <stop offset="100%" stop-color="#7E5530" />
    </linearGradient>
    <linearGradient id="woodWalnut" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#76533B" />
      <stop offset="100%" stop-color="#452D1E" />
    </linearGradient>
    <linearGradient id="steelGrey" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7A7872" />
      <stop offset="100%" stop-color="#4A4843" />
    </linearGradient>
  </defs>
  <rect width="800" height="420" fill="url(#studioLighting)" />
  <rect y="420" width="800" height="140" fill="url(#warmPlinth)" />
  <line x1="0" y1="420" x2="800" y2="420" stroke="#C7BCAE" stroke-width="1.5" opacity="0.7" />
  <g id="${id}">
    ${inner}
  </g>
</svg>
`;

const ASSETS = {
  'deccan-royal-l-shape-teak-velvet-sofa.svg': wrapSvg('deccan-sofa', `
    <ellipse cx="400" cy="445" rx="285" ry="28" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <!-- Teak Plinth Base and Legs -->
    <rect x="135" y="388" width="530" height="24" rx="4" fill="url(#woodTeak)" />
    <rect x="148" y="410" width="20" height="26" rx="3" fill="#5B3D22" />
    <rect x="295" y="410" width="20" height="26" rx="3" fill="#5B3D22" />
    <rect x="632" y="410" width="20" height="26" rx="3" fill="#5B3D22" />
    <rect x="140" y="210" width="520" height="125" rx="18" fill="#173F35" />
    <rect x="135" y="310" width="195" height="82" rx="12" fill="#1D4B3F" />
    <rect x="142" y="315" width="182" height="58" rx="10" fill="#235749" />
    <rect x="336" y="302" width="154" height="86" rx="10" fill="#1E4D41" />
    <rect x="496" y="302" width="154" height="86" rx="10" fill="#1E4D41" />
    <rect x="155" y="220" width="158" height="88" rx="12" fill="#235749" />
    <rect x="322" y="220" width="158" height="88" rx="12" fill="#235749" />
    <rect x="489" y="220" width="158" height="88" rx="12" fill="#235749" />
    <rect x="122" y="250" width="38" height="138" rx="12" fill="#14362D" />
    <rect x="640" y="250" width="38" height="138" rx="12" fill="#14362D" />
    <rect x="180" y="255" width="60" height="54" rx="10" fill="#D4AA6E" opacity="0.92" transform="rotate(-6 210 282)" />
    <rect x="555" y="255" width="60" height="54" rx="10" fill="#B88644" opacity="0.92" transform="rotate(7 585 282)" />
  `),

  'aurangabad-walnut-travertine-coffee-table.svg': wrapSvg('coffee-table', `
    <ellipse cx="400" cy="442" rx="220" ry="26" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <rect x="235" y="290" width="105" height="142" rx="14" fill="url(#woodWalnut)" />
    <rect x="460" y="290" width="105" height="142" rx="14" fill="url(#woodWalnut)" />
    <rect x="335" y="365" width="130" height="8" rx="4" fill="url(#brassGrad)" />
    <!-- Oval Walnut Apron and Travertine Top -->
    <ellipse cx="400" cy="285" rx="245" ry="44" fill="url(#woodWalnut)" />
    <ellipse cx="400" cy="272" rx="238" ry="40" fill="#EFEAE0" stroke="#D7CEBF" stroke-width="3" />
    <ellipse cx="345" cy="264" rx="34" ry="10" fill="#B88644" />
    <rect x="420" y="255" width="84" height="14" rx="2" fill="#1C1B19" />
  `),

  'sahyadri-brass-cognac-lounge-chair.svg': wrapSvg('lounge-chair', `
    <ellipse cx="400" cy="450" rx="165" ry="22" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <line x1="265" y1="255" x2="245" y2="432" stroke="url(#brassGrad)" stroke-width="11" stroke-linecap="round" />
    <line x1="535" y1="255" x2="555" y2="432" stroke="url(#brassGrad)" stroke-width="11" stroke-linecap="round" />
    <line x1="290" y1="320" x2="295" y2="425" stroke="#8A612C" stroke-width="8" stroke-linecap="round" />
    <line x1="510" y1="320" x2="505" y2="425" stroke="#8A612C" stroke-width="8" stroke-linecap="round" />
    <path d="M 285,145 Q 400,130 515,145 L 495,305 Q 400,318 305,305 Z" fill="#9E5734" />
    <path d="M 302,162 Q 400,150 498,162 L 484,292 Q 400,302 316,292 Z" fill="#B2653E" />
    <rect x="275" y="295" width="250" height="58" rx="16" fill="#8C4B2B" />
    <rect x="282" y="288" width="236" height="44" rx="14" fill="#AE613A" />
    <rect x="242" y="242" width="70" height="16" rx="7" fill="#7D4124" />
    <rect x="488" y="242" width="70" height="16" rx="7" fill="#7D4124" />
  `),

  'heritage-8-seater-sheesham-dining-ensemble.svg': wrapSvg('dining-set', `
    <ellipse cx="400" cy="448" rx="285" ry="26" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <rect x="220" y="190" width="64" height="110" rx="8" fill="#DED5C5" />
    <rect x="368" y="190" width="64" height="110" rx="8" fill="#DED5C5" />
    <rect x="516" y="190" width="64" height="110" rx="8" fill="#DED5C5" />
    <rect x="195" y="285" width="22" height="145" rx="3" fill="url(#woodWalnut)" />
    <rect x="583" y="285" width="22" height="145" rx="3" fill="url(#woodWalnut)" />
    <rect x="165" y="265" width="470" height="26" rx="4" fill="url(#woodTeak)" />
    <rect x="172" y="255" width="456" height="14" rx="3" fill="#9E6F45" />
    <rect x="215" y="275" width="68" height="86" rx="10" fill="#ECE6DA" stroke="#D4C9B7" stroke-width="2" />
    <rect x="215" y="352" width="68" height="20" rx="4" fill="#DDD4C3" />
    <line x1="226" y1="372" x2="222" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
    <line x1="272" y1="372" x2="276" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
    <rect x="366" y="275" width="68" height="86" rx="10" fill="#ECE6DA" stroke="#D4C9B7" stroke-width="2" />
    <rect x="366" y="352" width="68" height="20" rx="4" fill="#DDD4C3" />
    <line x1="377" y1="372" x2="373" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
    <line x1="423" y1="372" x2="427" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
    <rect x="517" y="275" width="68" height="86" rx="10" fill="#ECE6DA" stroke="#D4C9B7" stroke-width="2" />
    <rect x="517" y="352" width="68" height="20" rx="4" fill="#DDD4C3" />
    <line x1="528" y1="372" x2="524" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
    <line x1="574" y1="372" x2="578" y2="438" stroke="#533825" stroke-width="7" stroke-linecap="round" />
  `),

  'veranda-glass-walnut-crockery-unit.svg': wrapSvg('crockery-unit', `
    <ellipse cx="400" cy="452" rx="220" ry="22" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <rect x="210" y="95" width="380" height="335" rx="6" fill="url(#woodWalnut)" />
    <rect x="225" y="112" width="166" height="200" rx="3" fill="#4E3524" />
    <rect x="409" y="112" width="166" height="200" rx="3" fill="#4E3524" />
    <rect x="230" y="116" width="156" height="5" fill="#F2D091" />
    <rect x="414" y="116" width="156" height="5" fill="#F2D091" />
    <rect x="225" y="178" width="166" height="6" fill="#8C6239" />
    <rect x="225" y="246" width="166" height="6" fill="#8C6239" />
    <rect x="409" y="178" width="166" height="6" fill="#8C6239" />
    <rect x="409" y="246" width="166" height="6" fill="#8C6239" />
    <!-- Plates and Glassware silhouettes -->
    <circle cx="280" cy="152" r="18" fill="#F6F4EF" opacity="0.9" />
    <circle cx="335" cy="154" r="16" fill="#E4DFD6" opacity="0.85" />
    <rect x="455" y="142" width="24" height="34" rx="6" fill="#FCFBF8" opacity="0.8" />
    <rect x="498" y="148" width="30" height="28" rx="4" fill="#D4AA6E" opacity="0.85" />
    <rect x="225" y="112" width="166" height="200" rx="3" fill="#FCFBF8" opacity="0.14" stroke="#B88644" stroke-width="2" />
    <rect x="409" y="112" width="166" height="200" rx="3" fill="#FCFBF8" opacity="0.14" stroke="#B88644" stroke-width="2" />
    <!-- Lower Closed Drawers and Doors -->
    <rect x="225" y="324" width="166" height="90" rx="3" fill="#5D3E2B" />
    <rect x="409" y="324" width="166" height="90" rx="3" fill="#5D3E2B" />
    <rect x="374" y="346" width="6" height="34" rx="3" fill="url(#brassGrad)" />
    <rect x="420" y="346" width="6" height="34" rx="3" fill="url(#brassGrad)" />
    <rect x="224" y="428" width="14" height="16" fill="#2A1B12" />
    <rect x="562" y="428" width="14" height="16" fill="#2A1B12" />
  `),

  'bistro-brass-walnut-bar-stool-set.svg': wrapSvg('bar-stools', `
    <ellipse cx="290" cy="448" rx="85" ry="16" fill="#1C1B19" opacity="0.16" filter="url(#softShadow)" />
    <ellipse cx="510" cy="448" rx="85" ry="16" fill="#1C1B19" opacity="0.16" filter="url(#softShadow)" />
    <rect x="283" y="280" width="14" height="150" fill="url(#brassGrad)" />
    <ellipse cx="290" cy="432" rx="68" ry="12" fill="url(#brassGrad)" />
    <rect x="248" y="365" width="84" height="8" rx="4" fill="#8A612C" />
    <rect x="236" y="248" width="108" height="32" rx="14" fill="#63422D" />
    <path d="M 244,195 Q 290,185 336,195 L 332,248 L 248,248 Z" fill="url(#woodWalnut)" />
    <rect x="503" y="280" width="14" height="150" fill="url(#brassGrad)" />
    <ellipse cx="510" cy="432" rx="68" ry="12" fill="url(#brassGrad)" />
    <rect x="468" y="365" width="84" height="8" rx="4" fill="#8A612C" />
    <rect x="456" y="248" width="108" height="32" rx="14" fill="#63422D" />
    <path d="M 464,195 Q 510,185 556,195 L 552,248 L 468,248 Z" fill="url(#woodWalnut)" />
  `),

  'ellora-king-teak-hydraulic-storage-bed.svg': wrapSvg('king-bed', `
    <ellipse cx="400" cy="448" rx="275" ry="26" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <rect x="115" y="310" width="85" height="52" rx="5" fill="url(#woodWalnut)" />
    <rect x="600" y="310" width="85" height="52" rx="5" fill="url(#woodWalnut)" />
    <rect x="215" y="135" width="370" height="175" rx="14" fill="#DDD4C3" stroke="#C5B9A4" stroke-width="3" />
    <line x1="400" y1="145" x2="400" y2="280" stroke="#C7BCA8" stroke-width="2" />
    <rect x="200" y="340" width="400" height="72" rx="6" fill="url(#woodTeak)" />
    <rect x="225" y="410" width="350" height="24" rx="4" fill="#5D3E25" />
    <!-- Mattress and Layered Bedding -->
    <rect x="218" y="275" width="364" height="70" rx="10" fill="#FCFBF8" stroke="#E4DFD6" stroke-width="2" />
    <rect x="218" y="305" width="364" height="45" rx="8" fill="#E8DFD1" />
    <rect x="242" y="232" width="142" height="50" rx="12" fill="#F6F4EF" stroke="#DDD5C7" stroke-width="2" />
    <rect x="416" y="232" width="142" height="50" rx="12" fill="#F6F4EF" stroke="#DDD5C7" stroke-width="2" />
    <rect x="330" y="246" width="140" height="42" rx="10" fill="#D4AA6E" />
  `),

  'orthorest-pocket-spring-memory-foam-mattress.svg': wrapSvg('mattress', `
    <ellipse cx="400" cy="438" rx="255" ry="26" fill="#1C1B19" opacity="0.16" filter="url(#softShadow)" />
    <rect x="165" y="230" width="470" height="175" rx="18" fill="#FCFBF8" stroke="#DDD4C5" stroke-width="3" />
    <rect x="165" y="230" width="470" height="48" rx="16" fill="#F4EFE6" stroke="#D5CBB9" stroke-width="2" />
    <rect x="165" y="278" width="470" height="28" fill="#1C1B19" />
    <rect x="165" y="280" width="470" height="4" fill="#B88644" />
    <path d="M 210,248 L 245,260 L 280,248 L 315,260 L 350,248 L 385,260 L 420,248 L 455,260 L 490,248 L 525,260 L 560,248 L 595,260" stroke="#D6CCBA" stroke-width="2" fill="none" />
    <rect x="348" y="285" width="104" height="14" rx="7" fill="url(#brassGrad)" />
  `),

  'aria-walnut-dressing-console-bench.svg': wrapSvg('dressing-console', `
    <ellipse cx="400" cy="448" rx="235" ry="24" fill="#1C1B19" opacity="0.17" filter="url(#softShadow)" />
    <circle cx="400" cy="175" r="76" fill="#EAE5DB" stroke="url(#brassGrad)" stroke-width="8" />
    <path d="M 355,145 L 410,200" stroke="#FFFFFF" stroke-width="6" opacity="0.55" stroke-linecap="round" />
    <rect x="210" y="265" width="380" height="58" rx="6" fill="url(#woodWalnut)" />
    <rect x="225" y="277" width="166" height="34" rx="4" fill="#6F4C36" />
    <rect x="409" y="277" width="166" height="34" rx="4" fill="#6F4C36" />
    <circle cx="308" cy="294" r="5" fill="url(#brassGrad)" />
    <circle cx="492" cy="294" r="5" fill="url(#brassGrad)" />
    <rect x="228" y="322" width="16" height="114" rx="3" fill="#452D1E" />
    <rect x="556" y="322" width="16" height="114" rx="3" fill="#452D1E" />
    <rect x="295" y="358" width="210" height="44" rx="14" fill="#EAE2D7" stroke="#CFC4B2" stroke-width="2" />
    <rect x="305" y="396" width="28" height="42" rx="4" fill="#DDD4C3" />
    <rect x="467" y="396" width="28" height="42" rx="4" fill="#DDD4C3" />
  `),

  'junior-scholar-kids-study-desk.svg': wrapSvg('kids-study', `
    <ellipse cx="400" cy="448" rx="215" ry="22" fill="#1C1B19" opacity="0.16" filter="url(#softShadow)" />
    <rect x="220" y="135" width="360" height="128" rx="8" fill="#EFEBE2" stroke="#D5CBB9" stroke-width="3" />
    <rect x="235" y="150" width="155" height="98" rx="6" fill="#FCFBF8" />
    <rect x="410" y="150" width="155" height="98" rx="6" fill="#173F35" opacity="0.12" />
    <rect x="195" y="262" width="410" height="24" rx="5" fill="url(#woodTeak)" />
    <!-- Storage Pedestal and Legs -->
    <rect x="455" y="286" width="130" height="145" rx="6" fill="#F2ECE0" stroke="#D5CBB9" stroke-width="2" />
    <rect x="468" y="298" width="104" height="36" rx="4" fill="#B88644" />
    <rect x="468" y="342" width="104" height="36" rx="4" fill="#D4AA6E" />
    <rect x="215" y="286" width="20" height="146" rx="4" fill="#7E5530" />
    <rect x="285" y="315" width="105" height="62" rx="12" fill="#173F35" />
    <rect x="280" y="370" width="115" height="20" rx="6" fill="#B88644" />
    <rect x="295" y="390" width="12" height="44" fill="#1C1B19" />
    <rect x="368" y="390" width="12" height="44" fill="#1C1B19" />
  `),

  // ===== NEW SAPTSHUNGI COMMERCIAL & INSTITUTIONAL PIECES =====
  'atlas-high-grade-steel-office-storewell.svg': wrapSvg('steel-storewell', `
    <ellipse cx="400" cy="456" rx="185" ry="20" fill="#1C1B19" opacity="0.2" filter="url(#softShadow)" />
    <!-- Outer Powder-Coated CRCA Steel Body -->
    <rect x="255" y="85" width="290" height="350" rx="6" fill="url(#steelGrey)" stroke="#383632" stroke-width="3" />
    <!-- Left and Right Doors -->
    <rect x="268" y="98" width="128" height="324" rx="3" fill="#63605A" stroke="#45433E" stroke-width="2" />
    <rect x="404" y="98" width="128" height="324" rx="3" fill="#63605A" stroke="#45433E" stroke-width="2" />
    <!-- Chrome Handle and 3-Way Locking Lever -->
    <rect x="382" y="242" width="10" height="36" rx="3" fill="#D4AA6E" />
    <rect x="408" y="242" width="10" height="36" rx="3" fill="#D4AA6E" />
    <circle cx="387" cy="230" r="5" fill="#1C1B19" />
    <!-- Internal Shelf Silhouette Cue -->
    <line x1="275" y1="180" x2="388" y2="180" stroke="#7E7B74" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="275" y1="265" x2="388" y2="265" stroke="#7E7B74" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="275" y1="345" x2="388" y2="345" stroke="#7E7B74" stroke-width="1.5" stroke-dasharray="4 4" />
    <!-- Ventilation Louvers -->
    <rect x="310" y="114" width="44" height="4" rx="2" fill="#46443F" />
    <rect x="310" y="124" width="44" height="4" rx="2" fill="#46443F" />
    <rect x="446" y="114" width="44" height="4" rx="2" fill="#46443F" />
    <rect x="446" y="124" width="44" height="4" rx="2" fill="#46443F" />
    <!-- Plinth Base -->
    <rect x="265" y="435" width="270" height="14" rx="2" fill="#2A2926" />
  `),

  'scholar-ergonomic-tablet-chair.svg': wrapSvg('tablet-chair', `
    <ellipse cx="400" cy="452" rx="165" ry="20" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <!-- Tubular CRCA Powder-Coated Frame -->
    <path d="M 320,295 L 305,432 M 480,295 L 495,432 M 310,382 L 490,382" stroke="#2D2B27" stroke-width="11" stroke-linecap="round" fill="none" />
    <!-- Under-Seat Book Wire Basket -->
    <rect x="325" y="340" width="150" height="32" rx="4" fill="none" stroke="#6B6862" stroke-width="4" />
    <line x1="355" y1="340" x2="355" y2="372" stroke="#6B6862" stroke-width="2.5" />
    <line x1="400" y1="340" x2="400" y2="372" stroke="#6B6862" stroke-width="2.5" />
    <line x1="445" y1="340" x2="445" y2="372" stroke="#6B6862" stroke-width="2.5" />
    <!-- Molded FRP Seat and Backrest -->
    <path d="M 315,155 Q 400,142 485,155 L 478,248 Q 400,260 322,248 Z" fill="#1E4B63" />
    <rect x="305" y="285" width="190" height="30" rx="10" fill="#193E52" />
    <line x1="345" y1="248" x2="345" y2="290" stroke="#2D2B27" stroke-width="10" />
    <line x1="455" y1="248" x2="455" y2="290" stroke="#2D2B27" stroke-width="10" />
    <!-- Flip-Up Tablet Writing Arm -->
    <path d="M 485,295 L 520,248 L 520,235" stroke="#2D2B27" stroke-width="9" stroke-linecap="round" fill="none" />
    <rect x="445" y="218" width="145" height="22" rx="6" fill="url(#woodTeak)" stroke="#7E5530" stroke-width="2" />
  `),

  'nexus-steel-library-lab-rack-system.svg': wrapSvg('library-rack', `
    <ellipse cx="400" cy="454" rx="225" ry="20" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <!-- Vertical Slotted Steel Uprights -->
    <rect x="200" y="95" width="22" height="348" rx="3" fill="#3B3A36" />
    <rect x="389" y="95" width="22" height="348" rx="3" fill="#3B3A36" />
    <rect x="578" y="95" width="22" height="348" rx="3" fill="#3B3A36" />
    <!-- Heavy Steel Shelves -->
    <rect x="200" y="100" width="400" height="16" rx="2" fill="url(#steelGrey)" />
    <rect x="200" y="182" width="400" height="14" rx="2" fill="url(#steelGrey)" />
    <rect x="200" y="264" width="400" height="14" rx="2" fill="url(#steelGrey)" />
    <rect x="200" y="346" width="400" height="14" rx="2" fill="url(#steelGrey)" />
    <rect x="200" y="425" width="400" height="18" rx="2" fill="#2B2A27" />
    <!-- Library Book Volumes -->
    <rect x="232" y="122" width="16" height="60" rx="2" fill="#B88644" />
    <rect x="252" y="128" width="14" height="54" rx="2" fill="#173F35" />
    <rect x="270" y="120" width="18" height="62" rx="2" fill="#76533B" />
    <rect x="292" y="132" width="15" height="50" rx="2" fill="#6B6862" />
    <rect x="430" y="204" width="18" height="60" rx="2" fill="#1C1B19" />
    <rect x="452" y="210" width="14" height="54" rx="2" fill="#B88644" />
    <rect x="470" y="200" width="20" height="64" rx="2" fill="#173F35" />
    <rect x="240" y="286" width="60" height="60" rx="4" fill="#D4AA6E" opacity="0.85" />
  `),

  'plaza-3-seater-airport-waiting-bench.svg': wrapSvg('waiting-bench', `
    <ellipse cx="400" cy="448" rx="285" ry="22" fill="#1C1B19" opacity="0.18" filter="url(#softShadow)" />
    <!-- Heavy Steel Cross Beam and T-Legs -->
    <rect x="135" y="318" width="530" height="16" rx="4" fill="#2A2926" />
    <rect x="165" y="334" width="16" height="96" fill="#3C3A36" />
    <rect x="135" y="422" width="76" height="12" rx="5" fill="#1C1B19" />
    <rect x="619" y="334" width="16" height="96" fill="#3C3A36" />
    <rect x="589" y="422" width="76" height="12" rx="5" fill="#1C1B19" />
    <!-- 3 Perforated Steel Seats with Brass Armrests -->
    <path d="M 155,212 L 295,212 L 290,308 L 160,308 Z" fill="url(#steelGrey)" stroke="#2A2926" stroke-width="3" />
    <rect x="155" y="294" width="140" height="24" rx="8" fill="#5A5751" />
    <path d="M 330,212 L 470,212 L 465,308 L 335,308 Z" fill="url(#steelGrey)" stroke="#2A2926" stroke-width="3" />
    <rect x="330" y="294" width="140" height="24" rx="8" fill="#5A5751" />
    <path d="M 505,212 L 645,212 L 640,308 L 510,308 Z" fill="url(#steelGrey)" stroke="#2A2926" stroke-width="3" />
    <rect x="505" y="294" width="140" height="24" rx="8" fill="#5A5751" />
    <!-- Brushed Armrests -->
    <rect x="132" y="255" width="24" height="65" rx="8" fill="url(#brassGrad)" />
    <rect x="302" y="255" width="22" height="65" rx="8" fill="url(#brassGrad)" />
    <rect x="476" y="255" width="22" height="65" rx="8" fill="url(#brassGrad)" />
    <rect x="644" y="255" width="24" height="65" rx="8" fill="url(#brassGrad)" />
  `)
};

Object.entries(ASSETS).forEach(([filename, svg]) => {
  fs.writeFileSync(path.join(outDir, filename), svg, 'utf8');
  console.log('Generated:', filename);
});
