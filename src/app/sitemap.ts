import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { heroVideo, img, projectImages, serviceImages, serviceShowcase, type Img } from "@/lib/images";

/*
  Served as /sitemap.xml (pages + image + video sitemap in one file).
  Only images hosted on this site are listed: Google indexes images under the page's own domain.
*/
const abs = (src: string) => (src.startsWith("http") ? src : `${site.url}${src}`);
const own = (imgs: (Img | undefined)[]) => [
  ...new Set(imgs.filter((i): i is Img => !!i && i.src.startsWith("/")).map((i) => abs(i.src))),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const allProjectPhotos = Object.values(projectImages).flat().map((p) => p.image);

  const pages: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: own([img.wavePool, img.filtrationPlant]),
      videos: heroVideo
        ? [
            {
              title: "Bhoomi Nirman – water park construction",
              description:
                "Aerial view of a water park with wave pool, slides and landscaping – water park and swimming pool construction by Bhoomi Nirman across India.",
              thumbnail_loc: abs("/videos/hero-poster.jpg"),
              content_loc: abs(heroVideo),
              duration: 22,
              family_friendly: "yes",
            },
          ]
        : undefined,
    },
    { url: `${site.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${site.url}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      images: own(allProjectPhotos),
    },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/process`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => {
    const set = serviceImages[s.slug];
    const images = own([set?.cover, ...(set?.gallery ?? []), ...(serviceShowcase[s.slug] ?? [])]);
    return {
      url: `${site.url}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      ...(images.length ? { images } : {}),
    };
  });

  return [...pages, ...servicePages];
}
