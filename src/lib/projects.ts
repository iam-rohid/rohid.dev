import type { ImageMetadata } from "astro";
import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Case studies are the MDX entries; they have a page at /projects/[id]. */
export const isCaseStudy = (project: Project) =>
  project.filePath?.endsWith(".mdx") ?? false;

export async function getProjects() {
  const projects = await getCollection("projects");
  projects.sort((a, b) => b.data.weight - a.data.weight);
  return {
    all: projects,
    caseStudies: projects.filter(isCaseStudy),
    others: projects.filter((p) => !isCaseStudy(p)),
  };
}

const bannerImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/banners/*.png",
  { eager: true },
);

/** The rendered banner PNG for a case study (see `pnpm banners`). */
export function getBannerImage(project: Project, compact = false) {
  const file = `/src/assets/banners/${project.id}${compact ? "-compact" : ""}.png`;
  return bannerImages[file]?.default;
}
