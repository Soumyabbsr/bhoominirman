import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp, MobileActionBar, RevealObserver } from "@/components/Interactive";
import { EnquiryPopup } from "@/components/EnquiryPopup";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Water Park & Swimming Pool Construction in India | Bhoomi Nirman",
    template: "%s | Bhoomi Nirman",
  },
  description:
    "Water park, wave pool, water slide & swimming pool construction company in India. Vasai (Mumbai) head office, Rajasthan & UP branches. Call +91 97022 22110.",
  applicationName: site.name,
  keywords: [
    "Bhoomi Nirman",
    "Bhoomi Nirman Builder and Developers",
    "water park construction company in India",
    "water park builder",
    "water park construction Maharashtra",
    "water park construction Mumbai",
    "water park construction Rajasthan",
    "water park construction Uttar Pradesh",
    "wave pool construction",
    "water slide manufacturer and installation",
    "lazy river construction",
    "swimming pool construction company",
    "swimming pool contractor Vasai",
    "swimming pool contractor Palghar",
    "swimming pool filtration plant",
    "resort and hotel construction",
    "kids playground equipment",
    "rope adventure course",
    "turnkey water park developer",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "construction",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.legalName,
    title: "Bhoomi Nirman – Water Park & Swimming Pool Construction in India",
    description:
      "Water parks, wave pools, water slides, swimming pools, resorts and kids play zones – planned, engineered and built across India.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhoomi Nirman – Water Park & Swimming Pool Construction in India",
    description: "Water parks, wave pools, slides, swimming pools and turnkey construction across India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#092D43",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: [site.name, "Bhoomi Nirman Builder and Developers"],
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/logo-mark.png`,
    image: `${site.url}/opengraph-image.jpg`,
    telephone: "+91-" + site.phone,
    email: site.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.headOffice.street,
      addressLocality: site.headOffice.locality,
      addressRegion: site.headOffice.region,
      postalCode: site.headOffice.postalCode,
      addressCountry: "IN",
    },
    hasMap: site.headOffice.mapsHref,
    areaServed: [
      { "@type": "Country", name: "India" },
      ...["Maharashtra", ...site.branches].map((name) => ({ "@type": "State", name })),
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-" + site.phone,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
    knowsAbout: [
      "Water park construction",
      "Wave pools",
      "Water slides",
      "Lazy rivers",
      "Swimming pool construction",
      "Pool filtration systems",
      "Resort and hotel construction",
      "Kids playground equipment",
      "Rope adventure courses",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    alternateName: site.legalName,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#business` },
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-sun-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-950"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <FloatingWhatsApp />
        <RevealObserver />
        <EnquiryPopup />
        <JsonLd data={orgJsonLd} />
      </body>
    </html>
  );
}
