export type StoneCategory =
  | "Granite"
  | "Marble"
  | "Quartz"
  | "Pebbles"
  | "Wall Cladding"
  | "Signature";

export interface StoneProduct {
  id: string;
  name: string;
  category: StoneCategory;
  badge?: string;
  origin: string;
  finishes: string[];
  thickness: string;
  applications: string[];
  description: string;
  image: string;
  featured?: boolean;
}

export interface StoneService {
  id: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  space: "Residential" | "Commercial" | "Landscape";
  category: StoneCategory;
  stoneUsed: string;
  finish: string;
  area: string;
  description: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_INFO = {
  companyName: "OSKA Ventures LLP",
  shortName: "OSKA",
  tagline: "The Art of Natural Stone",
  subTagline: "Natural Stone & Architectural Surfaces",
  address: "14 Quarry Lane, Industrial Estate, Kochi, Kerala 682037",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  email: "info@oskaventures.com",
  emailHref: "mailto:info@oskaventures.com",
  hours: "Mon – Sat: 9:00 AM – 6:30 PM",
  sundayHours: "Sunday: By Prior Appointment",
  mapsUrl: "https://maps.google.com/?q=Kochi,Kerala",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO_STATS = [
  { value: "50,000+", label: "Sq.Ft. Ready Slab Stock" },
  { value: "8", label: "Curated Stone Collections" },
  { value: "20+", label: "Years of Craftsmanship" },
  { value: "100%", label: "Direct Quarry Sourcing" },
];

export const STONE_PRODUCTS: StoneProduct[] = [
  {
    id: "absolute-black-granite",
    name: "Absolute Black & Galaxy Granite",
    category: "Granite",
    badge: "Classic Bestseller",
    origin: "Ongole & Chamrajnagar, South India",
    finishes: ["Mirror Polished", "Leathered", "Flamed"],
    thickness: "18mm / 20mm / 30mm",
    applications: ["Kitchen Countertops", "Architectural Facades", "Reception Desks"],
    description:
      "Dense, jet-black crystalline granite celebrated for its uniform obsidian depth and subtle bronze-gold mineral flecks.",
    image: "/images/slab-black.jpg",
    featured: true,
  },
  {
    id: "imperial-white-granite",
    name: "Imperial & River White Granite",
    category: "Granite",
    badge: "Architect's Choice",
    origin: "Rajasthan & Andhra Pradesh, India",
    finishes: ["Polished", "Honed", "River-Washed"],
    thickness: "18mm / 20mm",
    applications: ["Kitchen Islands", "Flooring", "Bathroom Vanities"],
    description:
      "Luminous ivory-white mineral bed traced with soft dove-grey waves and delicate garnet speckles for serene modern interiors.",
    image: "/images/slab-white.jpg",
    featured: true,
  },
  {
    id: "hassan-green-granite",
    name: "Hassan Green & Emerald Granite",
    category: "Granite",
    badge: "Signature Tone",
    origin: "Hassan, Karnataka",
    finishes: ["Mirror Polished", "Leathered"],
    thickness: "18mm / 20mm",
    applications: ["Feature Walls", "Executive Lobbies", "Staircases"],
    description:
      "Rich deep forest-green stone dotted with dark charcoal and fine metallic crystals—an organic echo of timeless luxury.",
    image: "/images/slab-green.jpg",
    featured: true,
  },
  {
    id: "jhansi-red-granite",
    name: "Jhansi & Imperial Red Granite",
    category: "Granite",
    badge: "Rich Tones",
    origin: "Jhansi & Ilkal, India",
    finishes: ["Polished", "Flamed", "Bush-Hammered"],
    thickness: "20mm / 30mm",
    applications: ["Exterior Cladding", "Monumental Plinths", "Courtyard Paving"],
    description:
      "Warm crimson-terracotta granite anchored by dark mineral grains, engineered by nature for dramatic exteriors and interiors.",
    image: "/images/slab-red.jpg",
    featured: true,
  },
  {
    id: "norwegian-blue-pearl",
    name: "Norwegian Blue Pearl Granite",
    category: "Granite",
    badge: "Imported Selection",
    origin: "Larvik, Norway",
    finishes: ["Mirror Polished", "Honed"],
    thickness: "20mm / 30mm",
    applications: ["Luxury Kitchens", "Bar Counters", "Statement Walls"],
    description:
      "Iridescent slate-blue labradorite crystals suspended in deep charcoal stone, catching light with subtle metallic shimmer.",
    image: "/images/slab-blue.jpg",
    featured: true,
  },
  {
    id: "italian-makrana-marble",
    name: "Italian & Makrana Marble",
    category: "Marble",
    badge: "Heritage Luxury",
    origin: "Carrara, Italy & Makrana, Rajasthan",
    finishes: ["Bookmatched Polished", "Silk Honed"],
    thickness: "18mm / 20mm",
    applications: ["Living Room Flooring", "Temple & Foyer Inlays", "Master Baths"],
    description:
      "Luminous white and warm cream marble blocks cut for continuous bookmatched veining across grand architectural spaces.",
    image: "/images/slab-marble.jpg",
    featured: true,
  },
  {
    id: "calacatta-engineered-quartz",
    name: "Calacatta Gold Engineered Quartz",
    category: "Quartz",
    badge: "Zero Porosity",
    origin: "Precision Engineered Surfaces",
    finishes: ["Polished", "Velvet Matte"],
    thickness: "15mm / 20mm",
    applications: ["Waterfall Islands", "Pantry Counters", "Vanity Tops"],
    description:
      "Non-porous, stain-resistant engineered stone pairing sweeping antique-gold veins with crisp architectural durability.",
    image: "/images/slab-quartz.jpg",
    featured: true,
  },
  {
    id: "exotic-bookmatched-signature",
    name: "Exotic Bookmatched Signature",
    category: "Signature",
    badge: "Bespoke Curation",
    origin: "Curated Global Quarries",
    finishes: ["Mirror Bookmatched", "Satin"],
    thickness: "20mm",
    applications: ["Double-Height Fireplaces", "Boutique Hotel Lobbies", "Feature Art Walls"],
    description:
      "Rare mineral-rich slabs paired consecutively for dramatic mirror-image symmetry in centerpiece architectural commissions.",
    image: "/images/hero-stone.jpg",
    featured: true,
  },
  {
    id: "midnight-black-river-pebbles",
    name: "Midnight Black Polished Pebbles",
    category: "Pebbles",
    origin: "Riverbed Quarries, South Asia",
    finishes: ["High-Gloss Wax Polished", "Natural Tumbled"],
    thickness: "20mm – 60mm Grading",
    applications: ["Zen Courtyards", "Water Features", "Indoor Planters"],
    description:
      "Hand-sorted, smooth obsidian river cobbles graded uniformly for landscape drainage borders and serene water gardens.",
    image: "/images/river-pebbles.jpg",
  },
  {
    id: "snow-white-quartz-pebbles",
    name: "Snow White Quartz Pebbles",
    category: "Pebbles",
    origin: "Rajasthan Mineral Beds",
    finishes: ["Tumbled Matte", "Washed Natural"],
    thickness: "15mm – 50mm Grading",
    applications: ["Terrace Gardens", "Pathway Borders", "Atrium Landscaping"],
    description:
      "Crisp, weather-resistant milky-white quartz pebbles offering clean geometric contrast beside dark granite pavers.",
    image: "/images/river-pebbles.jpg",
  },
  {
    id: "slate-split-face-cladding",
    name: "Slate Split-Face Wall Cladding",
    category: "Wall Cladding",
    badge: "Exterior Grade",
    origin: "Indian Slate Formations",
    finishes: ["Natural Split-Face", "Riven Cleft"],
    thickness: "12mm – 25mm Interlocking",
    applications: ["Exterior Elevations", "Compound Walls", "Feature Fireplaces"],
    description:
      "Layered natural stone strips designed to catch grazing architectural light with rich shadow relief and zero fading.",
    image: "/images/wall-cladding.jpg",
  },
  {
    id: "stacked-sandstone-veneer",
    name: "Stacked Sandstone Architectural Veneer",
    category: "Wall Cladding",
    origin: "Central Indian Quarries",
    finishes: ["Hand-Chiseled", "Honed Edge"],
    thickness: "15mm – 28mm",
    applications: ["Resort Facades", "Garden Pavilions", "Double-Height Columns"],
    description:
      "Warm beige and earthy charcoal sandstone ledgestone cut for effortless interlocking dry-stack installation.",
    image: "/images/wall-cladding.jpg",
  },
];

export const STONE_SERVICES: StoneService[] = [
  {
    id: "granite-countertops",
    title: "Granite Countertops & Islands",
    tag: "Residential & Culinary",
    summary:
      "Full-slab selection and precision CNC edge-profiling for heavy-use kitchens, outdoor BBQ counters, and waterfall islands.",
    deliverables: ["Laser site templating", "Chamfer, miter & bullnose edges", "Food-grade penetrating sealer"],
    image: "/images/slab-black.jpg",
  },
  {
    id: "marble-installation",
    title: "Italian & Makrana Marble Installation",
    tag: "Bespoke Flooring",
    summary:
      "Dry-lay vein matching and calibrated installation for foyers, living halls, and luxury suite flooring.",
    deliverables: ["Bookmatched dry-layout preview", "Epoxy joint filling", "Diamond mirror polishing"],
    image: "/images/slab-marble.jpg",
  },
  {
    id: "quartz-surfaces",
    title: "Engineered Quartz Surfaces",
    tag: "Modern Minimalist",
    summary:
      "Seamless, non-porous quartz counters fabricated with invisible mitered aprons and integrated sink cutouts.",
    deliverables: ["Zero-stain warranty surface", "Precision undermount cutouts", "Minimal seam placement"],
    image: "/images/slab-quartz.jpg",
  },
  {
    id: "bathroom-vanities",
    title: "Bathroom Vanity Tops & Wet Areas",
    tag: "Spa & Hospitality",
    summary:
      "Moisture-sealed granite, marble, and quartz vanities, shower niches, and anti-slip honed stone wet-room floors.",
    deliverables: ["Anti-slip flamed/honed finishes", "Integrated stone basins", "Hydrophobic sealing"],
    image: "/images/slab-white.jpg",
  },
  {
    id: "custom-fabrication",
    title: "CNC & Waterjet Stone Fabrication",
    tag: "Architectural Precision",
    summary:
      "In-house bridge sawing, waterjet inlays, staircase nosing, and custom architectural moldings to exact CAD drawings.",
    deliverables: ["Brass & stone inlay work", "Bullnose stair treads", "CAD-to-CNC accuracy"],
    image: "/images/slab-green.jpg",
  },
  {
    id: "wall-cladding",
    title: "Exterior & Interior Wall Cladding",
    tag: "Facades & Elevation",
    summary:
      "Supply and structural dry-cladding guidance for split-face slate, sandstone veneers, and flamed granite facades.",
    deliverables: ["Mechanical anchor readiness", "Weather-tested slabs", "Grazing-light texture pairing"],
    image: "/images/wall-cladding.jpg",
  },
  {
    id: "polishing-restoration",
    title: "Stone Polishing & Restoration",
    tag: "Surface Care",
    summary:
      "Multi-grit diamond honing, crystallization, and deep stain extraction to revive existing heritage marble and granite.",
    deliverables: ["Lippage removal & leveling", "Matte, honed, or mirror gloss", "Long-term sealer coat"],
    image: "/images/slab-blue.jpg",
  },
  {
    id: "commercial-projects",
    title: "Commercial & Export Bulk Supply",
    tag: "B2B & Hospitality",
    summary:
      "Container-scale and project-lot slab sourcing for hotels, corporate towers, luxury villas, and international buyers.",
    deliverables: ["Lot-matched gang-saw bundles", "Export crating & logistics", "Dedicated project coordinator"],
    image: "/images/project-commercial.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "Share your architectural drawings, mood board, or square-footage goals with our stone specialists.",
  },
  {
    step: "02",
    title: "Slab Yard Selection",
    description:
      "Inspect full slabs in person or via high-res lot video to approve exact veining, tone, and thickness.",
  },
  {
    step: "03",
    title: "Laser Site Templating",
    description:
      "Digital site measurements capture every wall angle, appliance cutout, and plumbing offset accurately.",
  },
  {
    step: "04",
    title: "CNC Fabrication",
    description:
      "Bridge saws and CNC routers execute clean mitered edges, sink profiles, and bookmatched cuts.",
  },
  {
    step: "05",
    title: "Multi-Point Inspection",
    description:
      "Every slab undergoes surface gloss, resin integrity, and edge-polish inspection before dispatch.",
  },
  {
    step: "06",
    title: "Installation & Sealing",
    description:
      "Experienced installation crews level, bond, and seal your stonework for decades of effortless use.",
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "palakkad-emerald-residence",
    title: "Bookmatched Emerald Hearth Residence",
    location: "Kochi, Kerala",
    space: "Residential",
    category: "Signature",
    stoneUsed: "Bookmatched Forest-Black Granite & Brass Inlay",
    finish: "Mirror Polished",
    area: "1,450 sq.ft.",
    description:
      "A double-height residential fireplace wall clad in consecutively sliced dark granite slabs framed with brushed brass strips.",
    image: "/images/hero-stone.jpg",
  },
  {
    id: "malabar-boutique-lobby",
    title: "The Verandah Boutique Hotel Lobby",
    location: "Calicut, Kerala",
    space: "Commercial",
    category: "Granite",
    stoneUsed: "Absolute Black & Gold-Veined Granite",
    finish: "Honed & Polished Contrast",
    area: "3,800 sq.ft.",
    description:
      "Monolithic reception desk and travertine lobby flooring designed to anchor a quiet-luxury coastal hospitality property.",
    image: "/images/project-commercial.jpg",
  },
  {
    id: "calacatta-waterfall-kitchen",
    title: "Minimalist Forest & Quartz Kitchen",
    location: "Bengaluru, Karnataka",
    space: "Residential",
    category: "Quartz",
    stoneUsed: "Calacatta Gold Engineered Quartz",
    finish: "Velvet Matte",
    area: "420 sq.ft.",
    description:
      "Seamless mitered waterfall island paired with deep forest-green cabinetry and antique brass hardware.",
    image: "/images/slab-quartz.jpg",
  },
  {
    id: "wayanad-splitface-villa",
    title: "Hillside Pavilion Stone Facade",
    location: "Wayanad, Kerala",
    space: "Commercial",
    category: "Wall Cladding",
    stoneUsed: "Slate Split-Face & Sandstone Veneer",
    finish: "Natural Cleft",
    area: "2,600 sq.ft.",
    description:
      "Weather-resistant exterior stone cladding accented with warm recessed linear uplighting for dramatic night depth.",
    image: "/images/wall-cladding.jpg",
  },
  {
    id: "zen-courtyard-pebbles",
    title: "Atrium Zen Stepping Courtyard",
    location: "Coimbatore, Tamil Nadu",
    space: "Landscape",
    category: "Pebbles",
    stoneUsed: "Midnight Black & Snow White River Pebbles",
    finish: "Tumbled & Wax Polished",
    area: "950 sq.ft.",
    description:
      "Honed granite stepping pads floating over contrasting river cobbles inside a sunlit residential courtyard.",
    image: "/images/river-pebbles.jpg",
  },
  {
    id: "makrana-foyer-suite",
    title: "Grand Foyer Bookmatched Marble Hall",
    location: "Hyderabad, Telangana",
    space: "Residential",
    category: "Marble",
    stoneUsed: "Italian & Makrana White Marble",
    finish: "Diamond Mirror Polish",
    area: "4,200 sq.ft.",
    description:
      "Continuous vein-matched white marble flooring flowing across an expansive foyer and formal dining pavilion.",
    image: "/images/slab-marble.jpg",
  },
  {
    id: "hassan-green-executive",
    title: "Executive Boardroom Feature Wall",
    location: "Chennai, Tamil Nadu",
    space: "Commercial",
    category: "Granite",
    stoneUsed: "Hassan Green Granite",
    finish: "Leathered Satin",
    area: "1,100 sq.ft.",
    description:
      "Deep forest-green Indian granite slabs delivering acoustic mass and understated natural authority.",
    image: "/images/slab-green.jpg",
  },
  {
    id: "river-white-culinary",
    title: "River White Villa Pantry & Wet Bar",
    location: "Goa",
    space: "Residential",
    category: "Granite",
    stoneUsed: "Imperial & River White Granite",
    finish: "Silk Honed",
    area: "540 sq.ft.",
    description:
      "Cool ivory granite countertops built to withstand coastal humidity while complementing warm teak millwork.",
    image: "/images/slab-white.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Anita Rao",
    role: "Principal Interior Architect",
    location: "Bengaluru",
    quote:
      "OSKA's slab curation stands apart. Being able to inspect full Hassan Green and Absolute Black lots under proper gallery lighting saved our studio weeks of sourcing.",
  },
  {
    name: "Thomas Mathew",
    role: "Private Villa Owner",
    location: "Kochi",
    quote:
      "From laser templating our kitchen island to the seamless mitered waterfall finish, their crew treated our stonework like fine cabinetry.",
  },
  {
    name: "Sara Philip",
    role: "Hospitality Project Director",
    location: "Calicut",
    quote:
      "Consistent thickness across 3,500 sq.ft. of lobby granite and split-face facade cladding, delivered right on schedule with zero lot mismatch.",
  },
  {
    name: "Ravi Menon",
    role: "Landscape & Facade Consultant",
    location: "Coimbatore",
    quote:
      "Their graded Midnight Black river pebbles and split-face sandstone veneers elevated our resort courtyard immediately.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Do you supply both single residential slabs and bulk commercial/export orders?",
    answer:
      "Yes. Our yard supports individual homeowners selecting 1–4 slabs for kitchens and vanities as well as architects, builders, and international buyers ordering full gang-saw bundles and container lots.",
  },
  {
    question: "Can I inspect the exact granite or marble slab before fabrication?",
    answer:
      "Always. Natural stone varies from block to block, so we tag and reserve your exact chosen slabs in our yard—in person or over live high-definition video walk-throughs—before cutting begins.",
  },
  {
    question: "What stone finishes do you offer beyond standard gloss polish?",
    answer:
      "Alongside mirror polish, we supply honed (matte), leathered (tactile satin), flamed (slip-resistant exterior), and river-washed finishes depending on the slab and application.",
  },
  {
    question: "How long does custom countertop templating and installation take?",
    answer:
      "For stocked slabs, laser templating to final installation typically takes 7–10 working days depending on edge profiling and site readiness.",
  },
  {
    question: "Do you supply wall cladding stones and landscaping river pebbles?",
    answer:
      "Yes. Beyond full granite, marble, and quartz slabs, we stock interlocking slate split-face cladding, stacked sandstone veneers, and graded Midnight Black & Snow White river pebbles.",
  },
  {
    question: "How do I request pricing or direct yard stock availability?",
    answer:
      "Submit your project dimensions via our Quote form or click the WhatsApp Enquiry button with the stone name and approximate square footage—our team responds within one business day.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Oscar Kurian",
    role: "Managing Partner & Quarry Sourcing",
    initials: "OK",
    bio: "Over two decades evaluating raw granite blocks across Karnataka, Andhra Pradesh, and Rajasthan quarries.",
  },
  {
    name: "Sanya Abraham",
    role: "Head of Architectural Curation",
    initials: "SA",
    bio: "Guides interior architects and luxury homeowners through bookmatched slab pairing, lighting, and finish selection.",
  },
  {
    name: "Kiran Varghese",
    role: "Head of CNC & Yard Operations",
    initials: "KV",
    bio: "Oversees gang-saw calibration, multi-axis CNC edge profiling, and export-grade crating at the fabrication yard.",
  },
  {
    name: "Anil Sebastian",
    role: "Lead Site & Installation Engineer",
    initials: "AS",
    bio: "Directs laser templating, dry-lay vein matching, and high-precision installation teams across residential and hotel projects.",
  },
];
