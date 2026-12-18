import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Plus } from "lucide-react";
import Image from "next/image";
import { ButtonLink, Container, Eyebrow, cn } from "./ui";
import { img, serviceImages, type Img } from "@/lib/images";
import { site } from "@/lib/site";
import type { Service } from "@/lib/services";
import type { ReactNode } from "react";
import { Bubbles } from "./WaterFx";

/** Inner-page hero with breadcrumb. */
export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  image = img.water,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  crumbs: { label: string; href?: string }[];
  image?: Img;
  children?: ReactNode;
}) {
  return (
    <section className="px-2.5 pt-2.5 sm:px-4 sm:pt-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-lg bg-navy-950 text-white">
        <Image src={image.src} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/92 via-navy-950/75 to-navy-950/35" />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden className="size-3.5" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-8 max-w-3xl">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h1 className="mt-4 text-[2rem] font-extrabold text-white sm:text-5xl lg:text-6xl">{title}</h1>
            {text && <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>}
            {children}
          </div>
        </Container>
      </div>
    </section>
  );
}

/** Conversion band used at the bottom of inner pages. */
export function CTABand({
  title = "Ready to start your project?",
  text = "Share your land details and requirements. Our team will guide you with planning, layout and a detailed estimate.",
  signature,
  image = img.infinitySunset,
}: {
  title?: string;
  text?: string;
  signature?: string;
  image?: Img;
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-xl bg-navy-950 px-6 py-12 text-white shadow-float-lg sm:px-12 sm:py-16 lg:px-16"
        >
          <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 via-navy-950/85 to-navy-900/45" />
          <Bubbles className="-z-10" />
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400"
          />
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow tone="light">Free Consultation</Eyebrow>
              <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>
              {signature && (
                <p className="mt-4 font-display text-sm font-semibold tracking-wide text-aqua-300">
                  Bhoomi Nirman — {signature}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <ButtonLink href="/contact" arrow className="w-full sm:w-auto lg:min-w-64">
                Discuss Your Project
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="ghost" className="w-full sm:w-auto lg:min-w-64">
                <Phone aria-hidden className="size-4" /> Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Numbered process — droplet markers joined by a flowing water pipe on desktop. */
export function ProcessSteps({
  steps,
  tone = "light",
  columns = 4,
}: {
  steps: { title: string; text?: string }[];
  tone?: "light" | "dark";
  columns?: 3 | 4;
}) {
  const dark = tone === "dark";
  return (
    <ol
      className={cn(
        "relative grid gap-4 sm:grid-cols-2 sm:gap-5",
        columns === 4 ? "lg:grid-cols-4 lg:[&>li:nth-child(4n)>.pipe]:hidden" : "lg:grid-cols-3 lg:[&>li:nth-child(3n)>.pipe]:hidden",
      )}
    >
      {steps.map((s, i) => (
        <li
          key={s.title}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % columns) * 70}ms` }}
          className="group relative [&:last-child>.pipe]:hidden"
        >
          <span aria-hidden className="pipe pipe-flow absolute left-full w-5 top-[2.6rem] z-0 hidden h-1 rounded-full lg:block" />
          <div
            className={cn(
              "relative h-full rounded-xl border p-5 transition-all duration-300 group-hover:-translate-y-1 sm:p-6",
              dark
                ? "border-white/12 bg-white/[0.05] backdrop-blur-sm group-hover:border-aqua-400/45 group-hover:bg-white/[0.09]"
                : "border-line bg-white shadow-soft group-hover:border-aqua-400/60 group-hover:shadow-lift",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="ripple-ring relative z-10 grid size-11 place-items-center rounded-full bg-linear-to-b from-aqua-400 to-aqua-600 font-display text-sm font-extrabold text-navy-950 shadow-glow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "font-display text-[11px] font-bold uppercase tracking-[0.16em]",
                  dark ? "text-aqua-300/70" : "text-aqua-700/70",
                )}
              >
                Step {i + 1}
              </span>
            </div>
            <h3 className={cn("mt-4 font-display text-[17px] font-bold leading-snug", dark ? "text-white" : "text-navy-950")}>
              {s.title}
            </h3>
            {s.text && (
              <p className={cn("mt-1.5 text-[14px] leading-relaxed", dark ? "text-white/70" : "text-muted")}>{s.text}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          className="group rounded-xl border border-line bg-white px-5 shadow-soft transition-colors duration-300 open:border-aqua-400/60 sm:px-7"
          open={i === 0}
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-base font-bold text-navy-950 sm:text-[17px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-aqua-50 text-aqua-700 ring-1 ring-aqua-200 transition-all duration-300 group-open:rotate-45 group-open:bg-linear-to-b group-open:from-aqua-400 group-open:to-aqua-600 group-open:text-navy-950 group-open:ring-transparent">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ServiceCard({ s, index = 0, className }: { s: Service; index?: number; className?: string }) {
  const Icon = s.icon;
  const photo = serviceImages[s.slug]?.cover ?? img.water;
  return (
    <Link
      href={`/services/${s.slug}`}
      data-reveal
      style={{ ["--reveal-delay" as string]: `${index * 60}ms` }}
      className={cn(
        "group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-lg bg-navy-900 p-6 text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-7",
        className,
      )}
    >
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
      <span className="absolute left-5 top-5 grid size-10 place-items-center rounded-md bg-navy-950/75 text-aqua-300 ring-1 ring-white/20">
        <Icon aria-hidden className="size-5" />
      </span>
      {s.featured && (
        <span className="absolute right-5 top-5 rounded-md bg-sun-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
          Core Speciality
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-white">{s.menuLabel}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/80">{s.short}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-300">
        Learn More <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** Photo card for services without a detail page. */
export function PhotoInfoCard({ title, text, image, href = "/contact" }: { title: string; text: string; image: Img; href?: string }) {
  return (
    <Link href={href} data-reveal className="group relative isolate flex min-h-[250px] flex-col justify-end overflow-hidden rounded-lg bg-navy-900 p-6 text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/55 to-transparent" />
      <h3 className="font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-1.5 text-sm text-white/80">{text}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-300">
        Enquire now <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
