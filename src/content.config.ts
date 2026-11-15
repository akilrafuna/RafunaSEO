import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog articles: one Markdown file per article and language, in src/content/blog/<lang>/<slug>.md.
// `key` links the language versions of one article. `date` is the publish date: a production build
// only includes articles whose date has passed (see src/lib/blog.ts), so a daily rebuild publishes the queue.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(100),
    /** Shorter title for the <title> tag and search results when the headline is long. */
    seoTitle: z.string().max(62).optional(),
    description: z.string().max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    key: z.string(),
    topic: z.enum(['seo', 'maps', 'reviews', 'local', 'web', 'ai', 'industry']),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).optional(),
  }),
});

export const collections = { blog };
