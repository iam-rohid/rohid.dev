import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogPosts = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
  schema: z.object({
    isDraft: z.boolean().default(true),
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    tags: z.array(z.string()),
    relatedPosts: z.array(reference("blog")).optional(),
  }),
});

const projectCollection = defineCollection({
  // JSON entries are list-only projects; MDX entries are case studies with a
  // page at /work/[id].
  loader: glob({
    pattern: "**/*.{json,mdx}",
    base: "./src/content/projects",
  }),
  schema: z.object({
    /** Case-study only: one-line result shown on the big card. */
    outcome: z.string().optional(),
    /** Case-study only: e.g. "2024 – now". */
    timeline: z.string().optional(),
    /** Case-study only: e.g. "live", "acquired", "shut down". */
    status: z.string().optional(),
    /** Case-study only: the designed banner on cards and the case page. */
    banner: z
      .object({
        /** Brand color for the glow and highlights. */
        accent: z.string(),
        /** Optional second brand color for the lower glow. */
        accent2: z.string().optional(),
        headline: z.string(),
        tags: z.array(z.string()).optional(),
        /** Product illustration drawn on the right. */
        motif: z.enum(["phones", "chat", "feed"]).optional(),
        /** "glyph" sits on a glass tile; "app" is a full app icon. */
        logo: z.enum(["glyph", "app"]).optional(),
        /** Optional looping clip of the product, served from public/, e.g.
         * "/videos/storeshots.mp4". Plays over the banner on hover (cards) or
         * in place of it (case page). The banner PNG stays as the poster. */
        video: z.string().optional(),
      })
      .optional(),
    name: z.string(),
    description: z.string(),
    /** Short, human one-liner used in compact lists. Falls back to description. */
    tagline: z.string().optional(),
    /** What I did on it, e.g. "founder", "built it", "client". */
    role: z.string().optional(),
    url: z.string().url(),
    icon: z.string(),
    iconDark: z.string().optional(),
    githubRepo: z.string().url().optional(),
    technologies: z.array(reference("technologies")),
    featured: z.boolean().default(false),
    weight: z.number().optional().default(0),
  }),
});

const technologyCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/technologies" }),
  schema: z.object({
    name: z.string(),
    icon: z.string(),
    iconDark: z.string().optional(),
  }),
});

export const collections = {
  blog: blogPosts,
  projects: projectCollection,
  technologies: technologyCollection,
};
