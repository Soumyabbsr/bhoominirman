import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { WhatsAppIcon } from "./Interactive";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-aqua-500/25 bg-[#04151F] pb-24 text-white/75 lg:pb-0">
      {/* Brand Signature Header */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo tone="light" />
          <div className="flex flex-col gap-1 sm:text-right">
            <p className="font-display text-sm font-bold tracking-wide text-white">{site.tagline}</p>
            <p className="text-xs tracking-wider text-aqua-300/90 uppercase">
              Pan-India Waterpark, Aquatic &amp; Turnkey Construction
            </p>
          </div>
        </Container>
      </div>

      {/* Main Directory */}
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
        <div className="lg:col-span-4 lg:pr-8">
          <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            Company
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {site.legalName} delivers master planning, hydraulic engineering, wave pools, water slides, swimming pools,
            and hospitality construction across India under single-point accountability.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sun-400 transition-colors hover:text-sun-300"
          >
            Schedule a Project Discussion
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            Navigation
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navigationLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            Divisions
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-white/75 transition-colors hover:text-white">
                  {s.menuLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services#more" className="text-white/75 transition-colors hover:text-white">
                Interior &amp; Infrastructure
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            Contact Desk
          </h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a href={site.phoneHref} className="group flex items-center gap-3 text-white/85 transition-colors hover:text-sun-400">
                <Phone aria-hidden className="size-4 shrink-0 text-sun-400" />
                <span className="font-semibold">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-white/85 transition-colors hover:text-aqua-300"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                <span className="font-semibold">WhatsApp Consultation</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-white/85 transition-colors hover:text-aqua-300">
                <Mail aria-hidden className="size-4 shrink-0 text-aqua-300" />
                <span className="text-[13.5px] font-medium">
                  {site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/65">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-aqua-300" />
              <span>All India — Site Inspection &amp; Execution</span>
            </li>
          </ul>
        </div>
      </Container>

      {/* Legal Bottom Bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName} All rights reserved.
          </p>
          <p className="tracking-wide text-white/45">Design · Planning · Engineering · Execution</p>
        </Container>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
