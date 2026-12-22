import type { Img } from "./images";
import { img } from "./images";

export const commitments = [
  { title: "Quality Construction", text: "Quality materials, skilled execution and site supervision on every project." },
  { title: "Professional Project Management", text: "Systematic planning, coordination and progress tracking from start to handover." },
  { title: "Innovative Design Solutions", text: "Functional, attractive designs planned around your land, usage and budget." },
  { title: "Transparent Business Practices", text: "Detailed BOQ, clear specifications and transparent cost estimation." },
  { title: "Customer Satisfaction", text: "We understand your requirements first and build around your goals." },
  { title: "All India Project Services", text: "Residential, commercial and recreational projects delivered across India." },
];

export const workProcess = [
  { title: "Consultation", text: "Understanding the client's requirements, vision, budget and project objectives." },
  { title: "Site Visit & Analysis", text: "Evaluating the project location, land area, site conditions and technical requirements." },
  { title: "Design & Planning", text: "Preparing architectural concepts, layouts, drawings and project planning." },
  { title: "Estimation & Quotation", text: "Preparing detailed BOQ, material specifications, costing and project proposals." },
  { title: "Construction & Execution", text: "Executing the approved project with proper coordination, quality checks and site supervision." },
  { title: "Final Inspection & Handover", text: "Completing final inspections, testing and project handover as per agreed scope." },
];

export const homepageProcess = [
  {
    step: "01",
    title: "Consultation & Feasibility",
    text: "Plot sizing, site checks & budget scope.",
  },
  {
    step: "02",
    title: "Concept & Master Plan",
    text: "Attraction zoning & architectural layout.",
  },
  {
    step: "03",
    title: "Engineering & BOQ",
    text: "RCC drawings, hydraulics & clear costing.",
  },
  {
    step: "04",
    title: "Construction & Setup",
    text: "Civil pools, slides, pumps & filtration.",
  },
  {
    step: "05",
    title: "Testing & Handover",
    text: "Circulation trials, safety & commissioning.",
  },
];

export type AquaticServiceCard = {
  code: string;
  title: string;
  description: string;
  href: string;
  image: Img;
};

export const aquaticServices: AquaticServiceCard[] = [
  {
    code: "01",
    title: "Waterpark Design & Build",
    description: "Master planning, zoning & turnkey civil execution.",
    href: "/services/water-park-construction",
    image: img.waterParkWide,
  },
  {
    code: "02",
    title: "Water Slides & Towers",
    description: "High-speed, family & multi-lane slide installation.",
    href: "/services/water-park-construction",
    image: img.waterSlides,
  },
  {
    code: "03",
    title: "Wave Pool Engineering",
    description: "RCC wave basins, surge chambers & hydraulics.",
    href: "/services/water-park-construction",
    image: img.wavePool,
  },
  {
    code: "04",
    title: "Swimming Pool Systems",
    description: "Infinity, overflow & commercial RCC pools.",
    href: "/services/swimming-pool-construction",
    image: img.infinityBay,
  },
  {
    code: "05",
    title: "Lazy River & Kids Play",
    description: "Leisure rivers, splash pads & rain dance decks.",
    href: "/services/water-park-construction",
    image: img.lazyRiver,
  },
  {
    code: "06",
    title: "Filtration & Aquatic MEP",
    description: "Sand filters, pumps, balancing tanks & piping.",
    href: "/services/swimming-pool-construction",
    image: img.filtrationPlant,
  },
  {
    code: "07",
    title: "Resort Aquatic Facilities",
    description: "Hotel pools, waterfalls & outdoor leisure zones.",
    href: "/services/resort-hotel-construction",
    image: img.resortPool,
  },
  {
    code: "08",
    title: "Complete Turnkey Solutions",
    description: "Feasibility, BOQ, civil works & final handover.",
    href: "/services/water-park-construction",
    image: img.waterPark,
  },
];

export type FeaturedProjectSlot = {
  id: string;
  name: string;
  category: string;
  location: string;
  description: string;
  href: string;
  image: Img;
};

/*
  Portfolio slots represent core project capabilities until
  client-approved completed project case studies are added.
*/
export const featuredProjectSlots: FeaturedProjectSlot[] = [
  {
    id: "commercial-waterpark",
    name: "Multi-Attraction Waterpark",
    category: "Waterpark · Portfolio Slot",
    location: "Pan-India",
    description: "Wave pool, slide towers, kids zone & filtration plant.",
    href: "/projects",
    image: img.waterParkWide,
  },
  {
    id: "wave-slide-complex",
    name: "Wave Pool & Slide Complex",
    category: "Aquatic · Portfolio Slot",
    location: "Pan-India",
    description: "RCC wave basin with steel slide tower foundations.",
    href: "/projects",
    image: img.wavePool,
  },
  {
    id: "resort-infinity-pool",
    name: "Overflow Infinity Pool",
    category: "Pools · Portfolio Slot",
    location: "Pan-India",
    description: "Infinity-edge pool with lighting & stone deck.",
    href: "/projects",
    image: img.infinitySunset,
  },
  {
    id: "hospitality-resort-aquatics",
    name: "Resort & Aquatic Deck",
    category: "Resorts · Portfolio Slot",
    location: "Pan-India",
    description: "Hospitality construction with pools & rain dance.",
    href: "/projects",
    image: img.hotelCourtyard,
  },
  {
    id: "lazy-river-kids-zone",
    name: "Lazy River & Splash Zone",
    category: "Attractions · Portfolio Slot",
    location: "Pan-India",
    description: "Continuous lazy river & themed kids play.",
    href: "/projects",
    image: img.splashPad,
  },
];

export const whyChooseUs = [
  {
    title: "End-to-End Execution",
    text: "Planning, civil works, attractions & commissioning under one roof.",
  },
  {
    title: "Site-Specific Engineering",
    text: "Layouts engineered around your exact plot and budget.",
  },
  {
    title: "Quality RCC & Waterproofing",
    text: "Supervised structural execution and pool-grade finishes.",
  },
  {
    title: "Specialist Technical Team",
    text: "Civil engineers, architects, estimators & pool technicians.",
  },
  {
    title: "High-Capacity Hydraulics",
    text: "Sized sand filtration plants, pumps & wave systems.",
  },
  {
    title: "Transparent BOQ & Testing",
    text: "Upfront cost clarity and pre-handover hydraulic checks.",
  },
  {
    title: "Post-Handover Support",
    text: "Ongoing filtration servicing and pool maintenance.",
  },
];

export const vision =
  "To become a trusted and recognized construction and development company across India by delivering quality projects, innovative solutions and dependable services.";

export const mission = [
  "To provide comprehensive construction solutions through professional expertise, modern technology, quality materials, transparent practices and customer-focused project execution.",
  "Our mission is to build long-term relationships by delivering value, reliability and excellence in every project we undertake.",
];

export const jobs = [
  { title: "Civil Engineer", qualification: "Diploma / B.Tech in Civil Engineering", experience: "Fresher / Experienced" },
  { title: "Site Engineer", qualification: "Diploma / B.Tech in Civil Engineering", experience: "1–3 Years" },
  { title: "Architect / Interior Designer", qualification: "B.Arch / Interior Design", experience: "1–3 Years" },
  { title: "Project Manager", qualification: "Civil Engineering / Construction Management", experience: "3–5 Years" },
  { title: "Estimation & Billing Engineer", qualification: "Diploma / B.Tech Civil", experience: "1–3 Years" },
  { title: "Sales & Marketing Executive", qualification: "Graduate / MBA", experience: "Fresher / Experienced" },
  { title: "Telecaller / Client Relationship Executive", qualification: "12th Pass / Graduate", experience: "Fresher / Experienced" },
  { title: "Accountant", qualification: "B.Com / M.Com", experience: "1–3 Years" },
  { title: "Swimming Pool & Water Park Technician", qualification: "Relevant Technical Knowledge", experience: "Experienced Candidates Preferred" },
];

export const careerPerks = [
  "Career Growth Opportunities",
  "Professional Work Environment",
  "Learning & Development",
  "Teamwork & Collaboration",
  "Opportunities to Work on Diverse Projects",
  "Professional Growth in the Construction Industry",
];

export const testimonials = [
  {
    quote:
      "From the first site visit to the final handover, the team handled planning, civil work, slides and filtration as one package. Having a single point of contact made our water park project far easier to manage.",
    name: "Client Name",
    role: "Water Park Owner",
    place: "City, State",
    project: "Water Park",
  },
  {
    quote:
      "They planned the layout around our land and budget and gave us a clear BOQ before work began. The infinity pool has become the highlight of our resort.",
    name: "Client Name",
    role: "Resort Director",
    place: "City, State",
    project: "Resort & Swimming Pool",
  },
  {
    quote:
      "Transparent estimation, regular site updates and quality finishing. Our villa was delivered exactly to the agreed drawings.",
    name: "Client Name",
    role: "Homeowner",
    place: "City, State",
    project: "Villa Construction",
  },
];

export const faqs = [
  {
    q: "Do you build water parks on small plots of land?",
    a: "Yes. Whether you have a compact plot or a multi-acre land parcel, we plan the water park layout, attraction mix, and phasing around your available land, requirements, and budget.",
  },
  {
    q: "What is included in your water park construction service?",
    a: "Everything under one roof: concept and master planning, architectural drawings, estimation and BOQ, civil and structural work, wave pools, slides, lazy rivers, kids play systems, filtration and mechanical systems, testing, commissioning and handover.",
  },
  {
    q: "Do you provide a detailed estimate before construction starts?",
    a: "Yes. After consultation and site inspection we prepare a detailed project estimate, BOQ, material specifications and equipment requirements so you can make an informed investment decision.",
  },
  {
    q: "Which areas do you serve?",
    a: "Our head office is in Vasai East, Palghar (Mumbai region, Maharashtra), with branches in Rajasthan and Uttar Pradesh. We execute water park, swimming pool, resort, hotel, residential and commercial construction projects across India.",
  },
  {
    q: "Can you add a swimming pool or water attractions to an existing resort?",
    a: "Yes. We regularly plan pools, rain dance areas, waterfalls, kids splash zones and other water attractions for existing resorts, hotels, farmhouses and clubs.",
  },
  {
    q: "Do you offer swimming pool maintenance?",
    a: "Yes. We provide pool cleaning, filtration system servicing, water circulation checks and regular maintenance solutions.",
  },
];

export const projectCategories = [
  "Water Parks",
  "Swimming Pools",
  "Kids Play & Adventure",
  "Resorts & Hotels",
  "Residential",
  "Commercial",
] as const;

export const projectTypes = [
  { value: "water-park", label: "Turnkey Waterpark Development" },
  { value: "wave-pool-slides", label: "Wave Pool & Water Slides" },
  { value: "swimming-pool", label: "Swimming Pool Construction" },
  { value: "resort-hotel", label: "Resort / Hotel Aquatic Facilities" },
  { value: "lazy-river", label: "Lazy River / Kids Splash Zone" },
  { value: "kids-playground", label: "Kids Playground Equipment" },
  { value: "rope-adventure", label: "Kids Rope Adventure Activities" },
  { value: "residential", label: "Residential (House / Villa / Farmhouse)" },
  { value: "commercial", label: "Commercial (Mall / Office / Showroom)" },
  { value: "industrial", label: "Industrial / Infrastructure" },
  { value: "other", label: "Other" },
];

export const projectBudgets = [
  { value: "under-50l", label: "Under ₹50 Lakhs" },
  { value: "50l-2cr", label: "₹50 Lakhs – ₹2 Crore" },
  { value: "2cr-5cr", label: "₹2 Crore – ₹5 Crore" },
  { value: "5cr-15cr", label: "₹5 Crore – ₹15 Crore" },
  { value: "above-15cr", label: "₹15 Crore+" },
  { value: "need-estimate", label: "Need BOQ / Budget Guidance" },
];
