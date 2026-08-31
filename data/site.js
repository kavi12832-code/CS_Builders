// ============================================================
// CS Promoters & Builders — Central content & configuration
// ============================================================

export const site = {
  name: "CS Promoters & Builders",
  shortName: "CS Promoters",
  tagline: "Premium Plots & Villas in Hosur",
  phoneDisplay: "+91 63852 35556",
  phoneRaw: "+916385235556",
  phone2Display: "+91 95855 20091",
  phone2Raw: "+919585520091",
  whatsapp: "916385235556",
  email: "sale.cspromoters@gmail.com",
  address: {
    line1: "CS Promoters & Builders",
    line2: "2, 4/434 900B, RCC House, Bagalur, Mooventhar Nagar",
    line3: "NGGOS Colony, Hosur, Krishnagiri District",
    state: "Tamil Nadu",
    pincode: "635109",
  },
  mapQuery: "CS Promoters and Builders, ESI Ring Rd, Hosur, Tamil Nadu 635109",
  geo: { lat: 12.7352, lng: 77.8295 },
  url: "https://cspromotersandbuilders.in",
  workingHours: "Mon – Sun · 9:00 AM – 7:00 PM",
  established: 2011,
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:${site.phoneRaw}`;
export const mailLink = `mailto:${site.email}`;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Upcoming", href: "/upcoming-projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 15, suffix: "+", label: "Years of Trust" },
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 1500, suffix: "+", label: "Happy Families" },
  { value: 600, suffix: "+", label: "Acres Developed" },
];

// ---------------- Services ----------------
export const services = [
  {
    id: "residential-plots",
    icon: "LandPlot",
    title: "Residential Plots",
    short: "Ready-to-build, clearly-titled plots in Hosur's fastest-appreciating corridors.",
    description:
      "Hand-picked residential plots across Bagalur and greater Hosur — every layout is engineer-surveyed, vaastu-aligned and delivered with crystal-clear titles, blacktop roads, street lighting and water provision, so you can start building the day you register.",
    points: ["Clear & verified titles", "Vaastu-aligned layouts", "Immediate registration"],
    image: "/assets/gallery/plots.jpg",
  },
  {
    id: "premium-villas",
    icon: "House",
    title: "Premium Villas",
    short: "Architect-designed independent villas crafted for modern Indian families.",
    description:
      "Our villa vertical builds contemporary, light-filled homes with double-height living spaces, branded fittings and private gardens. Every villa is constructed with branded materials, multi-stage quality audits and a structural warranty.",
    points: ["Architect-led design", "Branded materials & fittings", "Structural warranty"],
    image: "/assets/projects/blossom-villas.jpg",
  },
  {
    id: "dtcp-approved-sites",
    icon: "BadgeCheck",
    title: "DTCP Approved Sites",
    short: "100% DTCP & RERA-compliant layouts with transparent documentation.",
    description:
      "Every CS layout carries full DTCP approval with transparent parent documents, patta, and EC. We walk every customer through the documentation personally — no fine print, no surprises, just land you can buy with total confidence.",
    points: ["DTCP approved layouts", "Transparent parent documents", "Assisted registration & patta transfer"],
    image: "/assets/gallery/road-lights.jpg",
  },
  {
    id: "apartments",
    icon: "Building2",
    title: "Apartments",
    short: "Boutique apartment communities designed around light, air and community.",
    description:
      "Low-density apartment residences in well-connected Hosur neighbourhoods. Thoughtful floor plans, generous ventilation and curated amenities make them ideal first homes and dependable rental investments.",
    points: ["Low-density communities", "Efficient 2 & 3 BHK plans", "Strong rental demand"],
    image: "/assets/projects/delight-residency.jpg",
  },
  {
    id: "farm-lands",
    icon: "Sprout",
    title: "Farm Lands",
    short: "Managed farmland estates in the green belt around Hosur's countryside.",
    description:
      "Fenced, water-secured farm parcels in Hosur's lush hinterland — ideal for weekend homes, plantation income and long-term land banking. Optional end-to-end plantation management by our agronomy partners.",
    points: ["Fenced & water-secured", "Managed plantation options", "Weekend-home friendly"],
    image: "/assets/gallery/landscape.jpg",
  },
  {
    id: "commercial-properties",
    icon: "Store",
    title: "Commercial Properties",
    short: "High-visibility commercial sites on Hosur's arterial growth corridors.",
    description:
      "Strategically located commercial plots and built spaces along Bagalur Road and NH-44 — positioned for showrooms, clinics, offices and retail, backed by Hosur's industrial growth story.",
    points: ["Arterial road frontage", "High-growth catchments", "Showroom & retail ready"],
    image: "/assets/about/office.jpg",
  },
];

// ---------------- Projects ----------------
export const projects = [
  {
    slug: "adharsta-bhoomi",
    name: "Adharsta Bhoomi",
    tagline: "Foundation. Forever.",
    type: "DTCP Approved Plots",
    status: "Now Selling",
    location: "Bagalur Main Road, Hosur",
    mapQuery: "Bagalur Main Road, Hosur, Tamil Nadu",
    hero: "/assets/projects/adharsta-aerial.jpg",
    gallery: [
      { src: "/assets/projects/adharsta-aerial.jpg", alt: "Aerial view of Adharsta Bhoomi layout" },
      { src: "/assets/gallery/plots.jpg", alt: "Ready-to-build residential plots" },
      { src: "/assets/gallery/road-lights.jpg", alt: "Illuminated blacktop internal roads" },
      { src: "/assets/gallery/park.jpg", alt: "Landscaped children's park" },
    ],
    masterPlan: "/assets/projects/masterplan-srisai.jpg",
    acres: "8.5 Acres",
    units: "51 Premium Plots",
    sizes: "600 – 2,400 sq.ft",
    priceFrom: "₹11.4 Lakhs",
    priceNote: "₹1,899 / sq.ft onwards",
    approval: "DTCP Approved · RERA Registered",
    description:
      "Adharsta Bhoomi is our flagship plotted community on Bagalur Main Road — 51 premium vaastu-aligned plots spread across 8.5 acres. With 9-metre concrete roads, avenue lighting, a dedicated park, clubhouse zone and ready water & EB provision, it is engineered for families who want to build immediately and investors who want land that compounds.",
    highlights: [
      "9-metre concrete roads with avenue plantation",
      "Dedicated park & clubhouse zones within the layout",
      "Underground drainage & piped water provision",
      "Full compound wall with grand entrance arch",
      "10 minutes to Hosur city, 30 minutes to Electronic City",
    ],
    amenities: [
      { icon: "DoorOpen", label: "Grand Entrance Arch" },
      { icon: "Route", label: "Blacktop Roads" },
      { icon: "Lightbulb", label: "Avenue Street Lights" },
      { icon: "Trees", label: "Children's Park" },
      { icon: "Droplets", label: "Water Supply Lines" },
      { icon: "Waves", label: "Underground Drainage" },
      { icon: "Zap", label: "EB Provision" },
      { icon: "ShieldCheck", label: "Compound Wall & Security" },
      { icon: "Compass", label: "100% Vaastu Aligned" },
    ],
    pricing: [
      { unit: "600 sq.ft (20×30)", facing: "East / North", price: "₹11.4 L onwards" },
      { unit: "1,200 sq.ft (30×40)", facing: "East / North / West", price: "₹22.8 L onwards" },
      { unit: "1,500 sq.ft (30×50)", facing: "Corner options", price: "₹28.5 L onwards" },
      { unit: "2,400 sq.ft (40×60)", facing: "Park-facing", price: "₹45.6 L onwards" },
    ],
  },
  {
    slug: "golden-avenue",
    name: "Golden Avenue",
    tagline: "A boulevard address for a golden future.",
    type: "Premium Villa Plots",
    status: "Now Selling",
    location: "Off NH-44, Hosur",
    mapQuery: "NH 44, Hosur, Tamil Nadu",
    hero: "/assets/projects/golden-avenue.jpg",
    gallery: [
      { src: "/assets/projects/golden-avenue.jpg", alt: "Tree-lined grand avenue at Golden Avenue" },
      { src: "/assets/gallery/road-lights.jpg", alt: "Boulevard with street lighting" },
      { src: "/assets/projects/adharsta-aerial.jpg", alt: "Aerial of the plotted enclave" },
      { src: "/assets/gallery/park.jpg", alt: "Central green spine" },
    ],
    masterPlan: "/assets/masterplan/plan-plots.svg",
    acres: "9.2 Acres",
    units: "156 Plots",
    sizes: "1,200 – 2,000 sq.ft",
    priceFrom: "₹24 Lakhs",
    priceNote: "₹1,999 / sq.ft onwards",
    approval: "DTCP Approved · RERA Registered",
    description:
      "Golden Avenue is a boutique, tree-lined enclave of 156 premium villa plots minutes off NH-44. A 60-feet central boulevard, landscaped median and dedicated cycling track give it the character of a private avenue — while its highway proximity makes it one of Hosur's most compelling land investments.",
    highlights: [
      "60ft tree-lined central boulevard",
      "Landscaped median & cycling track",
      "Gated entry with CCTV-monitored gatehouse",
      "Rain-water harvesting across the layout",
      "5 minutes to NH-44, seamless Bengaluru access",
    ],
    amenities: [
      { icon: "DoorOpen", label: "Gated Entry Plaza" },
      { icon: "Route", label: "60ft Grand Boulevard" },
      { icon: "Footprints", label: "Cycling & Jogging Track" },
      { icon: "Trees", label: "Landscaped Median" },
      { icon: "CloudRain", label: "Rainwater Harvesting" },
      { icon: "Zap", label: "Underground Cabling" },
      { icon: "Lightbulb", label: "Solar Street Lights" },
      { icon: "ShieldCheck", label: "CCTV Gatehouse" },
      { icon: "Droplets", label: "Borewell + Piped Water" },
    ],
    pricing: [
      { unit: "1,200 sq.ft (30×40)", facing: "East / North", price: "₹24.0 L onwards" },
      { unit: "1,500 sq.ft (30×50)", facing: "Boulevard-facing", price: "₹30.0 L onwards" },
      { unit: "1,800 sq.ft (36×50)", facing: "Corner / Park-facing", price: "₹36.0 L onwards" },
      { unit: "2,000 sq.ft (40×50)", facing: "Premium corners", price: "₹40.0 L onwards" },
    ],
  },
  {
    slug: "delight-residency",
    name: "Delight Residency",
    tagline: "Move in. Light up.",
    type: "Duplex Villas & Apartments",
    status: "Ready to Move",
    location: "Bagalur, Hosur",
    mapQuery: "Bagalur, Hosur, Tamil Nadu",
    hero: "/assets/projects/delight-residency.jpg",
    gallery: [
      { src: "/assets/projects/delight-residency.jpg", alt: "Delight Residency — villa row elevation render" },
      { src: "/assets/projects/villa-angle.jpg", alt: "Duplex villa side elevation render" },
      { src: "/assets/projects/villa-aerial.jpg", alt: "Aerial render of villa within gated compound" },
      { src: "/assets/projects/villa-interior.jpg", alt: "Duplex villa front elevation render" },
    ],
    masterPlan: "/assets/masterplan/plan-villas.svg",
    acres: "3.8 Acres",
    units: "48 Homes",
    sizes: "2 & 3 BHK · 1,050 – 1,850 sq.ft",
    priceFrom: "₹58 Lakhs",
    priceNote: "All-inclusive pricing available",
    approval: "DTCP Approved · RERA Registered",
    description:
      "Delight Residency is a completed, ready-to-move community of duplex villas and boutique apartments in the heart of Bagalur. Double-height living rooms, skylit stairwells and private terraces come standard — finished with branded fittings and handed over with every approval in place.",
    highlights: [
      "Ready to move — immediate possession & registration",
      "Double-height living spaces with skylit stairwells",
      "Private terraces & modular kitchen provision",
      "Covered car parking for every home",
      "Walking distance to schools, markets & bus stand",
    ],
    amenities: [
      { icon: "House", label: "Duplex Architecture" },
      { icon: "SquareDashed", label: "Private Terraces" },
      { icon: "Zap", label: "Power Backup" },
      { icon: "Droplets", label: "24×7 Water Supply" },
      { icon: "ShieldCheck", label: "Gated Security" },
      { icon: "Trees", label: "Community Greens" },
      { icon: "PlugZap", label: "EV Charging Point" },
      { icon: "Dumbbell", label: "Fitness Corner" },
      { icon: "Compass", label: "Vaastu-Compliant Homes" },
    ],
    pricing: [
      { unit: "2 BHK Apartment · 1,050 sq.ft", facing: "East / West", price: "₹58.0 L onwards" },
      { unit: "3 BHK Apartment · 1,350 sq.ft", facing: "North-East", price: "₹74.0 L onwards" },
      { unit: "3 BHK Duplex · 1,650 sq.ft", facing: "Garden-facing", price: "₹92.0 L onwards" },
      { unit: "3 BHK Duplex · 1,850 sq.ft", facing: "Corner + Terrace", price: "₹1.05 Cr onwards" },
    ],
  },
  {
    slug: "blossom-villas",
    name: "Blossom Villas",
    tagline: "Where life blooms in private.",
    type: "Luxury Gated Villas",
    status: "New Launch",
    location: "Bagalur – Sarjapur Corridor, Hosur",
    mapQuery: "Bagalur Sarjapur Road, Hosur, Tamil Nadu",
    hero: "/assets/projects/blossom-villas.jpg",
    gallery: [
      { src: "/assets/projects/blossom-villas.jpg", alt: "Blossom Villas — luxury villa elevation render" },
      { src: "/assets/projects/villa-brown.jpg", alt: "Alternate luxury villa elevation render" },
      { src: "/assets/projects/villa-interior.jpg", alt: "Duplex villa front elevation render" },
      { src: "/assets/projects/villa-aerial.jpg", alt: "Aerial render of luxury villa & garden" },
    ],
    masterPlan: "/assets/masterplan/plan-villas.svg",
    acres: "6.5 Acres",
    units: "62 Villas",
    sizes: "3 & 4 BHK · 2,100 – 3,400 sq.ft",
    priceFrom: "₹1.2 Crore",
    priceNote: "Early-bird pricing for first 10 villas",
    approval: "DTCP Approved · RERA Applied",
    description:
      "Blossom Villas is our most ambitious address yet — 62 architect-designed luxury villas on the fast-rising Bagalur–Sarjapur corridor. Courtyard-centric plans, floor-to-ceiling glazing, private gardens and a residents-only clubhouse make this Hosur's first truly global villa community.",
    highlights: [
      "Courtyard-centric villas by award-winning architects",
      "Residents-only clubhouse with pool & gym",
      "Private landscaped garden for every villa",
      "Smart-home ready infrastructure",
      "Direct access to Bengaluru via Sarjapur corridor",
    ],
    amenities: [
      { icon: "House", label: "Clubhouse & Lounge" },
      { icon: "Waves", label: "Swimming Pool" },
      { icon: "Dumbbell", label: "Fully-equipped Gym" },
      { icon: "Trees", label: "Linear Park & Greens" },
      { icon: "Footprints", label: "Jogging Loop" },
      { icon: "PlugZap", label: "EV Charging Bays" },
      { icon: "ShieldCheck", label: "24×7 Gated Security" },
      { icon: "CloudRain", label: "Rainwater Harvesting" },
      { icon: "Zap", label: "100% Power Backup" },
    ],
    pricing: [
      { unit: "3 BHK · 2,100 sq.ft", facing: "Garden-facing", price: "₹1.20 Cr onwards" },
      { unit: "3 BHK + Study · 2,600 sq.ft", facing: "Park-facing", price: "₹1.48 Cr onwards" },
      { unit: "4 BHK · 3,000 sq.ft", facing: "Corner + Garden", price: "₹1.72 Cr onwards" },
      { unit: "4 BHK Signature · 3,400 sq.ft", facing: "Pool-facing", price: "₹1.95 Cr onwards" },
    ],
  },
];

export const upcomingProjects = [
  {
    id: "sri-sai-brindhavanam",
    name: "Sri Sai Brindhavanam",
    type: "DTCP Gated Plotted Community",
    location: "Bagalur, Hosur",
    launch: "Now Booking",
    description:
      "A gated plotted community crowned by a grand entrance arch — with 9-metre concrete roads, a dedicated park, clubhouse zone, full compound wall and clear DTCP-approved titles. Premium plots from 600 to 2,400 sq.ft.",
    image: "/assets/upcoming/brindhavanam-gate.jpg",
  },
  {
    id: "njr-pride",
    name: "NJR Pride",
    type: "2 & 3 BHK Luxury Apartments",
    location: "Ganga Nagar (Behind Suzuki Showroom), Hosur",
    launch: "₹49 Lakhs Onwards · Get Ready to Move",
    description:
      "Spacious 2 & 3 BHK luxury apartments in a boutique community at Ganga Nagar — step into your dream home with modern amenities, quality construction and a well-connected Hosur address.",
    image: "/assets/upcoming/njr-pride.jpg",
  },
];

// ---------------- Leadership Team (from cspromotersandbuilders.in/about-us) ----------------
export const teamMembers = [
  {
    name: "Mr. Chandra Shekar N",
    role: "Proprietor & Founder",
    image: "/assets/about/founder.jpg",
  },
  {
    name: "Mr. Shankar",
    role: "Vice President",
    image: "/assets/team/shankar.jpg",
  },
  {
    name: "Mr. Abdul Khader",
    role: "Construction Department Head",
    image: "/assets/team/abdul.jpg",
  },
  {
    name: "Mrs. Hemalatha S",
    role: "Marketing Head",
    image: "/assets/team/hemalatha.jpg",
  },
];

// ---------------- Why Hosur ----------------
export const whyHosur = [
  {
    icon: "Route",
    title: "The Bengaluru Corridor",
    text: "30–40 minutes from Electronic City on NH-44, with the Satellite Town Ring Road and the Bengaluru–Chennai Expressway rewriting commute times.",
  },
  {
    icon: "Factory",
    title: "An Industrial Powerhouse",
    text: "Home to Titan, TVS, Ashok Leyland, Ola Electric's FutureFactory and 2,000+ industries — jobs keep land demand structurally strong.",
  },
  {
    icon: "TrendingUp",
    title: "Compounding Land Values",
    text: "Bagalur-corridor plots have appreciated steadily year on year, outpacing metro benchmarks while entry prices remain accessible.",
  },
  {
    icon: "CloudSun",
    title: "The Little England Climate",
    text: "At 900m above sea level, Hosur offers Bengaluru's weather without its congestion — greener, cooler and measurably more liveable.",
  },
];

// ---------------- Testimonials ----------------
export const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "IT Professional, Bengaluru",
    initials: "RK",
    quote:
      "I compared six layouts in Hosur before choosing Adharsta Bhoomi. The documentation was the cleanest I saw anywhere — EC, patta, DTCP approval, everything was shown upfront. Registration happened in a single day.",
  },
  {
    name: "Dr. Priya Venkatesh",
    role: "Doctor, Hosur",
    initials: "PV",
    quote:
      "We booked our villa plot in Golden Avenue within a week of the site visit. The team was patient, never pushy, and arranged everything from the bank loan to the registration. Truly professional.",
  },
  {
    name: "Mohammed Ismail",
    role: "Business Owner, Krishnagiri",
    initials: "MI",
    quote:
      "This is my third purchase with CS Promoters. Every layout they delivered has appreciated well, and the roads, lights and park were built exactly as promised in the brochure. That consistency is rare.",
  },
  {
    name: "Shalini & Arvind Rao",
    role: "NRIs, Singapore",
    initials: "SA",
    quote:
      "Buying from overseas felt risky until we found CS Promoters. Video walkthroughs, transparent paperwork, and regular photo updates — we completed our purchase in Delight Residency without a single worry.",
  },
];

// ---------------- Timeline (About) ----------------
export const timeline = [
  {
    year: "2011",
    title: "The Foundation Stone",
    text: "Mr. Chandra Shekar N founds CS Promoters & Builders in Hosur with a single promise — land with clean titles, sold with honesty.",
  },
  {
    year: "2013",
    title: "First Landmark Layout",
    text: "Our debut DTCP layout near Bagalur sells out in nine months, setting the template for documentation-first development.",
  },
  {
    year: "2016",
    title: "500 Plots Milestone",
    text: "Crossed 500 delivered plots across Hosur; introduced our signature avenue-plantation and street-lighting standards.",
  },
  {
    year: "2019",
    title: "Into Vertical Living",
    text: "Launched our villa and apartment vertical, carrying plotted-development discipline into construction quality.",
  },
  {
    year: "2022",
    title: "1,000 Happy Families",
    text: "Welcomed our 1,000th family home; expanded into farmland estates and commercial properties.",
  },
  {
    year: "2026",
    title: "The Golden Chapter",
    text: "Blossom Villas launches on the Bagalur–Sarjapur corridor as CS Promoters evolves into Hosur's most trusted full-spectrum developer.",
  },
];

export const coreValues = [
  {
    icon: "ShieldCheck",
    title: "Trust & Transparency",
    text: "Every document on the table before a single rupee changes hands. No fine print, ever.",
  },
  {
    icon: "Hammer",
    title: "Quality Without Compromise",
    text: "Branded materials, engineer-supervised execution and multi-stage audits on every square foot.",
  },
  {
    icon: "Users",
    title: "Customers for Life",
    text: "Over 60% of our sales come from referrals — we earn the second purchase as carefully as the first.",
  },
  {
    icon: "CalendarCheck",
    title: "On Time, Every Time",
    text: "Milestones published upfront and met publicly — from layout infrastructure to villa handover.",
  },
];

// ---------------- Home page data ----------------
export const heroImages = {
  aerial: "/assets/hero/hosur-landmark.jpg",
};

export const marqueeItems = [
  "DTCP Approved Layouts",
  "Premium Villas",
  "Residential Plots",
  "Farm Lands",
  "Apartments",
  "Commercial Properties",
];
