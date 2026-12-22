import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Droplets, Phone, Sparkles } from "lucide-react";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { CTABand, PageHero } from "@/components/Sections";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import { ContactForm } from "@/components/ContactForm";
import { services, getService } from "@/lib/services";
import { site } from "@/lib/site";
import { serviceImages, serviceShowcase } from "@/lib/images";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const cover = serviceImages[s.slug]?.cover;
  const meta = seo[s.slug] ?? { title: `${s.title} in India`, description: s.short };
  return {
    title: meta.title,
    description: meta.description,
    keywords: [s.title, s.menuLabel, `${s.menuLabel} in India`, `${s.menuLabel} Maharashtra`, `${s.menuLabel} Rajasthan`, `${s.menuLabel} Uttar Pradesh`, ...s.services.slice(0, 8).map((i) => i.title)],
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      type: "website",
      url: `/services/${s.slug}`,
      siteName: site.legalName,
      locale: "en_IN",
      title: `${meta.title} | Bhoomi Nirman`,
      description: meta.description,
      ...(cover ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
  };
}

/* Search titles (≤ ~45 chars before " | Bhoomi Nirman") and descriptions (≤ 155 chars). */
const seo: Record<string, { title: string; description: string }> = {
  "water-park-construction": {
    title: "Water Park Construction Company in India",
    description:
      "Turnkey water park construction in India: master planning, wave pools, water slides, lazy rivers, filtration & civil work. Free consultation.",
  },
  "swimming-pool-construction": {
    title: "Swimming Pool Construction in India",
    description:
      "Residential, commercial, infinity & overflow swimming pools with filtration, lighting and decking. Pool contractor based in Vasai, Palghar.",
  },
  "resort-hotel-construction": {
    title: "Resort & Hotel Construction in India",
    description:
      "Resort and hotel construction with pools, water attractions, banquet halls and landscaping, planned and built as one turnkey project.",
  },
  "residential-construction": {
    title: "Villa & Bungalow Construction",
    description:
      "Villas, bungalows, farmhouses and private homes with swimming pools: design, civil construction and finishing by Bhoomi Nirman.",
  },
  "commercial-construction": {
    title: "Commercial Building Construction",
    description:
      "Commercial complexes, offices, showrooms and shops: planning, structural and civil construction and finishing across India.",
  },
  "kids-playground-equipment": {
    title: "Kids Playground Equipment in India",
    description:
      "Kids playground equipment for schools, resorts, parks & societies: multi-play stations, slides, swings, climbers and tyre play, planned & installed.",
  },
  "kids-rope-adventure": {
    title: "Kids Rope Adventure Course & Activities",
    description:
      "Rope adventure courses for kids: rope bridges, tyre bridges, climbing nets, zip lines and swings for resorts, water parks and schools.",
  },
};

const formType: Record<string, string> = {
  "water-park-construction": "water-park",
  "swimming-pool-construction": "swimming-pool",
  "resort-hotel-construction": "resort-hotel",
  "residential-construction": "residential",
  "commercial-construction": "commercial",
  "kids-playground-equipment": "kids-playground",
  "kids-rope-adventure": "rope-adventure",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const Icon = s.icon;
  const others = services.filter((o) => o.slug !== s.slug);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.menuLabel,
    description: `${s.subtitle}. ${s.short}`,
    url: `${site.url}/services/${s.slug}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.services.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title } })),
    },
  };
  const gallery = serviceImages[s.slug].gallery;
  const showcase = serviceShowcase[s.slug];
  // Items can be grouped (e.g. rope adventure activities); numbering runs across groups.
  const groups: { name?: string; items: { it: (typeof s.services)[number]; i: number }[] }[] = [];
  s.services.forEach((it, i) => {
    const last = groups[groups.length - 1];
    if (last && last.name === it.group) last.items.push({ it, i });
    else groups.push({ name: it.group, items: [{ it, i }] });
  });
  const facts = [
    { value: String(s.services.length), label: "Scopes" },
    { value: `${s.process.length}-Stage`, label: "Process" },
    { value: site.serviceArea, label: "Coverage" },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceLd,
          breadcrumbLd(site.url, [
            { name: "Services", path: "/services" },
            { name: s.menuLabel, path: `/services/${s.slug}` },
          ]),
        ]}
      />
      <PageHero
        image={serviceImages[s.slug].cover}
        eyebrow={s.eyebrow}
        title={s.title}
        text={s.subtitle}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.menuLabel }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${formType[s.slug] ?? ""}`} arrow>
            Get Free Consultation
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="ghost">
            <Phone aria-hidden className="size-4" /> {site.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      {/* ───────── INTRO (white, photo collage) ───────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div data-reveal className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950 shadow-glow">
                <Icon aria-hidden className="size-6" />
              </span>
              <Eyebrow>{s.menuLabel}</Eyebrow>
            </div>
            <h2 data-reveal className="mt-5 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-[2.6rem]">
              {s.subtitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              {s.intro.map((p, i) => (
                <p key={i} data-reveal>
                  {p}
                </p>
              ))}
            </div>

            <dl data-reveal className="mt-8 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-poolside">
              {facts.map((f) => (
                <div key={f.label} className="px-3 py-4 text-center sm:px-5">
                  <dd className="text-water-deep font-display text-xl font-extrabold leading-none sm:text-2xl">{f.value}</dd>
                  <dt className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted sm:text-[11px]">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative pb-8 lg:col-span-6 lg:pb-0">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-xl shadow-float-lg">
              <Image
                src={gallery[0].src}
                alt={gallery[0].alt}
                fill
                preload
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-950/45 via-transparent to-transparent" />
            </div>
            <div
              data-ag-float
              className="absolute -bottom-2 -left-2 w-[40%] overflow-hidden rounded-xl border-4 border-white shadow-float-lg sm:-left-6 lg:-bottom-8"
            >
              <div className="relative aspect-[4/5]">
                <Image src={gallery[2].src} alt={gallery[2].alt} fill sizes="22vw" className="object-cover" />
              </div>
            </div>
            <div className="absolute -top-5 right-4 flex items-center gap-3 rounded-xl bg-navy-950 px-4 py-3 text-white shadow-float-lg ring-1 ring-white/10 sm:right-6">
              <span className="ripple-ring relative grid size-10 place-items-center rounded-full bg-aqua-500 text-navy-950">
                <Sparkles aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-aqua-300">Under One Roof</span>
                <span className="block font-display text-sm font-bold">Plan · Build · Handover</span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── WHAT WE BUILD (poolside) ───────── */}
      <section className="bg-poolside relative py-16 sm:py-24">
        <WaveEdge fill="#F6FBFC" position="top" />
        <Container>
          <SectionHeading eyebrow="What We Build" title={s.servicesTitle} />
          <div className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
            {groups.map((g) => (
              <div key={g.name ?? "all"}>
                {g.name && (
                  <div data-reveal className="mb-5 flex items-center gap-3">
                    <h3 className="font-display text-lg font-extrabold text-navy-950 sm:text-xl">{g.name}</h3>
                    <span className="rounded-full bg-aqua-500/12 px-2.5 py-0.5 text-xs font-bold text-aqua-700">{g.items.length}</span>
                    <span aria-hidden className="h-px flex-1 bg-linear-to-r from-aqua-400/50 to-transparent" />
                  </div>
                )}
                <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {g.items.map(({ it, i }) => (
                    <li
                      key={it.title}
                      data-reveal
                      style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
                      className="group relative overflow-hidden rounded-xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-aqua-400/60 hover:shadow-lift sm:p-7"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 transition-transform duration-500 group-hover:scale-x-100"
                      />
                      <div className="flex items-start gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-aqua-50 font-display text-sm font-extrabold text-aqua-700 ring-1 ring-aqua-200 transition-colors duration-300 group-hover:bg-linear-to-b group-hover:from-aqua-400 group-hover:to-aqua-600 group-hover:text-navy-950 group-hover:ring-transparent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-display text-[17px] font-bold leading-snug text-navy-950">{it.title}</h3>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{it.text}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── PHOTO GALLERY (only where supplied) ───────── */}
      {showcase && (
        <section className="relative bg-white py-16 sm:py-24">
          <WaveEdge fill="#ffffff" position="top" />
          <Container>
            <SectionHeading
              eyebrow="Gallery"
              title={
                <>
                  See It <span className="text-water-deep">In Action</span>
                </>
              }
            />
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {showcase.map((photo, i) => (
                <li
                  key={photo.src}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
                  className={i === showcase.length - 1 ? "max-sm:col-span-2" : undefined}
                >
                  <figure className="group relative isolate h-full overflow-hidden rounded-xl bg-navy-950 shadow-float">
                    <div className={`relative ${i === showcase.length - 1 ? "aspect-[3/4] max-sm:aspect-[16/10]" : "aspect-[3/4]"}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/90 to-transparent px-3 pb-3 pt-10 text-[12.5px] font-semibold leading-snug text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-lg:opacity-100">
                      {photo.alt}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ───────── PROCESS (deep water, flowing pipe) ───────── */}
      <section className="bg-deepwater relative py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />
        <Container className="relative">
          <SectionHeading
            tone="light"
            eyebrow="How We Work"
            title={s.processTitle}
            text={`${s.process.length} clear stages from first conversation to final handover.`}
          />
          <ol className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {s.process.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
                className="group relative lg:[&:nth-child(4n)>.pipe]:hidden [&:last-child>.pipe]:hidden"
              >
                <span aria-hidden className="pipe pipe-flow absolute left-full w-5 top-[2.6rem] z-0 hidden h-1 rounded-full lg:block" />
                <div className="relative h-full rounded-xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-aqua-400/45 group-hover:bg-white/[0.09] sm:p-6">
                  <span className="ripple-ring relative z-10 grid size-11 place-items-center rounded-full bg-linear-to-b from-aqua-400 to-aqua-600 font-display text-sm font-extrabold text-navy-950 shadow-glow">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{p.title}</h3>
                  {p.text && <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/70">{p.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ───────── ADD-ONS ───────── */}
      {s.extras && (
        <section className="relative bg-white py-16 sm:py-24">
          <WaveEdge fill="#ffffff" position="top" />
          <Container>
            <SectionHeading
              eyebrow={s.extrasText ? "Where We Build" : "Add-ons"}
              title={s.extrasTitle!}
              text={s.extrasText ?? "Depending on project requirements, we can also incorporate:"}
            />
            <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5 sm:mt-12 sm:gap-3">
              {s.extras.map((e) => (
                <li
                  key={e}
                  data-reveal
                  className="inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-linear-to-b from-white to-aqua-50 px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400 sm:px-5 sm:text-[15px]"
                >
                  <Droplets aria-hidden className="size-4 text-aqua-600" />
                  {e}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ───────── WHY + FORM (poolside) ───────── */}
      <section className="bg-poolside relative py-16 sm:py-24">
        <WaveEdge fill="#F6FBFC" position="top" />
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading align="left" eyebrow="Why Choose Us" title={s.whyTitle} />
            <ul data-reveal className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {s.why.map((w) => (
                <li
                  key={w}
                  className="flex items-center gap-3 rounded-lg border border-line bg-white px-3.5 py-3 shadow-soft transition-colors duration-300 hover:border-aqua-400/60"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[14px] font-semibold leading-snug text-navy-950">{w}</span>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-10">
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-aqua-700">Explore Other Services</p>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {others.map((o) => {
                  const photo = serviceImages[o.slug].cover;
                  return (
                    <li key={o.slug}>
                      <Link
                        href={`/services/${o.slug}`}
                        className="group relative isolate flex h-24 items-end overflow-hidden rounded-lg bg-navy-950 p-3 text-white shadow-soft sm:h-28"
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 20vw, 50vw"
                          className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                        />
                        <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/40 to-transparent transition-colors duration-300 group-hover:from-aqua-700/90" />
                        <span className="flex w-full items-center justify-between gap-2 font-display text-[13px] font-bold leading-tight sm:text-sm">
                          {o.menuLabel}
                          <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div data-reveal className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <div className="relative rounded-xl bg-white p-6 shadow-float-lg ring-1 ring-line sm:p-8">
              <span
                aria-hidden
                className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 sm:inset-x-8"
              />
              <h2 className="text-2xl font-extrabold text-navy-950">{s.cta.title}</h2>
              <p className="mt-2 text-muted">Share a few details and our team will get back to you.</p>
              <div className="mt-6">
                <ContactForm defaultType={formType[s.slug]} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABand title={s.cta.title} text={s.cta.text} signature={s.cta.signature} image={serviceImages[s.slug].gallery[1]} />
    </>
  );
}
