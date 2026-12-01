import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { dcCollections } from './content/dc/collections';

// Homelab Twin (owned by homelab marketing)
const learn = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/homelab/learn' }),
  schema: z.object({
    title: z.string(), metaTitle: z.string().max(60), metaDescription: z.string().max(155),
    slug: z.string(), date: z.coerce.date(), updated: z.coerce.date(),
    keyword: z.string(), supporting: z.array(z.string()).default([]),
    answer: z.string(), calculator: z.string().optional(),
    cta: z.object({ title: z.string(), body: z.string(), button: z.string(), href: z.string() }),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
    teaser: z.string(),
    // SEO-GEO-PLAN §3: HowTo schema for guides with steps; 3 related guides (default: newest others); matching tool pages.
    howto: z.object({ name: z.string(), totalTime: z.string().optional(), steps: z.array(z.object({ name: z.string(), text: z.string() })).min(2) }).optional(),
    related: z.array(z.string()).max(3).optional(),
    tools: z.array(z.string()).default(['/calculator']),
    // One published YouTube video that shows the guide's topic (an id from src/config/youtube.ts), under the answer.
    video: z.string().optional(),
  }),
});
const changelog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/homelab/changelog' }),
  schema: z.object({ date: z.coerce.date(), title: z.string(), summary: z.string().max(200) }),
});

// Device notes (/devices/<category>/<vendor>/<model>/): hand-written, sourced text for the few models people search for,
// shown under the catalog table. `device` = the catalog id; `updated` drives the page's lastmod (astro.config.mjs).
const deviceNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devices' }),
  schema: z.object({
    device: z.string(), title: z.string().max(60), description: z.string().max(155), updated: z.string(),
    aka: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    // Cover drawing for scripts/device-covers.mjs (the first four notes keep theirs in the script).
    cover: z.object({ kind: z.enum(['rack', 'mini-pc', 'sbc', 'tower', 'drive', 'cylinder', 'panel']), u: z.number().optional(), front: z.enum(['bays', 'ports', 'vents']).optional(), lines: z.array(z.string()).min(3).max(6) }).optional(),
  }),
});

// DC Sim collections ("pages", "guides") are defined by DC marketing in src/content/dc/collections.ts.
export const collections = { learn, changelog, deviceNotes, ...dcCollections };
