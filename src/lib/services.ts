import {
  Waves,
  Droplets,
  Hotel,
  House,
  Building2,
  PaintRoller,
  Factory,
  type LucideIcon,
} from "lucide-react";

export type ServiceItem = { title: string; text: string };
export type ProcessStep = { title: string; text?: string };

export type Service = {
  slug: string;
  menuLabel: string;
  short: string;
  icon: LucideIcon;
  accent: "aqua" | "navy" | "sun";
  featured?: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string[];
  servicesTitle: string;
  services: ServiceItem[];
  processTitle: string;
  process: ProcessStep[];
  extrasTitle?: string;
  extras?: string[];
  whyTitle: string;
  why: string[];
  cta: { title: string; text: string; signature: string };
  imageSlots: string[];
};

export const services: Service[] = [
  {
    slug: "water-park-construction",
    menuLabel: "Water Park Construction",
    short: "Master planning, wave pools, slides, lazy rivers, filtration and complete project execution.",
    icon: Waves,
    accent: "aqua",
    featured: true,
    eyebrow: "Water Park Construction",
    title: "Water Park Construction Services",
    subtitle: "Complete Water Park Planning, Design & Construction Solutions Across India",
    intro: [
      "At Bhoomi Nirman Builder & Developers Pvt. Ltd., we specialize in complete water park planning, designing, engineering and construction solutions. We help investors, developers, resort owners and entrepreneurs transform their ideas into exciting and professionally developed water park destinations.",
      "From initial concept planning and architectural layouts to civil construction, water attractions, mechanical systems, filtration and final project execution, we provide comprehensive water park development solutions under one roof.",
      "Whether you are planning a small water park, family entertainment destination or a large commercial water park, our team works to deliver customized solutions according to your available land area, project requirements and budget.",
    ],
    servicesTitle: "Our Water Park Construction Services",
    services: [
      { title: "Complete Water Park Planning & Design", text: "Concept development, master planning, site layout, attraction planning, architectural drawings and project estimation." },
      { title: "Wave Pool Construction", text: "Design and construction of wave pools with suitable circulation, filtration and wave generation systems." },
      { title: "Water Slides Installation", text: "Planning and installation of different water slides, including family slides, high-speed slides, open body slides and other water attractions." },
      { title: "Rain Dance Construction", text: "Development of rain dance areas with shower systems, music arrangements, lighting and entertainment features." },
      { title: "Waterfall & Water Features", text: "Construction of artificial waterfalls, water curtains, fountains and decorative water attractions." },
      { title: "Kids Water Play Systems", text: "Children's water play areas with mushroom fountains, water umbrellas, splash pads, tipping buckets and jungle-themed play systems." },
      { title: "Lazy River Construction", text: "Development of lazy river attractions with water circulation and filtration arrangements." },
      { title: "Swimming Pool Construction", text: "Construction of adult pools, kids pools, family pools, activity pools and recreational swimming pools." },
      { title: "Filtration & Mechanical Systems", text: "Installation of filtration plants, pumps, sand filters, pipelines, circulation systems and water treatment equipment." },
      { title: "Adventure & Entertainment Zones", text: "Rope courses, adventure activities, kids playgrounds, amusement zones and recreational attractions." },
      { title: "Civil & Structural Construction", text: "Excavation, PCC, RCC, waterproofing, plastering, tiling, deck construction, equipment rooms and other civil works." },
      { title: "Complete Water Park Project Execution", text: "Coordinated execution of approved designs, civil works, equipment installation, system testing and project handover." },
    ],
    processTitle: "Our Water Park Development Process",
    process: [
      { title: "Client Consultation", text: "Understanding your business vision, investment budget, project requirements and development objectives." },
      { title: "Site Inspection & Feasibility", text: "Evaluating land area, site conditions, accessibility and development possibilities." },
      { title: "Master Planning & Layout Design", text: "Preparing water park layouts, attraction zones, visitor movement plans and conceptual designs." },
      { title: "Estimation & Project Proposal", text: "Preparing detailed project estimates, BOQ, material specifications and equipment requirements." },
      { title: "Civil Construction & Development", text: "Executing excavation, RCC structures, swimming pools, water attractions, decks and associated construction works." },
      { title: "Equipment Installation", text: "Installing water slides, pumps, filtration plants, pipelines, water play systems and other approved equipment." },
      { title: "Testing & Commissioning", text: "Conducting applicable inspections, equipment testing, water circulation checks and safety verification." },
      { title: "Final Handover", text: "Completing the agreed scope of work and handing over the project with relevant documentation." },
    ],
    whyTitle: "Why Choose Bhoomi Nirman for Water Park Construction?",
    why: [
      "Complete Water Park Development Solutions",
      "Planning, Designing & Construction Under One Roof",
      "Customized Water Park Layouts",
      "Swimming Pool & Water Attraction Expertise",
      "Civil Construction & Equipment Installation",
      "Filtration & Mechanical System Solutions",
      "Project-Based Cost Estimation",
      "Quality & Safety-Focused Execution",
      "Project Services Across India",
    ],
    cta: {
      title: "Build Your Dream Water Park with Bhoomi Nirman!",
      text: "Planning to start a new water park business or develop an existing resort with exciting water attractions? Whether you have a small plot or a large land area, we can help you plan and develop a water park project according to your requirements and budget. Get in touch for project consultation, layout planning and construction quotations.",
      signature: "From Concept to Creation, We Build Water Park Experiences.",
    },
    imageSlots: ["Water park aerial view", "Wave pool", "Water slides tower", "Kids splash zone"],
  },
  {
    slug: "swimming-pool-construction",
    menuLabel: "Swimming Pool Construction",
    short: "Residential, commercial, infinity and overflow pools with filtration, lighting and decking.",
    icon: Droplets,
    accent: "aqua",
    eyebrow: "Swimming Pool Construction",
    title: "Swimming Pool Construction Services",
    subtitle: "Designing & Building Beautiful Swimming Pools with Quality, Safety & Excellence",
    intro: [
      "Bhoomi Nirman Builder & Developers Pvt. Ltd. provides complete swimming pool construction solutions across India, from concept planning and design to civil construction, filtration system installation and final project execution.",
      "We design and construct swimming pools for homes, farmhouses, hotels, resorts, clubs, marriage gardens, schools and commercial properties. Whether you need a compact residential pool or a large commercial swimming pool, we offer solutions based on your space, requirements and budget.",
    ],
    servicesTitle: "Our Swimming Pool Construction Services",
    services: [
      { title: "Residential Swimming Pools", text: "Beautiful and functional swimming pools for homes, villas, bungalows, farmhouses and private properties." },
      { title: "Commercial Swimming Pools", text: "Swimming pool construction for hotels, resorts, clubs, gyms, schools and recreational facilities." },
      { title: "Overflow Swimming Pools", text: "Modern overflow pools with perimeter overflow channels for a clean water surface and elegant appearance." },
      { title: "Skimmer Swimming Pools", text: "Practical and cost-effective pool systems designed for residential and commercial applications." },
      { title: "Infinity Swimming Pools", text: "Stylish infinity-edge pools designed to create a seamless visual effect with the surrounding landscape." },
      { title: "Kids Swimming Pools", text: "Specially designed shallow pools for children with suitable dimensions and age-appropriate water features." },
      { title: "Swimming Pool Filtration Systems", text: "Installation of filtration equipment, pumps, sand filters, pipelines, valves and other essential pool circulation components." },
      { title: "Swimming Pool Maintenance", text: "Pool cleaning, filtration system servicing, water circulation checks and regular maintenance solutions." },
    ],
    processTitle: "Complete Swimming Pool Construction Solutions",
    process: [
      { title: "Site Inspection & Pool Planning" },
      { title: "Swimming Pool Design & Layout" },
      { title: "Pool Size, Shape & Depth Planning" },
      { title: "Excavation & Earthwork" },
      { title: "PCC & RCC Construction" },
      { title: "Waterproofing & Internal Plaster" },
      { title: "Swimming Pool Tiles & Finishing" },
      { title: "Plumbing & Pipeline Installation" },
      { title: "Filtration Plant & Pump Installation" },
      { title: "Underwater Pool Lighting" },
      { title: "Overflow Grating & Deck Area Development" },
      { title: "Testing, Commissioning & Handover" },
    ],
    extrasTitle: "Swimming Pool Features & Add-On Options",
    extras: [
      "Waterfalls & Water Curtains",
      "Rain Dance Systems",
      "Jacuzzi & Bubble Systems",
      "Pool Fountains",
      "Pool Ladders & Handrails",
      "Pool Decking & Granite Finishing",
      "Pool Safety Features",
      "Kids Water Play Systems",
    ],
    whyTitle: "Why Choose Bhoomi Nirman?",
    why: [
      "Complete Swimming Pool Solutions Under One Roof",
      "Design, Civil Construction & Equipment Installation",
      "Residential and Commercial Pool Solutions",
      "Project Planning According to Site and Budget",
      "Quality-Focused Construction Approach",
      "Services Available Across India",
    ],
    cta: {
      title: "Build Your Dream Swimming Pool with Us",
      text: "Planning to construct a swimming pool for your home, farmhouse, hotel, resort, club or commercial property? Contact us for complete swimming pool planning, designing and construction solutions.",
      signature: "Quality, Safety & Excellence in Every Pool.",
    },
    imageSlots: ["Infinity pool", "Overflow pool at night", "Pool filtration room"],
  },
  {
    slug: "resort-hotel-construction",
    menuLabel: "Resort & Hotel Construction",
    short: "Luxury resorts, hotels, banquet halls, marriage gardens, cottages and clubhouses.",
    icon: Hotel,
    accent: "navy",
    eyebrow: "Resort & Hotel Construction",
    title: "Resort & Hotel Construction Services",
    subtitle: "Creating Luxury Hospitality Spaces with Quality, Comfort & Excellence",
    intro: [
      "Bhoomi Nirman Builder & Developers Pvt. Ltd. provides complete Resort & Hotel Construction solutions, from initial planning and architectural design to civil construction, finishing and final project execution.",
      "We specialize in developing beautiful, functional and attractive hospitality spaces designed to deliver comfort, luxury and memorable experiences to guests. Whether you are planning a luxury resort, hotel, marriage garden, banquet hall, farm resort, cottage or clubhouse, our team can assist you throughout the construction process.",
    ],
    servicesTitle: "Our Resort & Hotel Construction Services",
    services: [
      { title: "Luxury Resort Construction", text: "Complete construction solutions for luxury resorts with modern amenities, attractive architecture and comfortable guest spaces." },
      { title: "Hotel Construction", text: "Construction of hotels, guest rooms, reception areas, restaurants, lobbies and other hospitality facilities." },
      { title: "Marriage Garden Construction", text: "Beautiful outdoor venues with landscaped gardens, event spaces, pathways and guest facilities." },
      { title: "Banquet Hall Construction", text: "Modern banquet halls designed for weddings, celebrations, corporate events and social functions." },
      { title: "Farm Resort Construction", text: "Farm resorts with cottages, open spaces, gardens, swimming pools and recreational facilities." },
      { title: "Cottage Construction", text: "Comfortable and attractive cottages for resorts, holiday destinations and private properties." },
      { title: "Clubhouse Construction", text: "Clubhouses with indoor and outdoor recreational facilities, lounges and activity spaces." },
    ],
    processTitle: "Complete Construction Solutions – From Design to Execution",
    process: [
      { title: "Project Planning & Site Inspection" },
      { title: "Architectural Design & Layout Planning" },
      { title: "Structural Engineering & Design" },
      { title: "BOQ & Construction Cost Estimation" },
      { title: "Foundation & RCC Construction" },
      { title: "Brickwork, Plaster & Civil Construction" },
      { title: "Electrical & Plumbing Work" },
      { title: "Flooring, Painting & Finishing" },
      { title: "Swimming Pool & Water Features" },
      { title: "Landscape & Outdoor Development" },
      { title: "Interior & Exterior Development" },
      { title: "Final Inspection & Project Handover" },
    ],
    whyTitle: "Why Choose Bhoomi Nirman?",
    why: [
      "Complete Construction Solutions Under One Roof",
      "Planning, Designing & Execution",
      "Quality-Focused Construction Approach",
      "Residential, Commercial & Hospitality Project Expertise",
      "Project Solutions Based on Client Requirements and Budget",
      "Services Available Across India",
    ],
    cta: {
      title: "Build Your Dream Resort or Hotel with Us",
      text: "Planning to develop a luxury resort, hotel, marriage garden, banquet hall, farm resort, cottages or clubhouse? Connect with us for professional project planning and construction solutions.",
      signature: "From Design to Execution.",
    },
    imageSlots: ["Resort exterior", "Hotel lobby", "Banquet hall"],
  },
  {
    slug: "residential-construction",
    menuLabel: "Residential Construction",
    short: "Houses, bungalows, duplexes, villas, apartments, farmhouses and turnkey homes.",
    icon: House,
    accent: "sun",
    eyebrow: "Residential Construction",
    title: "Residential Construction Services",
    subtitle: "Building Your Dream Home with Quality, Trust & Excellence",
    intro: [
      "At Bhoomi Nirman Builder & Developers Pvt. Ltd., we provide complete residential construction solutions tailored to your lifestyle, requirements and budget. From architectural planning and structural design to civil construction, finishing and final handover, we manage every stage of your home construction project with professionalism and attention to detail.",
      "Whether you are planning to build a modern house, luxury bungalow, duplex, villa, apartment or farmhouse, our team is committed to delivering functional, beautiful and durable spaces.",
    ],
    servicesTitle: "Our Residential Construction Services",
    services: [
      { title: "House Construction", text: "Complete home construction with professional planning, quality materials and skilled execution." },
      { title: "Bungalow Construction", text: "Elegant and customized bungalow designs with modern architecture." },
      { title: "Duplex Construction", text: "Modern duplex homes designed for comfortable family living." },
      { title: "Villa Construction", text: "Premium villas with contemporary architecture and customized features." },
      { title: "Apartment Construction", text: "Residential apartment buildings and multi-unit housing projects." },
      { title: "Farmhouse Construction", text: "Beautiful farmhouse development with outdoor spaces, landscaping and customized facilities." },
      { title: "Turnkey House Construction", text: "From design and planning to material procurement, execution, finishing and handover, as per the agreed scope." },
    ],
    processTitle: "Our Construction Process",
    process: [
      { title: "Client Consultation & Requirement Analysis" },
      { title: "Site Visit & Land Assessment" },
      { title: "Architectural Design & Floor Planning" },
      { title: "Structural Design & Engineering" },
      { title: "Detailed Estimation & BOQ" },
      { title: "Foundation & Civil Construction" },
      { title: "RCC Structure & Brickwork" },
      { title: "Plumbing & Electrical Work" },
      { title: "Flooring, Painting & Finishing" },
      { title: "Final Inspection & Handover" },
    ],
    whyTitle: "Why Choose Bhoomi Nirman?",
    why: [
      "Customized Home Construction Solutions",
      "Professional Engineering & Planning",
      "Quality-Focused Construction",
      "Transparent Cost Estimation",
      "Systematic Project Management",
      "Residential Construction Services Across India",
    ],
    cta: {
      title: "Let's Build Your Dream Home!",
      text: "Planning to build your dream house, bungalow, duplex, villa or farmhouse? Contact us for professional consultation and residential construction solutions tailored to your requirements and budget.",
      signature: "Building Dreams, Creating Better Living Spaces.",
    },
    imageSlots: ["Modern villa", "Bungalow elevation", "Farmhouse"],
  },
  {
    slug: "commercial-construction",
    menuLabel: "Commercial Construction",
    short: "Malls, offices, showrooms, commercial complexes, restaurants and corporate buildings.",
    icon: Building2,
    accent: "navy",
    eyebrow: "Commercial Construction",
    title: "Commercial Construction Services",
    subtitle: "Building Commercial Spaces for Business Growth & Success",
    intro: [
      "At Bhoomi Nirman Builder & Developers Pvt. Ltd., we provide comprehensive commercial construction solutions designed to meet modern business requirements. We specialize in planning, designing and constructing functional, durable and aesthetically appealing commercial spaces.",
      "From small business establishments to large-scale commercial developments, our team focuses on quality construction, professional project management, efficient space planning and timely execution.",
      "Whether you are planning a shopping mall, office building, showroom, commercial complex, restaurant or any other business establishment, we provide customized construction solutions according to your project requirements and budget.",
    ],
    servicesTitle: "Our Commercial Construction Services",
    services: [
      { title: "Shopping Mall Construction", text: "Modern shopping malls with retail spaces, common areas, parking facilities and customer-friendly layouts." },
      { title: "Office Building Construction", text: "Professional office spaces, corporate buildings and business facilities." },
      { title: "Showroom Construction", text: "Attractive and functional showrooms designed to enhance product presentation and customer experience." },
      { title: "Commercial Complex Construction", text: "Multi-purpose commercial buildings with shops, offices and retail spaces." },
      { title: "Restaurant Construction", text: "Modern restaurant, café, food court and hospitality space construction with efficient layouts." },
      { title: "Business Establishment Construction", text: "Customized construction for banks, clinics, institutions, retail outlets and other business facilities." },
      { title: "Corporate Building Construction", text: "Complete construction solutions for corporate offices and institutional buildings." },
    ],
    processTitle: "Our Commercial Construction Process",
    process: [
      { title: "Client Consultation & Requirement Analysis" },
      { title: "Site Inspection & Land Assessment" },
      { title: "Architectural Design & Space Planning" },
      { title: "Structural Design & Engineering" },
      { title: "Detailed Estimation & BOQ Preparation" },
      { title: "Foundation & RCC Structure Construction" },
      { title: "Brickwork & Plastering" },
      { title: "Electrical & Plumbing Installation" },
      { title: "Flooring, Elevation & Interior Finishing" },
      { title: "Quality Inspection & Project Handover" },
    ],
    whyTitle: "Why Choose Bhoomi Nirman?",
    why: [
      "Complete Commercial Construction Solutions",
      "Customized Architectural & Structural Planning",
      "Professional Project Management",
      "Quality-Focused Construction Practices",
      "Transparent Estimation & Cost Planning",
      "Efficient Project Execution",
      "Commercial Construction Services Across India",
    ],
    cta: {
      title: "Build Your Business Space with Bhoomi Nirman!",
      text: "Planning to construct a shopping mall, office building, showroom, commercial complex, restaurant or corporate building? Connect with us for professional consultation and complete commercial construction solutions.",
      signature: "Building Spaces for Business Success.",
    },
    imageSlots: ["Commercial complex", "Office building", "Showroom"],
  },
];

/** Services listed on the home page in the client brief that do not yet have a detail page. */
export const otherServices = [
  {
    title: "Interior & Exterior Designing",
    short: "Interior and exterior design and development for homes, hotels, resorts and commercial spaces.",
    icon: PaintRoller,
  },
  {
    title: "Industrial & Infrastructure Development",
    short: "Industrial projects and infrastructure development with professional planning and execution.",
    icon: Factory,
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
