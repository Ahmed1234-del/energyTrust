export const siteConfig = {
  name: "Energy Trust Sarl",
  legalName: "Energy Trust Sarl",
  logo: "/logo.png",
  logoWidth: 480,
  logoHeight: 270,
  tagline: "Reliability in Every Litre, Commitment in Every Deal.",
  headline: "Powering East Africa's Energy Future",
  description:
    "Energy Trust Sarl is a trusted provider of petroleum products and transportation solutions in Lubumbashi, DRC — delivering reliable, efficient, and safe fuel importation, trading, and logistics across East and Central Africa.",
  url: "https://www.energytrustsarl.com",
  locale: "en",
  location: {
    city: "Lubumbashi",
    country: "Democratic Republic of the Congo",
    countryCode: "CD",
    address: "Lubumbashi, Lualaba, Manono, DRC",
  },
  contact: {
    phone: "+243 856 173 736",
    phoneHref: "tel:+243856173736",
    email: "info@energytrustsarl.com",
    emailHref: "mailto:info@energytrustsarl.com",
  },
  keywords: [
    "Energy Trust Sarl",
    "Energy Trust",
    "petroleum products DRC",
    "fuel importation Lubumbashi",
    "diesel supplier Congo",
    "petrol trading East Africa",
    "sulphur transport logistics",
    "bulk fuel transport",
    "PBPA compliant petroleum",
    "cross-border fuel movement",
    "energy trading Central Africa",
  ],
} as const;

export const aboutContent = {
  title: "About Energy Trust Sarl",
  summary:
    "Energy Trust Sarl is a trusted provider of petroleum products and transportation solutions, dedicated to delivering reliable, efficient, and safe services to businesses and communities.",
  detail:
    "With a strong commitment to operational excellence, we specialize in the supply, distribution, and transportation of fuel and related petroleum products across diverse sectors throughout the Democratic Republic of the Congo and the wider East and Central African region.",
} as const;

export const coreServices = [
  {
    id: "importation",
    title: "Importation",
    description:
      "PBPA framework-compliant structured petroleum importation with strong supply chain partnerships and full regulatory compliance.",
    icon: "import",
  },
  {
    id: "trading",
    title: "Trading",
    description:
      "Reliable trading of diesel, petrol, and sulphur products for industrial, commercial, and regional market needs.",
    icon: "trading",
  },
  {
    id: "transportation",
    title: "Transportation",
    description:
      "Bulk fuel transport, specialized sulphur product movement, and safe cross-border fuel delivery across East and Central Africa.",
    icon: "transport",
  },
  {
    id: "logistics",
    title: "Logistics",
    description:
      "Depot coordination, uplift management, and end-to-end logistics ensuring safe, efficient, and timely delivery.",
    icon: "logistics",
  },
] as const;

export const products = [
  {
    id: "diesel",
    name: "Diesel (AGO)",
    category: "Petroleum Product",
    description:
      "Automotive Gas Oil — premium diesel for industrial machinery, commercial fleets, power generation, and heavy transport throughout DRC and the region.",
    highlights: ["Industrial machinery", "Commercial fleets", "Power generation", "Heavy transport"],
  },
  {
    id: "petrol",
    name: "Petrol (PMS)",
    category: "Petroleum Product",
    description:
      "Premium Motor Spirit — clean, high-quality petrol for passenger vehicles, light commercial vehicles, and all petrol engine applications.",
    highlights: ["Passenger vehicles", "Light commercial fleets", "All petrol engines", "Regional distribution"],
  },
  {
    id: "sulphur",
    name: "Sulphur",
    category: "Industrial Product",
    description:
      "Industrial-grade sulphur in granular and liquid form — essential for fertiliser production, chemical processing, and mining operations.",
    highlights: ["Granular & liquid grades", "Fertiliser production", "Chemical processing", "Mining operations"],
  },
] as const;

export const logisticsCapabilities = [
  "Bulk fuel transport — diesel and petrol delivery",
  "Specialized sulphur product transportation",
  "Depot coordination and uplift management",
  "Cross-border fuel movement across East and Central Africa",
  "Safe, efficient, and timely delivery",
] as const;

export const values = [
  {
    title: "Integrity",
    description:
      "Honesty and full transparency in every transaction, partnership, and communication. We do what we say.",
  },
  {
    title: "Reliability",
    description:
      "Consistent, uninterrupted energy supply and delivery — ensuring your operations never miss a beat.",
  },
  {
    title: "Safety",
    description:
      "Safety-first operations — every transport run and handling procedure meets the highest standards.",
  },
  {
    title: "Professionalism",
    description:
      "High service standards, structured processes, and skilled personnel delivering excellence every time.",
  },
  {
    title: "Customer Focus",
    description:
      "Long-term partnerships built on trust, responsiveness, and genuine commitment to client success.",
  },
  {
    title: "Excellence",
    description:
      "Continuous improvement and operational excellence across our supply chain, logistics, and client service.",
  },
] as const;

export const whyChooseUs = [
  "Full PBPA compliance — structured, legal, and transparent petroleum importation",
  "Strong coordination with depots and regulatory authorities for seamless operations",
  "Specialised sulphur handling and transport — a unique and critical market capability",
  "Reliable cross-border fuel movement across East and Central Africa",
  "Customer-centred service delivery — long-term partnerships, not one-time transactions",
  "Professional team with deep industry knowledge and hands-on operational experience",
] as const;

export const mission = {
  title: "Our Mission",
  headline: "Deliver Efficient & Reliable Energy Solutions",
  body: "To deliver efficient, compliant, and reliable energy solutions while upholding the highest standards of integrity and professionalism — powering businesses, transport networks, and economies across the region, every day.",
} as const;

export const vision = {
  title: "Our Vision",
  headline: "Leading Energy Company in East & Central Africa",
  body: "To be the leading and most trusted energy trading and logistics company in East and Central Africa, recognised for operational excellence, regional reach, and an unwavering commitment to reliable, compliant energy supply across industries and communities.",
} as const;

export const footerQuote =
  "Committed to building long-term partnerships by delivering dependable energy solutions and operational excellence across East and Central Africa.";

export const fleetShowcase = {
  title: "Our Fleet & Infrastructure",
  subtitle:
    "A modern, professionally maintained fleet and storage infrastructure — built for safe, reliable petroleum delivery across the region.",
  featured: {
    src: "/images/fleet-lineup.png",
    alt: "Energy Trust Sarl branded petroleum tanker trucks lined up at depot",
    title: "Professional Tanker Fleet",
    caption:
      "A fully branded fleet of bulk fuel tankers — ready for diesel, petrol, and cross-border delivery operations at scale.",
    width: 1024,
    height: 380,
  },
  gallery: [
    {
      src: "/images/tanker-truck.png",
      alt: "Energy Trust Sarl petroleum tanker truck on the road",
      title: "Road-Ready Bulk Transport",
      caption:
        "High-capacity tankers equipped for long-haul fuel movement with full safety compliance and professional branding.",
      width: 1024,
      height: 736,
    },
    {
      src: "/images/storage-tanks.png",
      alt: "Energy Trust Sarl petroleum storage tanks at facility",
      title: "Strategic Storage Capacity",
      caption:
        "Secure bulk storage infrastructure supporting importation, trading, and depot coordination across our supply chain.",
      width: 1024,
      height: 620,
    },
  ],
  highlights: [
    {
      title: "Branded Fleet",
      description: "Professionally maintained tankers clearly identified for trusted, accountable delivery.",
    },
    {
      title: "Bulk Capacity",
      description: "Multi-compartment tankers supporting 10,000L to 20,000L loads for flexible supply needs.",
    },
    {
      title: "End-to-End Operations",
      description: "From storage and depot coordination to road transport — integrated logistics under one roof.",
    },
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#fleet", label: "Fleet" },
  { href: "#products", label: "Products" },
  { href: "#values", label: "Values" },
  { href: "#contact", label: "Contact" },
] as const;
