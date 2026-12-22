import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { CTABand, PageHero } from "@/components/Sections";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import { services, otherServices } from "@/lib/services";
import { pageHeroImages, otherServiceImages, serviceImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Water Park, Pool & Construction Services",
  description:
    "Water parks, wave pools, slides, swimming pools, resorts, homes, commercial buildings, kids playgrounds and rope courses, built across India.",
  alternates: { canonical: "/services" },
};

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const countWord = (n: number) => WORDS[n] ?? String(n);

export default function ServicesPage() {
  const [featured, ...rest] = services;
  const FeaturedIcon = featured.icon;
  const featuredPhoto = serviceImages[featured.slug].cover;

  return (
    <>
      <JsonLd data={breadcrumbLd(site.url, [{ name: "Services", path: "/services" }])} />
      <PageHero
        image={pageHeroImages.services}
        eyebrow="Our Services"
        title="Complete construction & development solutions"
        text="From concept and architectural planning to construction and final execution: residential, commercial, industrial, resort, hotel, swimming pool, water park, kids playground and rope adventure projects."
        crumbs={[{ label: "Services" }]}
      />

      {/* ───────── DIVISIONS ───────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Divisions"
            title={
              <>
                {countWord(services.length)} Divisions. <span className="text-water-deep">One Engineering Team.</span>
              </>
            }
            text="Planning, design and construction under one roof, for every division."
          />

          {/* Featured: Water Parks */}
          <Link
            href={`/services/${featured.slug}`}
            data-reveal
            className="water-card group mt-12 flex min-h-[460px] flex-col justify-end rounded-xl bg-navy-950 p-6 text-white shadow-float-lg sm:min-h-[500px] sm:p-10 lg:p-12"
          >
            <Image
              src={featuredPhoto.src}
              alt={featuredPhoto.alt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="-z-20 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/60 to-navy-950/5 lg:bg-linear-to-r lg:from-navy-950/95 lg:via-navy-950/55 lg:to-transparent"
            />
            <span aria-hidden className="water-rise" />

            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="grid size-11 place-items-center rounded-lg bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950 shadow-glow">
                  <FeaturedIcon aria-hidden className="size-5" />
                </span>
                <span className="rounded-full bg-sun-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
                  Core Speciality
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-[2.6rem]">
                {featured.menuLabel}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/80 sm:text-base">{featured.short}</p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {featured.services.slice(1, 7).map((it) => (
                  <li key={it.title} className="flex items-center gap-2 text-[13.5px] font-medium text-white/90">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-aqua-400/20 text-aqua-300">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {it.title}
                  </li>
                ))}
              </ul>

              <span className="btn-water mt-8 inline-flex min-h-12 items-center gap-2.5 px-6 py-3 text-[15px] font-bold">
                Explore Water Parks
                <span className="-mr-2 grid size-7 place-items-center rounded-full bg-navy-950/12 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight aria-hidden className="size-3.5" />
                </span>
              </span>
            </div>
          </Link>

          {/* Other divisions */}
          <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {rest.map((s, i) => {
              const Icon = s.icon;
              const photo = serviceImages[s.slug].cover;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                  className="water-card group flex min-h-[340px] flex-col justify-end rounded-xl bg-navy-950 p-5 text-white shadow-float sm:min-h-[400px] sm:p-6"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/45 to-navy-950/5" />
                  <span aria-hidden className="water-rise" />

                  <div className="absolute inset-x-5 top-5 flex items-center justify-between sm:inset-x-6 sm:top-6">
                    <span className="grid size-10 place-items-center rounded-lg bg-navy-950/55 text-aqua-300 ring-1 ring-white/25 backdrop-blur-md">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span
                      aria-hidden
                      className="grid size-10 place-items-center rounded-full bg-white/90 text-navy-950 shadow-float transition-all duration-300 group-hover:rotate-45 group-hover:bg-aqua-400"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-aqua-300">
                    {s.services.length} Specialised Scopes
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white">{s.menuLabel}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">{s.short}</p>
                  <div className="reveal-text">
                    <span className="pt-3 text-[13px] font-semibold text-aqua-300">
                      <span className="inline-flex items-center gap-1.5">
                        View division <ArrowRight aria-hidden className="size-3.5" />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── MORE SERVICES (deep water) ───────── */}
      <section id="more" className="bg-deepwater relative scroll-mt-28 py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />

        <Container className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Also Available"
            title={
              <>
                More Ways We <span className="text-water">Can Help</span>
              </>
            }
          />
          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
            {otherServices.map(({ title, short, icon: Icon }) => {
              const photo = otherServiceImages[title];
              return (
                <Link
                  key={title}
                  href="/contact"
                  data-reveal
                  className="water-card group flex min-h-[280px] flex-col justify-end rounded-xl bg-navy-950 p-6 text-white ring-1 ring-white/15 sm:min-h-[320px] sm:p-8"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/55 to-navy-950/10" />
                  <span aria-hidden className="water-rise" />

                  <span className="mb-4 grid size-11 place-items-center rounded-lg bg-linear-to-b from-sun-400 to-sun-500 text-navy-950">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">{title}</h3>
                  <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-white/80">{short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-300">
                    Enquire now <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
        <WaveEdge fill="#061E2B" position="bottom" />
      </section>

      <div className="pt-6 sm:pt-8" />
      <CTABand />
    </>
  );
}
