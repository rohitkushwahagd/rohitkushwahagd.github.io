import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/blog" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      category: z.string(),
      tags: z.array(z.string()),
      draft: z.boolean().default(true),
    }),
  }),
};
