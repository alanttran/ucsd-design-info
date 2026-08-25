# ucsd-design-info

An independent career-guidance site for UCSD design students, published at
**https://alanttran.github.io/ucsd-design-info**.

The premise: students can read their curriculum, and they can read job postings, but
nobody maps one onto the other. This site does that — job market as the lens, curriculum
as the material — starting from questions students actually asked at an AI-fluency
workshop.

Built with [Astro](https://astro.build) and deployed to GitHub Pages on push to `main`.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Dev server runs at **http://localhost:4321/ucsd-design-info/** — note the path. The bare
root 404s, because `base` is set to the repo name in `astro.config.mjs`.

```bash
npm run build
```

Runs `astro check && astro build`. Type errors and content-schema violations both fail
the build.

## The two content tiers

This is the most important thing about the repo, and the reason it is structured the way
it is. Advice about AI tooling decays fast. Advice about judgment does not. Mixing them
means the whole site ages at the rate of its fastest-rotting part.

| | `src/content/durable/` | `src/content/volatile/` |
|---|---|---|
| URL | `/durable/<slug>` | `/ai/<slug>` |
| Shows a date | No | Yes, prominently |
| `lastReviewed` frontmatter | Not allowed | **Required — build fails without it** |
| Goes stale | Never | Warns automatically after 6 months |
| Can name a tool, price, or trend | No | Yes |

The rule for deciding: **if you would want to put a date on it, it goes in `volatile/`.**

The staleness threshold lives in `STALE_AFTER_MONTHS` in [src/lib/url.ts](src/lib/url.ts).

### The review ritual

Stale warnings are computed **at build time**, so a page that goes stale on the site
will not display its warning until the next build. Once a quarter:

1. Open every page under `/ai/` and check whether it is still true.
2. Fix what is wrong; bump `lastReviewed` on what you actually re-read.
3. Do **not** bump the date on a page you did not genuinely review. The date is a
   promise to a student.
4. Push, or run the `Deploy to GitHub Pages` workflow manually from the Actions tab to
   rebuild without a commit.

## Adding content

Career track — add a markdown file to `src/content/tracks/`. The frontmatter schema in
[src/content.config.ts](src/content.config.ts) is strict on purpose: every track must
state what the job requires, where the degree leaves a gap, and what a portfolio has to
show. If you cannot fill those in, the track is not ready to publish.

Durable page — add to `src/content/durable/`. Set `questions:` to the workshop questions
it answers; they render in a "You asked" block.

Time-sensitive page — add to `src/content/volatile/` **with a `lastReviewed` date.**

Then add or update the entry in [src/data/questions.ts](src/data/questions.ts) so the
question stops showing as unanswered on `/answers`.

### Linking between pages

In `.astro` files, always use the `href()` helper from `src/lib/url.ts`. A bare
`/tracks/...` link 404s in production because of the base path.

In markdown, the helper is not available, so write the base path explicitly:
`/ucsd-design-info/durable/human-touch`.

## Editorial constraints

These are not style preferences. They are the terms under which an outsider can publish
opinions about someone else's curriculum.

1. **Never reproduce syllabus text.** Syllabi shared by students are instructor-owned
   and were given in confidence. They inform the writing; they never appear as quoted
   content. Public claims about a course link to the [public UCSD catalog](https://catalog.ucsd.edu/)
   or are labeled as opinion.
2. **Critique curriculum coverage, never teaching quality or named instructors.**
   "This course does not cover X" is fair. Anything about how well a specific person
   teaches is not.
3. **Every page carries the independence disclaimer** (it is in the shared footer — do
   not build a page that bypasses `BaseLayout`).
4. **Corrections are public.** Issues are linked from the footer and the answers page.

## Status

Shipped:

- Three career tracks with requirements, gaps, and portfolio bars
- Six durable pages answering 12 of the 21 workshop questions
- One dated page in the time-sensitive tier
- `/answers` index showing answered *and* unanswered questions

Not done yet:

- **`/about` is a stub** and must be written before this is shared publicly — two
  workshop questions land there that only Alan can answer.
- **Course-by-course mapping** (`courses:` is empty on all three tracks).
- The remaining 9 questions, most of which belong in the time-sensitive tier.
- No custom domain, no analytics, no announcement plan.

## Notes for future maintenance

- The GitHub Actions versions in [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
  are pinned to major versions that were current at setup. Check them if a deploy starts
  failing.
- Astro 7 requires Node ≥ 22.12. CI pins Node 22.
