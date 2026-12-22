import type { Metadata } from "next";
import { ArrowRight, Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { WaveEdge } from "@/components/WaterFx";
import { FAQ, PageHero } from "@/components/Sections";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/Interactive";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";
import { pageHeroImages } from "@/lib/images";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact – Free Water Park & Pool Consultation",
  description:
    "Free consultation for water park & swimming pool projects. Call +91 97022 22110. Head office: Vasai East, Palghar, Maharashtra. Branches: Rajasthan, UP.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {

  const channels = [
    { icon: Phone, label: "Call us", value: site.phoneDisplay, href: site.phoneHref, iconClass: "bg-linear-to-b from-sun-400 to-sun-500 text-navy-950" },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with our team", href: site.whatsappHref, iconClass: "bg-[#128C7E] text-white" },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, iconClass: "bg-linear-to-b from-aqua-400 to-aqua-600 text-navy-950" },
    {
      icon: MapPin,
      label: "Head Office",
      value: `${site.headOffice.line1} ${site.headOffice.line2}`,
      href: site.headOffice.mapsHref,
      iconClass: "bg-navy-950 text-aqua-300",
    },
    {
      icon: Building2,
      label: "Branches",
      value: `${site.branches.join(" · ")} · Projects across India`,
      href: undefined,
      iconClass: "bg-navy-950 text-aqua-300",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          breadcrumbLd(site.url, [{ name: "Contact", path: "/contact" }]),
        ]}
      />
      <PageHero
        image={pageHeroImages.contact}
        eyebrow="Contact Us"
        title="Let's plan your project"
        text="Tell us about your land, requirements and budget. We'll guide you with consultation, layout planning and construction quotations."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Get In Touch"
              title={
                <>
                  Talk to Our <span className="text-water-deep">Engineering Team</span>
                </>
              }
              text="Call, WhatsApp or email us, or send the form and we'll get back to you."
            />
            <div className="mt-8 space-y-3">
              {channels.map(({ icon: I, label, value, href, iconClass }) => {
                const inner = (
                  <>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl shadow-soft ${iconClass}`}>
                      <I className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{label}</span>
                      <span
                        className={`block font-display text-[15px] font-bold text-navy-950 transition-colors group-hover:text-aqua-700 sm:text-base ${label === "Email" ? "break-all" : "break-words leading-snug"}`}
                      >
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowRight
                        aria-hidden
                        className="size-4 shrink-0 text-navy-900/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-aqua-600"
                      />
                    )}
                  </>
                );
                const cls =
                  "group flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua-400/60 hover:shadow-lift sm:p-5";
                return href ? (
                  <a
                    key={label}
                    href={href}
                    className={cls}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className={cls}>
                    {inner}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-aqua-200 bg-aqua-50/70 p-5 text-sm">
              <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-aqua-600" />
              <p>
                <strong className="text-ink">Quick response.</strong> Share your project details and our team will get back
                to you, usually within one working day.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-xl bg-white p-6 shadow-float-lg ring-1 ring-line sm:p-10">
              <span
                aria-hidden
                className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 sm:inset-x-10"
              />
              <h2 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">Request a Free Consultation</h2>
              <p className="mt-2 text-muted">Fields marked * are required.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-poolside relative py-16 sm:py-24">
        <WaveEdge fill="#F6FBFC" position="top" />
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span className="text-water-deep">Questions</span>
              </>
            }
          />
          <div className="mt-10">
            <FAQ items={faqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
