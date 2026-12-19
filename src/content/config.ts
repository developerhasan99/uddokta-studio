import { defineCollection, z } from "astro:content";

// One markdown file per post in src/content/blog/. The file name is the address: foo.md → /blog/foo/.
// Cover images live in src/assets/blog/ so Astro sizes and compresses them; imageAlt describes the picture.
const blogCollection = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // An ISO date such as 2026-12-19 (a time may follow). The blog lists posts newest first.
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default("উদ্যোক্তা কমার্স টিম"),
      image: image(),
      imageAlt: z.string(),
      category: z.string(),
      tags: z.array(z.string()).optional(),
    }),
});

export const collections = {
  blog: blogCollection,
};
