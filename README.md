# Saptashrungi Furniture (M/S Saptashrungi Industries)

> **Virtual Furniture Mall & Factory-Direct Experience Center**  
> Commercial, Educational, Institutional & Residential Modular Furniture Manufacturer — Waluj MIDC, Aurangabad & Akurdi, Pune.

---

## Business Identity & Verified Locations

* **Company:** Saptashrungi Furniture (`M/S Saptashrungi Industries`)
* **Proprietor:** Mr. Manoj Chavan
* **Phone / WhatsApp:** `+91 9673827073`
* **Email:** `industries.saptashrungi@gmail.com`
* **Manufacturing Unit:** Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad – 431136, Maharashtra, India
* **Pune Showroom:** Tapasvi Plaza, Mumbai Road, Near Star Bazar, Akurdi, Pune, Maharashtra, India
* **Official Website:** [saptashrungifurniture.com](https://saptashrungifurniture.com/)
* **Institutional Client Footprint:** Godrej, Wipro, Videocon, Symbiosis, NRB, Reliance

---

## Key Platform Capabilities

1. **Multi-Floor Virtual Furniture Mall Navigation:**
   * **Ground Floor (`G`):** Commercial & Institutional Seating Hall (Auditorium, Executive, Multi-Seater Waiting, Bar, Cafeteria & Lounge Chairs)
   * **Floor 1 (`1`):** Corporate & Modular Office Wing (Workstations, Executive Desks, Boardroom Tables, Office Sofas & 20-Gauge Steel Storewells)
   * **Floor 2 (`2`):** Educational, Campus & Institutional Wing (Steel-Pipe & FRP School Desk Benches, Tablet Chairs, Library/Lab Steel Racks & Play-School Desks)
   * **Floor 3 (`3`):** Residential Modular Studio (BWP 710 Modular Kitchens with rollout hardware, Laminate/Melamine Lockable Wardrobes, UV-Coated Hydraulic Beds & Dining Sets)
   * **B2B / Factory Wing (`B2B`):** Direct Waluj MIDC Tender Inquiries, Custom CAD Manufacturing Briefs & Downloadable Technical Spec Dossiers
2. **Spatial & Interactive Showroom Tools:**
   * Sticky right-edge **Elevator Rail** (`G / 1 / 2 / 3 / B2B`) with scroll-spy tracking and floor tooltips
   * **3 Interactive "Shop the Space" Vignettes** (*Corporate Office Floor*, *Smart Campus & Auditorium*, *Modern Home Studio*) with pulsing hotspot pins
   * **Visual Predictive Search** with thumbnails, floor badges, and quick-jump search chips
   * **Category-Authentic Swatch Switcher** across Laminate/Melamine shutters, Mesh/Leatherette/Fabric upholstery, and Powder-Coated Steel/FRP finishes
   * **Smart Product Detail Page (PDP):** `mm/cm` vs `ft/in` Room-Fit Guide with human silhouette scale, Daylight vs Warm Evening lighting toggle, 360° Orbital Spin, `@google/model-viewer` WebAR hook, Single Unit vs Bulk/Institutional toggle, and Pincode dispatch estimator
   * **Interactive Space & Bulk Configurator** (*Office Mode*, *School / Auditorium Mode*, *Modular Home Mode*) & **Showroom Shortlist / Quote Builder** drawer
   * **AI Project Advisor Concierge** with starter prompt chips, in-chat product cards, and one-click **Continue on WhatsApp** context handoff
   * **Showroom Visit / Live Video Tour Scheduler** for both Akurdi (Pune) and Waluj MIDC (Aurangabad)
3. **Full-Stack Quote & Admin CMS Backend:**
   * Express REST API + MongoDB models for Products, Categories, Projects, Enquiries, Testimonials, User Auth, and SiteSettings
   * Protected `/admin` CMS portal with JWT authentication, image uploads (Cloudinary/Multer), and enquiry pipeline tracking

---

## Technology Stack

### Frontend (`client/`)
* **Core:** React 19, Vite 8, JavaScript (ES Modules)
* **Styling:** Tailwind CSS v4 (`#F6F4EF` Warm Stone, `#FCFBF8` Alabaster, `#1C1B19` Charcoal, `#6B6862` Steel Grey, `#E4DFD6` Hairline, `#B88644` Brushed Bronze)
* **Typography:** `Playfair Display` (Headings) & `Manrope` (Technical Specs & Body)
* **Motion & Interactive 3D:** Framer Motion (`MotionConfig`), `@google/model-viewer`, Lucide React, Swiper
* **Forms, HTTP & SEO:** React Router v7, React Hook Form, Axios, React Hot Toast, React Helmet Async

### Backend (`server/`)
* **Runtime & Framework:** Node.js (ES Modules), Express.js
* **Database:** MongoDB & Mongoose ODM
* **Security & Tooling:** Helmet, CORS, Express Rate Limit, Express Validator, bcryptjs, JSON Web Tokens (JWT), Compression, Morgan
* **Media & Mail:** Cloudinary, Multer, Nodemailer

---

## Repository Structure

```text
saptashrungi-furniture/
├── client/
│   ├── public/
│   │   └── images/
│   │       ├── categories/         # 12 furniture division illustrations
│   │       ├── general/            # Hero & plant SVG illustrations
│   │       ├── mall/               # Atrium & Floor 1–3 photorealistic showroom vignettes
│   │       ├── products/           # Studio product SVGs across 22 showroom items
│   │       └── projects/           # Completed institutional & corporate installation SVGs
│   ├── scripts/                    # SVG generator and validation scripts
│   ├── src/
│   │   ├── admin/                  # Protected CMS components & pages (/admin/*)
│   │   ├── components/
│   │   │   ├── common/             # Button, ProductCard, ProjectCard, Breadcrumbs, ShowroomImage, etc.
│   │   │   ├── layout/             # Navbar (with Predictive Search), Footer (Locations & Maps), Layout
│   │   │   ├── mall/               # ElevatorRail, ShopTheRoomVignette, MoodboardDrawer, SpaceConfiguratorModal, VideoTourModal, AIStylistWidget, B2BWingSection
│   │   │   └── pdp/                # ProductGalleryStage, RoomFitGuide, CustomConfigurator, PincodeTrustPanel
│   │   ├── context/                # AuthContext, EnquiryContext, MoodboardContext, SiteContext
│   │   ├── data/                   # mallCatalog.js (floors, finish palettes, vignettes, pincodes, asset hooks)
│   │   ├── pages/                  # HomePage, ProductsPage, ProductDetailPage, ProjectsPage, AboutPage, ManufacturingPage, ContactPage, RequestQuotePage
│   │   ├── services/               # Axios API client (api.js)
│   │   └── utils/                  # seedData.js & productHelpers.js
│   ├── .env.example
│   ├── index.html
│   └── vite.config.js
│
├── server/
│   ├── config/                     # Environment & MongoDB connection (db.js, index.js)
│   ├── controllers/                # Auth, Category, Product, Project, Enquiry, Testimonial, Settings
│   ├── middleware/                 # JWT protect/authorize, validator, errorHandler
│   ├── models/                     # Mongoose schemas
│   ├── routes/                     # Express REST endpoints (/api/*)
│   ├── services/                   # Cloudinary & Nodemailer integrations
│   ├── utils/                      # seedDatabase.js
│   ├── .env.example
│   └── server.js
│
├── .gitignore
├── package.json                    # Monorepo scripts
└── README.md
```

---

## Quick Start & Local Setup

### Prerequisites
* Node.js `v18+` (tested on `v22.x`)
* MongoDB (Local Community Server or MongoDB Atlas URI — required for the backend API; the frontend public catalog runs standalone with built-in fallback data)

### 1. Install Dependencies
```bash
npm install --prefix client
npm install --prefix server
```

### 2. Configure Environment Variables
Copy `server/.env.example` to `server/.env` and customize values:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/saptashrungi
JWT_SECRET=change_this_to_a_long_random_secret
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```
*(Optional: configure `CLOUDINARY_*` and `SMTP_*` keys in `server/.env` for cloud image uploads and email alerts.)*

### 3. Seed MongoDB (When Database Is Running)
```bash
npm run seed
```

### 4. Run Locally
```bash
# Terminal 1 — Backend API (Port 5000)
npm run server

# Terminal 2 — Frontend Dev Server (Port 5173)
npm run client
```
Open `http://localhost:5173` in your browser.

### 5. Build & Lint Frontend
```bash
npm run lint --prefix client
npm run build:client
```

---

## Asset Drop-In Hooks (`client/src/data/mallCatalog.js`)
* **Showroom Walkthrough Video:** Add an MP4 file at `client/public/videos/atrium-walkthrough.mp4` and set `ASSET_HOOKS.showroomVideoUrl`.
* **WebAR 3D Models:** Place `.glb` / `.usdz` assets in `client/public/models/<slug>.glb` and register them under `ASSET_HOOKS.arModels` to activate live mobile AR inside `@google/model-viewer`.

---

## Administrator Access
* **Admin Login:** `/admin/login`
* **First-Time Setup:** `/admin/setup`
* **Admin Dashboard:** `/admin`

---

&copy; 2026 Saptashrungi Furniture (`M/S Saptashrungi Industries`). All rights reserved.
