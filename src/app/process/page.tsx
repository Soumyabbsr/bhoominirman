import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { Bubbles, WaveEdge } from "@/components/WaterFx";
import { CTABand, PageHero, ProcessSteps } from "@/components/Sections";
import { workProcess } from "@/lib/content";
import { getService } from "@/lib/services";
import { pageHeroImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Process – Site Visit to Handover",
  description:
    "How we build water parks and pools: consultation, site visit, design, estimate & BOQ, construction, testing and handover. One team, start to finish.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  const wp = getService("water-park-construction")!;
  return (
    <>
      <JsonLd data={breadcrumbLd(site.url, [{ name: "Our Process", path: "/process" }])} />
      <PageHero
        image={pageHeroImages.process}
        eyebrow="Our Work Process"
        title="Organised, transparent, accountable"
        text="We follow a systematic approach to ensure smooth coordination and organised project execution."
        crumbs={[{ label: "Process" }]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="For Every Project"
            title={
              <>
                Our 6-Step <span className="text-water-deep">Work Process</span>
              </>
            }
            text="The same clear sequence on every site, so you always know what happens next."
          />
          <div className="mt-10 sm:mt-14">
            <ProcessSteps steps={workProcess} columns={3} />
          </div>
        </Container>
      </section>

      <section className="bg-deepwater relative py-16 text-white sm:py-24">
        <WaveEdge fill="#092D43" position="top" />
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div className="caustics" />
        </div>
        <Bubbles />
        <Container className="relative">
          <SectionHeading
            tone="light"
            eyebrow="For Water Parks"
            title={wp.processTitle}
            text="Water parks need extra stages for equipment installation, testing and commissioning. Here is how we handle them."
          />
          <div className="mt-10 sm:mt-14">
            <ProcessSteps steps={wp.process} tone="dark" />
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href={`/services/${wp.slug}`} variant="ghost" arrow>
              Explore Water Park Construction
            </ButtonLink>
          </div>
        </Container>
        <WaveEdge fill="#061E2B" position="bottom" />
      </section>
      <div className="pt-6 sm:pt-8" />
      <CTABand />
    </>
  );
}
