import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import config from '../config/index.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Project from '../models/Project.js';
import SiteSettings from '../models/SiteSettings.js';

const SEED_CATEGORIES = [
  {
    name: 'Office Furniture',
    slug: 'office-furniture',
    description: 'Executive desks, managerial cabins, conference setups, and filing storage designed for productivity.',
    displayOrder: 1,
    image: { url: '/images/categories/office-furniture.svg' },
  },
  {
    name: 'School Furniture',
    slug: 'school-furniture',
    description: 'Ergonomic dual classroom benches, teacher podiums, library tables, and robust school storage solutions.',
    displayOrder: 2,
    image: { url: '/images/categories/school-furniture.svg' },
  },
  {
    name: 'Conference Hall Furniture',
    slug: 'conference-furniture',
    description: 'Premium boardroom tables with integrated wire management, AV cutouts, and ergonomic conference chairs.',
    displayOrder: 3,
    image: { url: '/images/categories/conference-furniture.svg' },
  },
  {
    name: 'Auditorium Furniture',
    slug: 'auditorium-furniture',
    description: 'High-density tiered auditorium seating with acoustic foam, tip-up mechanisms, and writing tablets.',
    displayOrder: 4,
    image: { url: '/images/categories/auditorium-furniture.svg' },
  },
  {
    name: 'Modular Workstations',
    slug: 'modular-workstations',
    description: 'Linear, back-to-back, and cluster workstation systems tailored for modern open-plan office spaces.',
    displayOrder: 5,
    image: { url: '/images/categories/modular-workstations.svg' },
  },
  {
    name: 'Executive Chairs',
    slug: 'executive-chairs',
    description: 'High-back ergonomic office chairs with synchronous tilt, lumbar support, and breathable mesh or leatherette.',
    displayOrder: 6,
    image: { url: '/images/categories/executive-chairs.svg' },
  },
  {
    name: 'Modular Kitchens',
    slug: 'modular-kitchens',
    description: 'Bespoke residential kitchens featuring waterproof marine ply, soft-close hardware, and scratch-resistant finishes.',
    displayOrder: 7,
    image: { url: '/images/categories/modular-kitchens.svg' },
  },
  {
    name: 'Modular Wardrobes',
    slug: 'modular-wardrobes',
    description: 'Contemporary sliding and hinged wardrobe systems with customized internal organizers and integrated lighting.',
    displayOrder: 8,
    image: { url: '/images/categories/modular-wardrobes.svg' },
  },
  {
    name: 'Bedroom Furniture',
    slug: 'bedroom-furniture',
    description: 'Modern bed frames with hydraulic storage, acoustic upholstered headboards, and coordinating bedside units.',
    displayOrder: 9,
    image: { url: '/images/categories/bedroom-furniture.svg' },
  },
  {
    name: 'Cafeteria & Library Chairs',
    slug: 'cafeteria-library-chairs',
    description: 'Durable polypropylene and metal framed seating built for high-traffic institutional and dining spaces.',
    displayOrder: 10,
    image: { url: '/images/categories/cafeteria-library-chairs.svg' },
  },
  {
    name: 'Kids Room Furniture',
    slug: 'kids-room-furniture',
    description: 'Safe, rounded, non-toxic study desks, bunk beds, and colorful storage units for children and teenagers.',
    displayOrder: 11,
    image: { url: '/images/categories/kids-room-furniture.svg' },
  },
  {
    name: 'Other Seating Solutions',
    slug: 'other-seating-solutions',
    description: 'Lounge chairs, visitor tandem seating for hospitals and banks, and accent ottomans for public waiting areas.',
    displayOrder: 12,
    image: { url: '/images/categories/other-seating-solutions.svg' },
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('Connected to MongoDB for seeding...');

    // 1. Categories
    console.log('Seeding categories...');
    await Category.deleteMany({});
    const insertedCategories = await Category.insertMany(SEED_CATEGORIES);
    console.log(`Seeded ${insertedCategories.length} categories.`);

    const catMap = {};
    insertedCategories.forEach((c) => {
      catMap[c.slug] = c._id;
    });

    // 2. Products
    console.log('Seeding products...');
    await Product.deleteMany({});
    const productsToInsert = [
      {
        name: 'Apex Executive Director Desk System',
        slug: 'apex-executive-director-desk-system',
        category: catMap['office-furniture'],
        shortDescription: 'Commanding executive desk with integrated modesty panel, credenza return, and cable conduit management.',
        description: 'Engineered for senior leadership, the Apex Executive Director Desk combines commercial-grade engineered wood with anti-scratch melamine and chamfered edge profiling.',
        images: [
          { url: '/images/products/apex-executive-director-desk-system.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Core Material', value: 'Commercial Grade Pre-Laminated Particle Board / MDF' },
          { label: 'Edge Banding', value: '2mm PVC hot-melt edge band' },
          { label: 'Warranty', value: '3 Years Comprehensive' }
        ],
        dimensions: { length: '2100', width: '900', height: '750', unit: 'mm' },
        materials: ['Engineered Wood', 'Powder Coated Steel', 'Melamine'],
        finishes: ['Smoked Walnut', 'Highland Oak', 'Charcoal & Teak'],
        customizationOptions: ['Left/Right credenza orientation', 'Leatherette desk blotter inlay'],
        featured: true,
        published: true
      },
      {
        name: 'Scholastic Dual Student Desk & Bench',
        slug: 'scholastic-dual-student-desk-and-bench',
        category: catMap['school-furniture'],
        shortDescription: 'Heavy-duty integrated twin school bench with book rack and bag hook, built for schools & colleges.',
        description: 'Designed specifically to withstand rigorous daily educational use. Built with cold-rolled CRCA mild steel tubular frame with 7-tank powder coating treatment.',
        images: [
          { url: '/images/products/scholastic-dual-student-desk-and-bench.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Frame Structure', value: '25mm x 25mm / 1.6mm thickness CRCA square pipe' },
          { label: 'Top Surface', value: '18mm prelaminated board with post-formed edge' },
          { label: 'Capacity', value: '2 Students' }
        ],
        dimensions: { length: '1050', width: '850', height: '750', unit: 'mm' },
        materials: ['CRCA Steel', 'Engineered Board'],
        finishes: ['Classic Beech Top with Grey Frame'],
        featured: true,
        published: true
      },
      {
        name: 'Forum 16-Seater Modular Conference Table',
        slug: 'forum-16-seater-modular-conference-table',
        category: catMap['conference-furniture'],
        shortDescription: 'Expansive boardroom table with center cable raceways, pop-up HDMI/power boxes, and sleek chamfered edging.',
        description: 'The Forum Conference Table provides a majestic centerpiece for corporate decision making.',
        images: [
          { url: '/images/products/forum-16-seater-modular-conference-table.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Seating Capacity', value: '14 to 16 Executives' },
          { label: 'Raceway', value: 'Integrated dual-side power and data connectivity ports' }
        ],
        dimensions: { length: '4800', width: '1500', height: '750', unit: 'mm' },
        materials: ['MDF with UV High Gloss Coating', 'Powder Coated Metal Brackets'],
        finishes: ['Bavarian Beech', 'Royal Teak'],
        featured: true,
        published: true
      },
      {
        name: 'Civic Tiered Auditorium Seat with Auto Tip-Up',
        slug: 'civic-tiered-auditorium-seat-with-auto-tip-up',
        category: catMap['auditorium-furniture'],
        shortDescription: 'High-comfort acoustic auditorium chair featuring gravity tip-up mechanism and retractable writing tablet.',
        description: 'Designed for universities, auditoriums, and convention centers. Features molded polyurethane cold-cured foam cushions.',
        images: [
          { url: '/images/products/civic-tiered-auditorium-seat-with-auto-tip-up.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Cushion Foam', value: 'High density cold-cure PU molded foam (50 kg/m³)' },
          { label: 'Seat Mechanism', value: 'Silent gravity counter-weight tip-up' }
        ],
        dimensions: { length: '560', width: '680', height: '980', unit: 'mm' },
        materials: ['Flame Retardant Fabric', 'Molded Foam', 'Heavy Steel Base'],
        finishes: ['Crimson Red', 'Royal Navy Blue'],
        featured: true,
        published: true
      },
      {
        name: 'Linear 4-Person Cluster Office Workstation',
        slug: 'linear-4-person-cluster-office-workstation',
        category: catMap['modular-workstations'],
        shortDescription: 'Collaborative back-to-back 4-seater workstation with acoustic fabric pinnable screens and cable tray.',
        description: 'Optimize floor space while preserving individual focus.',
        images: [
          { url: '/images/products/linear-4-person-cluster-office-workstation.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Leg Frame', value: 'Triangular 50x50mm laser-cut MS loop legs' },
          { label: 'Screen Partition', value: 'Fabric wrapped magnetic tack board' }
        ],
        dimensions: { length: '2400', width: '1200', height: '1150', unit: 'mm' },
        materials: ['CRCA Steel Legs', 'E1 Grade Pre-Lam Board'],
        finishes: ['White Worktop with Grey Legs'],
        featured: true,
        published: true
      },
      {
        name: 'ErgoPro High-Back Mesh Executive Chair',
        slug: 'ergopro-high-back-mesh-executive-chair',
        category: catMap['executive-chairs'],
        shortDescription: 'Ergonomic high-back office chair with adjustable 3D armrests, dynamic lumbar support, and breathable mesh.',
        description: 'Engineered for long working hours with synchronous tilt mechanism.',
        images: [
          { url: '/images/products/ergopro-high-back-mesh-executive-chair.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Mechanism', value: 'Synchronous tilt with 4-position locking' },
          { label: 'Gas Lift', value: 'BIFMA Class 4 hydraulic cylinder' }
        ],
        dimensions: { length: '650', width: '650', height: '1220', unit: 'mm' },
        materials: ['Korean High-Tension Mesh', 'Molded Foam Seat'],
        finishes: ['All-Black Stealth'],
        featured: true,
        published: true
      },
      {
        name: 'Regalia Acrylic High-Gloss Modular Kitchen',
        slug: 'regalia-acrylic-high-gloss-modular-kitchen',
        category: catMap['modular-kitchens'],
        shortDescription: 'Contemporary L-shaped kitchen featuring anti-fingerprint acrylic shutters and marine ply cabinetry.',
        description: 'Constructed from 100% calibrated boiling waterproof marine plywood (BWP Grade).',
        images: [
          { url: '/images/products/regalia-acrylic-high-gloss-modular-kitchen.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Carcass Body', value: '18mm BWP 710 Grade Marine Plywood' },
          { label: 'Shutter Finish', value: '2mm Laser-Edged High Gloss Acrylic' }
        ],
        dimensions: { length: '3600', width: '2400', height: '2100', unit: 'mm' },
        materials: ['BWP Plywood', 'German Acrylic'],
        finishes: ['Champagne & Deep Olive'],
        featured: true,
        published: true
      },
      {
        name: 'Horizon Sliding 3-Door Floor-to-Ceiling Wardrobe',
        slug: 'horizon-sliding-3-door-floor-to-ceiling-wardrobe',
        category: catMap['modular-wardrobes'],
        shortDescription: 'Floor-to-ceiling sliding wardrobe with tinted glass accents, valet hangers, and soft-closing dampers.',
        description: 'Features heavy-duty aluminum top-hung sliding track mechanism with soft-close dampers.',
        images: [
          { url: '/images/products/horizon-sliding-3-door-floor-to-ceiling-wardrobe.svg', isPrimary: true },
        ],
        specifications: [
          { label: 'Door System', value: 'Top-hung heavy aluminum sliding track' }
        ],
        dimensions: { length: '2700', width: '650', height: '2400', unit: 'mm' },
        materials: ['Moisture Resistant MDF', 'Aluminum Framing'],
        finishes: ['Warm Cashmere & Walnut'],
        featured: true,
        published: true
      }
    ];
    const insertedProducts = await Product.insertMany(productsToInsert);
    console.log(`Seeded ${insertedProducts.length} products.`);

    // 3. Projects
    console.log('Seeding projects...');
    await Project.deleteMany({});
    const projectsToInsert = [
      {
        title: 'Aurangabad Industrial Corporate Headquarters',
        slug: 'aurangabad-industrial-corporate-headquarters',
        category: 'Office Interiors',
        location: 'Waluj MIDC, Aurangabad',
        shortDescription: 'Furnished 120-workstation floor, 4 executive director suites, and a 20-seat audiovisual boardroom.',
        description: 'Complete turnkey furniture design, fabrication, and installation.',
        images: [
          { url: '/images/projects/aurangabad-industrial-corporate-headquarters.svg', isPrimary: true },
        ],
        furnitureSupplied: [
          '120 Linear Modular Workstations',
          '140 ErgoPro Mesh Chairs',
          '20-Seater Boardroom Conference Table'
        ],
        completionDate: 'Recent Installation',
        featured: true,
        published: true
      },
      {
        title: 'Engineering College Academic Complex',
        slug: 'engineering-college-academic-complex',
        category: 'Educational Institutions',
        location: 'Pune Region, Maharashtra',
        shortDescription: 'Outfitted 24 lecture halls, 6 science laboratories, and central faculty administrative rooms.',
        description: 'Fabrication and supply of heavy-duty dual student benches and podiums.',
        images: [
          { url: '/images/projects/engineering-college-academic-complex.svg', isPrimary: true },
        ],
        furnitureSupplied: [
          '600 Dual Classroom Desk & Bench Units',
          '24 Faculty Teacher Podiums'
        ],
        completionDate: 'Verified Institutional Project',
        featured: true,
        published: true
      },
      {
        title: 'Civic Convention & Auditorium Center',
        slug: 'civic-convention-and-auditorium-center',
        category: 'Auditorium Projects',
        location: 'Maharashtra',
        shortDescription: 'Turnkey installation of 450 premium acoustic auditorium seats with concealed writing pads.',
        description: 'Precision curved tier layout installation of acoustic chairs.',
        images: [
          { url: '/images/projects/civic-convention-and-auditorium-center.svg', isPrimary: true },
        ],
        furnitureSupplied: [
          '450 Acoustic Tiered Auditorium Chairs'
        ],
        completionDate: 'Completed',
        featured: true,
        published: true
      }
    ];
    const insertedProjects = await Project.insertMany(projectsToInsert);
    console.log(`Seeded ${insertedProjects.length} projects.`);

    // 4. Site Settings
    console.log('Seeding site settings...');
    await SiteSettings.deleteMany({});
    await SiteSettings.create({
      companyName: 'Saptashrungi Furniture',
      tagline: 'M/S Saptashrungi Industries',
      phone: '+91 9673827073',
      whatsapp: '919673827073',
      email: 'industries.saptashrungi@gmail.com',
      factoryAddress: {
        line1: 'Plot No. L-18/2, In front of Canpack India Ltd',
        line2: 'Waluj MIDC',
        city: 'Aurangabad',
        state: 'Maharashtra',
        pincode: '431136'
      },
      branchAddress: {
        line1: 'Tapasvi Plaza, Mumbai Road',
        line2: 'Near Star Bazar, Akurdi',
        city: 'Pune',
        state: 'Maharashtra'
      }
    });

    console.log('Database seeding successfully finished with local assets!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
