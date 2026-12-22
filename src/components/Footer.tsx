import Link from "next/link";
import { ArrowRight, ArrowUp, Droplets, Mail, MapPin, Phone, Building2 } from "lucide-react";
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
    <footer className="relative overflow-hidden bg-[#04151F] pb-24 text-white/75 lg:pb-0">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/70 to-transparent" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(55% 40% at 50% 0%, rgb(8 184 196 / 0.12), transparent 70%)" }}
      />
      {/* Brand Signature Header */}
      <div className="relative border-b border-white/10">
        <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo tone="light" />
          <div className="flex flex-col gap-1 sm:text-right">
            <p className="font-display text-base font-bold tracking-wide text-water-soft">{site.tagline}</p>
            <p className="text-xs tracking-wider text-aqua-300/90 uppercase">
              Pan-India Waterpark, Aquatic &amp; Turnkey Construction
            </p>
          </div>
        </Container>
      </div>

      {/* Main Directory */}
      <Container className="relative grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-12 lg:py-14">
        <div className="col-span-2 lg:col-span-4 lg:pr-8">
          <h2 className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            <span aria-hidden className="h-px w-5 bg-gradient-to-r from-aqua-400 to-transparent" />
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
          <h2 className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            <span aria-hidden className="h-px w-5 bg-gradient-to-r from-aqua-400 to-transparent" />
            Navigation
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navigationLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block text-white/75 transition duration-200 hover:translate-x-1 hover:text-aqua-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            <span aria-hidden className="h-px w-5 bg-gradient-to-r from-aqua-400 to-transparent" />
            Divisions
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-block text-white/75 transition duration-200 hover:translate-x-1 hover:text-aqua-200">
                  {s.menuLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services#more" className="inline-block text-white/75 transition duration-200 hover:translate-x-1 hover:text-aqua-200">
                Interior &amp; Infrastructure
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h2 className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
            <span aria-hidden className="h-px w-5 bg-gradient-to-r from-aqua-400 to-transparent" />
            Contact Desk
          </h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a href={site.phoneHref} className="group flex items-center gap-3 text-white/85 transition-colors hover:text-sun-400">
                <span className="grid size-8 shrink-0 place-items-center rounded-full ring-1 bg-sun-400/15 text-sun-400 ring-sun-400/30"><Phone aria-hidden className="size-3.5" /></span>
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
                <span className="grid size-8 shrink-0 place-items-center rounded-full ring-1 bg-[#25D366]/15 text-[#25D366] ring-[#25D366]/30"><WhatsAppIcon className="size-3.5" /></span>
                <span className="font-semibold">WhatsApp Consultation</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-white/85 transition-colors hover:text-aqua-300">
                <span className="grid size-8 shrink-0 place-items-center rounded-full ring-1 bg-aqua-400/15 text-aqua-300 ring-aqua-400/30"><Mail aria-hidden className="size-3.5" /></span>
                <span className="text-[13.5px] font-medium">
                  {site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.headOffice.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-white/70 transition-colors hover:text-aqua-200"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/5 text-aqua-300 ring-1 ring-white/15"><MapPin aria-hidden className="size-3.5" /></span>
                <span className="text-[13px] leading-relaxed">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-aqua-300">Head Office</span>
                  {site.headOffice.line1} {site.headOffice.line2}
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/5 text-aqua-300 ring-1 ring-white/15"><Building2 aria-hidden className="size-3.5" /></span>
              <span className="text-[13px] leading-relaxed">
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-aqua-300">Branches</span>
                {site.branches.join(" · ")}
              </span>
            </li>
          </ul>
        </div>
      </Container>

      {/* Legal Bottom Bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <Container className="flex flex-col gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName} All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-4">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 uppercase tracking-[0.14em] text-white/45">
              {["Design", "Planning", "Engineering", "Execution"].map((p, i) => (
                <span key={p} className="flex items-center gap-2">
                  {i > 0 && <Droplets aria-hidden className="size-3 text-aqua-400/60" />}
                  {p}
                </span>
              ))}
            </p>
            <a
              href="#"
              aria-label="Back to top"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:-translate-y-0.5 hover:border-aqua-400/50 hover:text-white"
            >
              <ArrowUp aria-hidden className="size-3.5" />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
