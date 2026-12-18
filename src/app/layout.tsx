import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp, MobileActionBar, RevealObserver } from "@/components/Interactive";
import { EnquiryPopup } from "@/components/EnquiryPopup";
import { site } from "@/lib/site";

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
  metadataBase: new URL("https://www.bhoominirman.com"),
  title: {
    default: "Waterpark Design, Engineering & Construction Company in India | Bhoomi Nirman",
    template: "%s | Bhoomi Nirman Builder & Developers",
  },
  description:
    "Bhoomi Nirman Builder & Developers Pvt. Ltd. engineers and builds commercial waterparks, wave pools, water slides, lazy rivers, filtration systems, and resort aquatic facilities across India.",
  keywords: [
    "waterpark construction company India",
    "waterpark design and engineering",
    "wave pool construction",
    "water slide installation",
    "lazy river construction",
    "swimming pool construction India",
    "turnkey waterpark builder",
    "resort aquatic facilities",
  ],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: "Bhoomi Nirman – Waterpark Design, Engineering & Turnkey Construction",
    description:
      "From concept and master planning to advanced hydraulic engineering and turnkey construction, we deliver ambitious aquatic entertainment developments across India.",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#092D43",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.legalName,
  alternateName: site.name,
  slogan: site.tagline,
  description: site.description,
  telephone: "+91-" + site.phone,
  email: site.email,
  areaServed: { "@type": "Country", name: "India" },
  url: "https://www.bhoominirman.com",
};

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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
