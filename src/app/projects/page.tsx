import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CTABand, PageHero } from "@/components/Sections";
import { projectCategories } from "@/lib/content";
import { pageHeroImages, projectImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Water parks, swimming pools, resorts, hotels, residential and commercial projects by Bhoomi Nirman across India.",
};

/*
  The client brief has no project list yet. Each card below is a slot:
  replace the stand-in photos (lib/images.ts) and "Project name" with real projects.
*/
const slots = projectCategories.flatMap((c) =>
  projectImages[c].map((image, n) => ({ id: `${c}-${n}`, category: c as string, image })),
);

export default function ProjectsPage() {
  return (
    <>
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
