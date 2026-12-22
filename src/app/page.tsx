import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  Droplets,
  HardHat,
  LifeBuoy,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  AquaticSystemsIcon,
  ExecutionProtocolIcon,
  ProjectFootprintIcon,
  TurnkeyDeliveryIcon,
} from "@/components/AquaticIcons";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { HeroSlider } from "@/components/HeroSlider";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/Interactive";
import { AntigravityMotion } from "@/components/AntigravityMotion";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import {
  aquaticServices,
  featuredProjectSlots,
  faqs,
  homepageProcess,
  whyChooseUs,
} from "@/lib/content";
import { FAQ } from "@/components/Sections";
import { img } from "@/lib/images";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

const NAVY_950 = "#061E2B";
const POOLSIDE = "#F6FBFC";
const WHITE = "#ffffff";

const whyIcons = [Workflow, Ruler, ShieldCheck, HardHat, Droplets, ClipboardCheck, LifeBuoy];

const attractions = [
  "Wave Pools",
  "Water Slides",
  "Lazy Rivers",
  "Kids Splash Zones",
  "Infinity Pools",
  "Rain Dance",
  "Filtration Plants",
  "Resort Aquatics",
];

export default function Home() {
  const wp = getService("water-park-construction")!;

  const credibilityMetrics = [
    { icon: AquaticSystemsIcon, value: String(wp.services.length), label: "In-House Aquatic Systems" },
    { icon: ExecutionProtocolIcon, value: `${wp.process.length}-Stage`, label: "Execution Protocol" },
    { icon: ProjectFootprintIcon, value: site.serviceArea, label: "Project Footprint" },
    { icon: TurnkeyDeliveryIcon, value: "Turnkey", label: "Concept to Handover" },
  ];

  const coreCapabilities = [
    { title: "Master Planning", text: "Zoning & attraction mix" },
    { title: "BOQ & Costing", text: "Clear, upfront estimates" },
    { title: "RCC & Waterproofing", text: "Pool-grade structures" },
    { title: "Filtration & Handover", text: "Tested & commissioned" },
  ];

  const [flagshipA, flagshipB, ...specialists] = aquaticServices;

  return (
    <>
      <AntigravityMotion />

      {/* HERO */}
      <HeroSlider />

      {/* ───────── CREDIBILITY BAND (compact, wave-edged into hero) ───────── */}
      <section aria-label="Company credentials" className="relative bg-navy-950 pb-5 text-white sm:pb-7 lg:pb-8">
        <WaveEdge fill={NAVY_950} position="top" />

        <Container className="relative pt-1 pb-2.5 sm:pb-3 lg:pt-2">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {credibilityMetrics.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="group flex items-center gap-2.5 border-white/10 py-3 max-lg:odd:border-r max-lg:odd:pr-3 max-lg:even:pl-3.5 max-lg:nth-[-n+2]:border-b sm:gap-3 lg:justify-center lg:px-4 lg:py-2 lg:first:justify-start lg:first:pl-0 lg:last:justify-end lg:last:pr-0 lg:not-last:border-r"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white shadow-[0_6px_16px_-6px_rgba(8,184,196,0.7)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-9">
                  <Icon className="size-[18px] sm:size-5" />
                </span>
                <div className="min-w-0">
                  <dd className="font-display text-lg font-extrabold leading-none tracking-tight text-white sm:text-xl lg:text-[1.4rem]">
                    {value}
                  </dd>
                  <dt className="mt-1 text-[9.5px] lg:truncate font-bold uppercase leading-tight tracking-[0.1em] text-white/55 sm:text-[10.5px]">
                    {label}
                  </dt>
                </div>
              </div>
            ))}
          </dl>
        </Container>

        {/* Attraction marquee */}
        <div className="marquee relative overflow-hidden border-y border-white/10 py-2.5 sm:py-3" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {attractions.map((a) => (
                  <span key={a} className="flex items-center">
                    <span className="px-4 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-white sm:px-5 sm:text-sm">
                      {a}
                    </span>
                    <Droplets className="size-3.5 shrink-0 text-aqua-400" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-navy-950 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-navy-950 to-transparent sm:w-24" />
        </div>
      </section>

      {/* ───────── CORE CAPABILITIES (sunlit pool, photo bento) ───────── */}
      <section id="services" className="bg-poolside relative scroll-mt-20 py-16 sm:py-24">
        <WaveEdge fill={POOLSIDE} position="top" className="h-6! sm:h-8! lg:h-10!" />
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Core Capabilities"
              title={
                <>
                  Swimming Pool <span className="text-water-deep">Design &amp; Construction</span>
                </>
              }
              text="Expert swimming pool design, structural and hydraulic engineering, advanced filtration systems, and turnkey construction solutions for residential, commercial, and hospitality projects."
            />
            <ButtonLink href="/services" variant="ghostDark" arrow className="shrink-0">
              View All Services
            </ButtonLink>
          </div>

          <div data-ag-stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
            {[flagshipA, flagshipB].map((s) => (
              <div key={s.title} data-ag-card className="lg:col-span-6">
                <ServiceTile service={s} flagship />
              </div>
            ))}
            {specialists.map((s) => (
              <div key={s.title} data-ag-card className="lg:col-span-4">
                <ServiceTile service={s} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── ABOUT (white, photo collage) ───────── */}
      <section className="relative bg-white py-16 sm:py-24">
        <WaveEdge fill={WHITE} position="top" />
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-xl shadow-float-lg sm:aspect-[4/3]">
              <Image
                src={img.waterParkWide.src}
                alt={img.waterParkWide.alt}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-950/50 via-transparent to-transparent" />
            </div>

            {/* inset photo */}
            <div
              data-ag-float
              className="absolute -bottom-8 -right-2 w-[42%] overflow-hidden rounded-xl border-4 border-white shadow-float-lg sm:-right-6"
            >
              <div className="relative aspect-[4/5]">
                <Image src={img.slideRide.src} alt={img.slideRide.alt} fill sizes="22vw" className="object-cover" />
              </div>
            </div>

            {/* floating badge */}
            <div
              data-ag-float
              className="absolute -top-5 left-4 flex items-center gap-3 rounded-xl bg-navy-950 px-4 py-3 text-white shadow-float-lg ring-1 ring-white/10 sm:left-6"
            >
              <span className="ripple-ring relative grid size-10 place-items-center rounded-full bg-aqua-500 text-navy-950">
                <Sparkles aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-aqua-300">
                  Single-Roof Execution
                </span>
                <span className="block font-display text-sm font-bold">Design · Civil · Hydraulics</span>
              </span>
            </div>
          </div>

          <div className="pt-6 lg:col-span-6 lg:pt-0">
            <SectionHeading
              align="left"
              eyebrow="About Bhoomi Nirman"
              title={
                <>
                  One Partner. <span className="text-water-deep">Complete Pool Solutions.</span>
                </>
              }
              text={`${site.legalName} designs, engineers, and builds waterparks, pools, resorts, and commercial projects across India.`}
            />

            <ul className="mt-8 grid grid-cols-2 gap-3">
              {coreCapabilities.map((item, i) => (
                <li
                  key={item.title}
                  className="group relative overflow-hidden rounded-xl border border-line bg-poolside p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400/60 hover:shadow-soft"
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.14em] text-aqua-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 font-display text-[15px] font-bold leading-snug text-navy-950">{item.title}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{item.text}</p>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-aqua-500 to-aqua-300 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/about" variant="secondary" arrow>
                About Us
              </ButtonLink>
              <ButtonLink href="#inquiry" variant="ghostDark">
                Discuss Your Project
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── WHY CHOOSE US (deep water, caustics + bubbles) ───────── */}
      <section className="bg-deepwater relative py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />

        <Container className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              tone="light"
              eyebrow="Why Bhoomi Nirman"
              title={
                <>
                  One Accountable <span className="text-water">Engineering Partner</span>
                </>
              }
              text="From the first site visit to the last circulation test, a single team owns the outcome."
            />
            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/15">
              <Image
                src={img.concrete.src}
                alt={img.concrete.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-sm font-bold text-white">
                Supervised RCC execution on every basin.
              </p>
            </div>
            <div className="mt-7">
              <ButtonLink href="#inquiry" arrow>
                Start Your Project
              </ButtonLink>
            </div>
          </div>

          <ol data-ag-stagger className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {whyChooseUs.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              const featured = idx === 0;
              return (
                <li
                  key={item.title}
                  data-ag-card
                  className={`group relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400/45 hover:bg-white/[0.09] sm:p-6 ${
                    featured ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-linear-to-br from-aqua-400 to-aqua-600 text-navy-950 shadow-glow transition-transform duration-300 group-hover:scale-105">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-[11px] font-bold tracking-[0.16em] text-aqua-300">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className={`mt-0.5 font-display font-bold text-white ${featured ? "text-xl" : "text-base"}`}>
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-white/70">{item.text}</p>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-aqua-400/0 blur-2xl transition-colors duration-500 group-hover:bg-aqua-400/20"
                  />
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ───────── FEATURED DEVELOPMENTS (poolside, photo bento) ───────── */}
      <section id="projects" className="bg-poolside relative scroll-mt-20 py-16 sm:py-24">
        <WaveEdge fill={POOLSIDE} position="top" />
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Portfolio Scopes"
              title={
                <>
                  Featured <span className="text-water-deep">Developments</span>
                </>
              }
              text="Representative scopes across our divisions."
            />
            <ButtonLink href="/projects" variant="secondary" arrow className="shrink-0">
              Explore Projects
            </ButtonLink>
          </div>

          <div data-ag-stagger className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
            {featuredProjectSlots.map((project, idx) => {
              const spanClass =
                idx === 0 ? "md:col-span-2 lg:col-span-7" : idx === 1 ? "lg:col-span-5" : "lg:col-span-4";
              const heightClass = idx < 2 ? "min-h-[300px] sm:min-h-[380px]" : "min-h-[260px] sm:min-h-[300px]";

              return (
                <div key={project.id} data-ag-card className={spanClass}>
                  <Link
                    href={project.href}
                    className={`water-card group flex h-full flex-col justify-end rounded-xl bg-navy-950 p-5 text-white shadow-float sm:p-6 ${heightClass}`}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes={
                        idx === 0
                          ? "(min-width: 1024px) 58vw, 100vw"
                          : idx === 1
                            ? "(min-width: 1024px) 42vw, 100vw"
                            : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      }
                      className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/25 to-transparent"
                    />
                    <span aria-hidden className="water-rise" />

                    <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/25 backdrop-blur-md sm:left-6 sm:top-6">
                      {project.category.split(" · ")[0]}
                    </span>
                    <span
                      aria-hidden
                      className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white text-navy-950 shadow-float transition-all duration-300 group-hover:rotate-45 group-hover:bg-aqua-400 sm:right-6 sm:top-6"
                    >
                      <ArrowUpRight className="size-4.5" />
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-aqua-300">
                      <MapPin aria-hidden className="size-3.5" /> {project.location}
                    </span>
                    <h3
                      className={`mt-1 font-display font-extrabold tracking-tight text-white ${
                        idx < 2 ? "text-2xl sm:text-[1.7rem]" : "text-xl"
                      }`}
                    >
                      {project.name}
                    </h3>
                    <div className="reveal-text">
                      <p className="pt-1.5 text-[13.5px] leading-relaxed text-white/80">{project.description}</p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── PROCESS (white, flowing water pipeline) ───────── */}
      <section className="relative bg-white py-16 sm:py-24">
        <WaveEdge fill={WHITE} position="top" />
        <Container>
          <SectionHeading
            eyebrow="Our Process"
            title={
              <>
                Five Stages to <span className="text-water-deep">Handover</span>
              </>
            }
            text="A disciplined engineering sequence that keeps cost, quality, and timelines visible."
          />

          <div className="relative mt-14">
            {/* horizontal pipe (desktop) */}
            <div
              aria-hidden
              className="pipe-flow absolute left-[10%] right-[10%] top-7 hidden h-1 rounded-full lg:block"
            />
            {/* vertical pipe (mobile) */}
            <div
              aria-hidden
              className="pipe-flow-v absolute bottom-6 left-[26px] top-6 w-1 rounded-full lg:hidden"
            />

            <ol data-ag-stagger className="relative grid gap-5 lg:grid-cols-5 lg:gap-5">
              {homepageProcess.map((stage) => (
                <li
                  key={stage.step}
                  data-ag-card
                  className="group relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  <span className="ripple-ring relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-linear-to-b from-aqua-400 to-aqua-600 font-display text-base font-extrabold text-navy-950 shadow-glow ring-4 ring-white">
                    {stage.step}
                  </span>
                  <div className="flex-1 rounded-xl border border-line bg-white p-5 shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:border-aqua-400/60 group-hover:shadow-lift lg:mt-6 lg:w-full">
                    <h3 className="font-display text-base font-bold leading-snug text-navy-950">{stage.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{stage.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 flex justify-center">
            <ButtonLink href="/process" variant="ghostDark" arrow>
              See the Full Process
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────── AREAS WE SERVE + FAQ (local SEO content) ───────── */}
      <section aria-labelledby="areas-heading" className="bg-poolside relative py-16 sm:py-24">
        <WaveEdge fill={POOLSIDE} position="top" />
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow>Areas We Serve</Eyebrow>
            <h2 id="areas-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-4xl">
              Water Park &amp; Pool Construction <span className="text-water-deep">Across India</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              {site.legalName} is a water park construction and swimming pool construction company headquartered in Vasai
              East, Palghar, in the Mumbai region of Maharashtra, with branches in Rajasthan and Uttar Pradesh. We plan,
              design and build water parks, wave pools, water slides, lazy rivers, swimming pools, resorts, kids playgrounds
              and rope adventure courses for clients anywhere in India.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-white p-4 shadow-soft">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy-950 text-aqua-300">
                <MapPin aria-hidden className="size-5" />
              </span>
              <address className="text-sm not-italic leading-relaxed text-body">
                <strong className="block font-display text-[15px] text-navy-950">Head Office</strong>
                {site.headOffice.line1} {site.headOffice.line2}
                <a
                  href={site.headOffice.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-semibold text-aqua-700 underline-offset-4 hover:underline"
                >
                  View on Google Maps
                </a>
              </address>
            </div>

            <ul aria-label="Regions we serve" className="mt-5 flex flex-wrap gap-2">
              {["Maharashtra", "Mumbai Region", "Palghar & Vasai", ...site.branches, "Pan-India Projects"].map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-aqua-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-navy-900"
                >
                  {r}
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-2 text-sm">
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link
                    href={`/services/${sv.slug}`}
                    className="group inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-aqua-700"
                  >
                    <ArrowRight aria-hidden className="size-3.5 text-aqua-500 transition-transform group-hover:translate-x-0.5" />
                    {sv.menuLabel} in India
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 mb-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-4xl">
              Questions Clients <span className="text-water-deep">Ask Us</span>
            </h2>
            <FAQ items={faqs} />
          </div>
        </Container>
      </section>

      {/* ───────── CONSULTATION (deep water over photo) ───────── */}
      <section
        id="inquiry"
        className="relative isolate scroll-mt-20 bg-navy-950 py-16 text-white sm:py-24"
      >
        <WaveEdge fill={NAVY_950} position="top" />
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <div data-ag-parallax className="absolute -inset-y-12 inset-x-0">
            <Image src={img.waterParkPalms.src} alt="" fill sizes="100vw" className="object-cover opacity-30" />
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/92 to-navy-900/80"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-navy-950 to-transparent" />
        <Bubbles className="-z-10" />

        <Container className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow tone="light">Project Consultation</Eyebrow>
            <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s Build Something <span className="text-water">Extraordinary.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-[17px]">
              Share your site details to discuss layout planning and BOQ estimation.
            </p>

            <div className="mt-8 space-y-3">
              <ContactTile
                href={site.phoneHref}
                label="Phone"
                value={site.phoneDisplay}
                icon={<Phone aria-hidden className="size-4.5" />}
                iconClass="bg-linear-to-b from-sun-400 to-sun-500 text-navy-950"
              />
              <ContactTile
                href={site.whatsappHref}
                external
                label="WhatsApp"
                value="Chat With Our Team"
                icon={<WhatsAppIcon className="size-5" />}
                iconClass="bg-[#128C7E] text-white"
              />
              <ContactTile
                href={`mailto:${site.email}`}
                label="Email"
                value={site.email}
                icon={<Mail aria-hidden className="size-4.5" />}
                iconClass="bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-xl bg-white p-6 text-navy-950 shadow-float-lg ring-1 ring-white/40 sm:p-8">
              <span
                aria-hidden
                className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 sm:inset-x-8"
              />
              <h3 className="font-display text-xl font-extrabold text-navy-950 sm:text-2xl">Request a Consultation</h3>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function ServiceTile({
  service,
  flagship = false,
}: {
  service: (typeof aquaticServices)[number];
  flagship?: boolean;
}) {
  return (
    <Link
      href={service.href}
      className={`water-card group flex h-full flex-col justify-end rounded-xl bg-navy-950 p-5 text-white shadow-float transition-shadow duration-300 hover:shadow-float-lg sm:p-6 ${
        flagship ? "min-h-[300px] sm:min-h-[400px]" : "min-h-[260px] sm:min-h-[300px]"
      }`}
    >
      <Image
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes={flagship ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/30 to-navy-950/5" />
      <span aria-hidden className="water-rise" />

      <div className="absolute inset-x-5 top-5 flex items-center justify-between sm:inset-x-6 sm:top-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-navy-950/45 px-3 py-1.5 font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-white ring-1 ring-white/20 backdrop-blur-md">
          <span className="text-aqua-300">{service.code}</span>
          <span aria-hidden className="h-3 w-px bg-white/30" />
          {flagship ? "Flagship" : "Specialist"}
        </span>
        <span
          aria-hidden
          className="grid size-10 place-items-center rounded-full bg-white/90 text-navy-950 shadow-float transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-aqua-400"
        >
          <ArrowRight className="size-4" />
        </span>
      </div>

      <h3
        className={`font-display font-extrabold tracking-tight text-white ${
          flagship ? "text-2xl sm:text-[1.85rem]" : "text-xl"
        }`}
      >
        {service.title}
      </h3>
      <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-white/80">{service.description}</p>
      <div className="reveal-text">
        <span className="pt-3 text-[13px] font-semibold text-aqua-300">
          <span className="inline-flex items-center gap-1.5">
            Explore capability <ArrowRight aria-hidden className="size-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

function ContactTile({
  href,
  label,
  value,
  icon,
  iconClass,
  external = false,
}: {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
  iconClass: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-xl border border-white/12 bg-white/[0.06] p-3.5 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400/50 hover:bg-white/[0.1]"
    >
      <span className={`grid size-11 shrink-0 place-items-center rounded-lg shadow-float ${iconClass}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">{label}</span>
        <span className="block truncate font-display text-[15px] font-bold transition-colors group-hover:text-aqua-300 sm:text-base">
          {value}
        </span>
      </span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-aqua-300"
      />
    </a>
  );
}
