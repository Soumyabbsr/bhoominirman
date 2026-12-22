import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CTABand, PageHero } from "@/components/Sections";
import { projectCategories } from "@/lib/content";
import { pageHeroImages, projectImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Projects – Water Parks, Pools & Play Zones",
  description:
    "See water park, wave pool, swimming pool, kids playground, resort, residential and commercial projects by Bhoomi Nirman across India.",
  alternates: { canonical: "/projects" },
};

/* Photos and captions live in lib/images.ts (projectImages). Swap stand-ins for real project photos. */
const slots = projectCategories.flatMap((c) =>
  projectImages[c].map((p, n) => ({ id: `${c}-${n}`, category: c as string, ...p })),
);

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(site.url, [{ name: "Projects", path: "/projects" }])} />
      <PageHero
        image={pageHeroImages.projects}
        eyebrow="Our Projects"
        title="Landmarks across India"
        text="A selection of our water park, swimming pool, hospitality, residential and commercial work."
        crumbs={[{ label: "Projects" }]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Portfolio"
            title={
              <>
                Built Across <span className="text-water-deep">Every Division</span>
              </>
            }
            text="Filter by category to see the kind of work we deliver."
          />
          <div className="mt-10">
            <ProjectGallery categories={projectCategories} slots={slots} />
          </div>
        </Container>
      </section>
      <CTABand title="Want your project here next?" />
    </>
  );
}
