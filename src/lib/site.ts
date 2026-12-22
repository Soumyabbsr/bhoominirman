export const site = {
  /** Live domain. Override with NEXT_PUBLIC_SITE_URL if the site moves. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bhoominirman.com").replace(/\/$/, ""),
  name: "Bhoomi Nirman",
  legalName: "Bhoomi Nirman Builder & Developers Pvt. Ltd.",
  tagline: "Building Dreams. Creating Landmarks.",
  description:
    "Waterpark design, hydraulic engineering, wave pools, water slides, swimming pools, resort aquatic facilities, and turnkey construction across India.",
  phone: "9702222110",
  phoneDisplay: "+91 97022 22110",
  phoneHref: "tel:+919702222110",
  whatsappHref:
    "https://wa.me/919702222110?text=" +
    encodeURIComponent("Hello Bhoomi Nirman, I would like to discuss a waterpark or aquatic construction project."),
  email: "sunilprajapati@bhoominirman.com",
  serviceArea: "All India",
  headOffice: {
    line1: "MK Star Compound, Gala No. 04/192, Jabar Pada,",
    line2: "Nala Sopara Phata, Vasai East, Palghar 401208, Maharashtra",
    street: "MK Star Compound, Gala No. 04/192, Jabar Pada, Nala Sopara Phata",
    locality: "Vasai East",
    region: "Maharashtra",
    postalCode: "401208",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("MK Star Compound, Jabar Pada, Nala Sopara Phata, Vasai East, Palghar 401208, Maharashtra"),
  },
  branches: ["Rajasthan", "Uttar Pradesh"],
  pillars: ["Design", "Planning", "Construction", "Execution"],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;
