import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { Bubbles } from "@/components/WaterFx";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-deepwater relative isolate overflow-hidden py-20 text-white sm:py-28">
      <Bubbles className="-z-10 opacity-60" />
      <Container className="max-w-3xl text-center">
        <p className="font-display text-7xl font-extrabold tracking-tight text-water-soft sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">This page has drifted away</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/75">
          The link may be old or mistyped. Try one of our services below, or talk to our team directly.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="ghost">
            <Phone aria-hidden className="size-4" /> {site.phoneDisplay}
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-12 grid max-w-2xl gap-2 text-left sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-aqua-400/50 hover:bg-white/10"
              >
                {s.menuLabel}
                <ArrowRight aria-hidden className="size-4 text-aqua-300 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
