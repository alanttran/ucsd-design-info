import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Two content tiers. This split IS the decay strategy.
 *
 *   durable  — no dates. Ages fine. Never mentions a specific tool, price, or "right now".
 *   volatile — `lastReviewed` is REQUIRED. Omit it and the build fails on purpose.
 *
 * If you ever find yourself wanting to add a date to a durable page, the page
 * belongs in volatile/ instead.
 */

const tracks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tracks' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    oneLiner: z.string(),
    alsoCalled: z.array(z.string()).default([]),
    /** What the job actually requires, stated the way a hiring manager would state it. */
    requires: z.array(z.object({ skill: z.string(), why: z.string() })).min(1),
    /** Where the degree leaves you short, and the $0 way to close it. */
    gaps: z.array(z.object({ gap: z.string(), close: z.string() })).min(1),
    /** What a portfolio has to show before this role is reachable. */
    portfolio: z.array(z.string()).min(1),
    /**
     * Phase 2: DSGN course codes this track leans on. Catalog-linked, never
     * syllabus-quoted. Empty until the course mapping work is done.
     */
    courses: z.array(z.string()).default([]),
  }),
});

const durable = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/durable' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    /** Workshop questions this page answers, quoted from the student Q&A. */
    questions: z.array(z.string()).default([]),
  }),
});

const volatile = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/volatile' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    questions: z.array(z.string()).default([]),
    /**
     * REQUIRED. No default, deliberately — a missing review date fails the build
     * rather than silently publishing undated advice students will act on.
     */
    lastReviewed: z.coerce.date(),
  }),
});

export const collections = { tracks, durable, volatile };
