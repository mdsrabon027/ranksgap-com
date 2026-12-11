import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('SEO'),
    author: z.string().default('Srabon'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
