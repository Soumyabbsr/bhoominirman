import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Briefcase, Clock, GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import { PageHero } from "@/components/Sections";
import { careerPerks, jobs } from "@/lib/content";
import { site } from "@/lib/site";
import { pageHeroImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Careers – Civil & Site Engineer Jobs",
  description:
    "Jobs at Bhoomi Nirman for civil engineers, site engineers, architects, project managers and technicians in Maharashtra, Rajasthan & Uttar Pradesh.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(site.url, [{ name: "Careers", path: "/careers" }])} />
      <PageHero
        image={pageHeroImages.careers}
        eyebrow="Careers – Join Our Team"
        title="Build Your Career. Build the Future."
        text="Join Bhoomi Nirman Builder & Developers Pvt. Ltd. and become part of a growing construction and development company."
        crumbs={[{ label: "Careers" }]}
      >
        <div className="mt-8">
          <ButtonLink href="#openings" arrow>
            View Current Openings
          </ButtonLink>
        </div>
      </PageHero>

      {/* ───────── WHY WORK WITH US ───────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Why Work With Us?"
              title={
                <>
                  Talented People Are <span className="text-water-deep">Our Foundation</span>
                </>
              }
            />
            <div data-reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              <p>We believe that talented people, professional teamwork and dedication are the foundation of every successful project.</p>
              <p>We welcome passionate, skilled and hardworking professionals who want to grow with us and contribute to innovative construction and development projects across India.</p>
            </div>
          </div>
          <ul data-reveal className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {careerPerks.map((perk, i) => (
              <li
                key={perk}
                className="group relative overflow-hidden rounded-xl border border-line bg-poolside p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400/60 hover:shadow-soft"
              >
                <span className="font-display text-xs font-extrabold tracking-[0.14em] text-aqua-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-1.5 font-display text-[15px] font-bold leading-snug text-navy-950">{perk}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-aqua-500 to-aqua-300 transition-transform duration-500 group-hover:scale-x-100"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────── OPENINGS ───────── */}
      <section id="openings" className="bg-poolside relative scroll-mt-24 py-16 sm:py-24">
        <WaveEdge fill="#F6FBFC" position="top" />
        <Container>
          <SectionHeading
            eyebrow="Current Job Openings"
            title={
              <>
                <span className="text-water-deep">{jobs.length}</span> Open Positions
              </>
            }
          />
          <ul className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((j, i) => (
              <li
                key={j.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-aqua-400/60 hover:shadow-lift sm:p-7"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className="grid size-11 place-items-center rounded-lg bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950 shadow-glow">
                  <Briefcase aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-950">{j.title}</h3>
                <dl className="mt-4 flex-1 space-y-2.5 text-sm">
                  <div className="flex gap-2.5">
                    <dt>
                      <GraduationCap aria-label="Qualification" className="size-4 text-aqua-600" />
                    </dt>
                    <dd className="text-body">{j.qualification}</dd>
                  </div>
                  <div className="flex gap-2.5">
                    <dt>
                      <Clock aria-label="Experience" className="size-4 text-aqua-600" />
                    </dt>
                    <dd className="text-body">{j.experience}</dd>
                  </div>
                </dl>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`}
                  className="btn-water-glass-dark mt-6 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold"
                >
                  <Mail aria-hidden className="size-4" /> Apply via Email
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────── HOW TO APPLY (deep water) ───────── */}
      <section className="bg-deepwater relative py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />
        <Container className="relative">
          <div data-reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              tone="light"
              eyebrow="Join the Team"
              title={
                <>
                  How to <span className="text-water">Apply?</span>
                </>
              }
              text="Interested candidates can share their updated Resume / CV with us."
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("Job application")}`}>
                <Mail aria-hidden className="size-4" /> Email Your CV
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="ghost">
                <Phone aria-hidden className="size-4" /> {site.phoneDisplay}
              </ButtonLink>
            </div>
            <p className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white/75">
              <MapPin aria-hidden className="size-4 text-aqua-300" /> Projects &amp; Opportunities Across India
            </p>
            <p className="mt-6 font-display font-semibold italic text-aqua-200">Building Dreams. Creating Careers. Building the Future.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
