import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import Image from "next/image";
import {
  ClipboardList,
  Droplets,
  Eye,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Quote,
  ReceiptText,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import { ButtonLink, Container, Photo, SectionHeading } from "@/components/ui";
import { CTABand, PageHero } from "@/components/Sections";
import { commitments, mission, vision } from "@/lib/content";
import { site } from "@/lib/site";
import { img, pageHeroImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us – Water Park & Pool Builders",
  description:
    "Bhoomi Nirman Builder & Developers: water park & swimming pool construction company. Head office Vasai, Palghar; branches in Rajasthan & Uttar Pradesh.",
  alternates: { canonical: "/about" },
};

const commitmentIcons = [ShieldCheck, ClipboardList, Lightbulb, ReceiptText, HeartHandshake, MapPin];

const glance = [
  "Residential & Commercial Construction",
  "Resort & Hotel Development",
  "Water Park & Swimming Pool Construction",
  "Interior & Exterior Designing",
  "Industrial & Infrastructure Development",
  "Serving Clients Across India",
];

const missionValues = ["Professional Expertise", "Modern Technology", "Quality Materials", "Transparent Practices", "Long-Term Relationships"];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(site.url, [{ name: "About Us", path: "/about" }])} />
      <PageHero
        image={pageHeroImages.about}
        eyebrow="About Us"
        title="About Bhoomi Nirman"
        text="A construction and development company committed to delivering reliable, innovative and quality-driven construction solutions across India."
        crumbs={[{ label: "About" }]}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <Photo image={img.siteTeam} className="col-span-2 h-64 rounded-xl shadow-float sm:h-72" />
            <Photo image={img.concrete} className="h-36 rounded-xl shadow-soft sm:h-44" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo image={img.infinityBay} className="h-36 rounded-xl shadow-soft sm:h-44" sizes="(min-width:1024px) 25vw, 50vw" />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow={site.legalName}
              title="Turning ideas into well-built spaces"
            />
            <div data-reveal className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
              <p>
                We provide comprehensive services in Residential Construction, Commercial Buildings, Hotels, Resorts,
                Water Parks, Swimming Pools, Interior Designing, Industrial Projects and Infrastructure Development.
              </p>
              <p>
                Our approach combines professional planning, engineering expertise, quality materials and systematic
                project execution to turn ideas into well-built spaces.
              </p>
              <p>
                From small residential projects to large-scale commercial and recreational developments, we focus on
                understanding our clients&apos; requirements and delivering solutions according to their needs and budgets.
              </p>
            </div>
            <div data-reveal className="mt-8">
              <ButtonLink href="/contact" arrow>
                Get Free Consultation
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── VISION & MISSION (deep water) ───────── */}
      <section className="bg-deepwater relative py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />

        <Container className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Our Vision & Mission"
            title={
              <>
                What <span className="text-water">Drives Us</span>
              </>
            }
          />

          <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
            {/* Vision — photo-led statement card */}
            <article
              data-reveal
              className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-xl p-6 ring-1 ring-white/15 sm:min-h-[420px] sm:p-8 lg:col-span-5"
            >
              <Image
                src={img.infinitySunset.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/75 to-navy-950/20" />

              <span className="absolute left-6 top-6 inline-flex items-center gap-2.5 rounded-full bg-white/12 py-1.5 pl-1.5 pr-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white ring-1 ring-white/25 backdrop-blur-md sm:left-8 sm:top-8">
                <span className="grid size-7 place-items-center rounded-full bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950">
                  <Eye aria-hidden className="size-3.5" />
                </span>
                Our Vision
              </span>

              <Quote aria-hidden className="size-8 fill-aqua-400/25 text-aqua-300" />
              <p className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">{vision}</p>
              <span aria-hidden className="mt-5 block h-0.5 w-12 rounded-full bg-aqua-400 transition-all duration-500 group-hover:w-24" />
            </article>

            {/* Mission — glass card with numbered commitments */}
            <article
              data-reveal
              className="relative flex flex-col overflow-hidden rounded-xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8 lg:col-span-7 lg:p-10"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-sun-500/10 blur-3xl"
              />
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 place-items-center rounded-lg bg-linear-to-b from-sun-400 to-sun-500 text-navy-950 shadow-[0_10px_24px_-10px_rgba(244,166,64,0.8)]">
                  <Target aria-hidden className="size-5" />
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white">Our Mission</h3>
              </div>

              <ol className="mt-6 flex-1 divide-y divide-white/10">
                {mission.map((m, i) => (
                  <li key={m} className="grid grid-cols-[44px_1fr] gap-3 py-5 first:pt-0 last:pb-0 sm:gap-4">
                    <span className="text-water font-display text-2xl font-extrabold leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] leading-relaxed text-white/80 sm:text-base">{m}</p>
                  </li>
                ))}
              </ol>

              <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                {missionValues.map((v) => (
                  <li
                    key={v}
                    className="inline-flex items-center gap-1.5 rounded-full border border-aqua-400/30 bg-aqua-400/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-aqua-100"
                  >
                    <Droplets aria-hidden className="size-3.5 text-aqua-300" />
                    {v}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
        <WaveEdge fill="#061E2B" position="bottom" />
      </section>

      {/* ───────── COMMITMENTS ───────── */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <Container>
          <SectionHeading
            eyebrow="Our Commitment"
            title={
              <>
                Six Promises on <span className="text-water-deep">Every Project</span>
              </>
            }
          />
          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {commitments.map((c, i) => {
              const Icon = commitmentIcons[i % commitmentIcons.length];
              return (
                <div
                  key={c.title}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
                  className="group relative overflow-hidden rounded-xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-aqua-400/60 hover:shadow-lift sm:p-7"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950 shadow-glow">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="font-display text-3xl font-extrabold leading-none text-navy-900/[0.07]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-950">{c.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{c.text}</p>
                </div>
              );
            })}
          </div>

          <div data-reveal className="bg-poolside mx-auto mt-12 max-w-4xl rounded-xl border border-line p-6 text-center sm:mt-14 sm:p-8">
            <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-aqua-700">Our Services at a Glance</p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
              {glance.map((g) => (
                <li
                  key={g}
                  className="inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-soft"
                >
                  <Droplets aria-hidden className="size-4 text-aqua-600" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <CTABand />
    </>
  );
}
