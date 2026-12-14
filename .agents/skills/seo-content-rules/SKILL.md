---
name: seo-content-rules
description: >-
  Editorial, writing style, formatting, and on-page SEO rules for writing,
  rewriting, or auditing web pages, landing pages, tool guides, and metadata
  for TheNexTools. Includes an automated Python linter (`check_seo_copy.py`) and
  before-and-after examples. Use whenever drafting, updating, or reviewing
  human-facing copy, headings, titles, meta descriptions, alt text, or links.
---

# SEO and editorial content rules

Use this skill whenever you draft, rewrite, or audit human-facing web copy, tool guides, hub pages, product descriptions, or metadata. Every page must read as natural, human-written, and genuinely useful for the reader, with zero keyword stuffing or black-hat SEO tactics.

For concrete rewrites of every rule below, read [before-and-after examples](./references/examples.md).

## Workflow

Follow these 4 steps whenever you create or update a content file:

1. Identify the primary search intent, target keyword, and reader goal before outlining headings.
2. Draft the metadata (`title` and `description`), heading outline (`H1` to `H4`), and body copy using the rules below.
3. Run the automated linter on every created or edited Markdown file:
   ```bash
   python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py <path-to-file-or-dir>
   ```
4. Resolve all `ERROR` findings, review every `WARN` finding, and re-run the linter until the output is clean.

## Search intent and headings

Apply these heading standards to every page:

- Use exactly 1 `H1` per page.
- Place the primary target keyword naturally in the `H1`.
- Follow a strict `H1` to `H2` to `H3` to `H4` hierarchy without skipping levels.
- Avoid `H5` and `H6` headings completely.
- Write descriptive headings that directly answer search intent instead of clever, cute, or vague phrasing.
- Use sentence case for every heading and never switch to mixed cases. Keep standard capitalization only for proper nouns and acronyms (for example, `PDF`, `EXIF`, `WebAssembly`, `NexData`, `TheNexTools`).
- Do not end headings with periods or colons.

## Writing style and the 6 Cs tone

Write clear, grounded prose that respects the reader's time:

- Write in active voice and address the reader directly as "you".
- Lead each page and section with the direct answer, user benefit, or concrete information.
- State specific outcomes instead of vague promotion (prefer "runs in your browser tab with zero uploads" over "streamlines operations").
- Name a concrete feature or measurable result instead of empty claims like "best in class".
- Make realistic claims and avoid guarantees, absolutes, clickbait, and fear-based language.
- Keep metaphors brief and concrete; extended analogies are banned.
- Follow the 6 Cs tone: confident, conversational, clear, connected, creative, and contemporary.
- Keep content informative, natural, and human-written; never keyword-stuff or apply black-hat SEO tactics.

## Banned words, filler phrases, and punctuation

Remove corporate clichés, AI-sounding transitions, and em dashes from all prose:

- Avoid corporate or AI-sounding words: `leverage`, `utilize`, `robust`, `cutting-edge`, `delve`, `foster`, `vibrant`, `seamless`, `game-changer`, `streamline`, `best in class`.
- Avoid filler openings and transitions: "In today's digital landscape", "In the ever-evolving world of", "But here's the thing", "The reality is", "At the end of the day", "In conclusion".
- Ban em dashes (`—`, `&mdash;`, `&#8212;`) completely. Use commas, parentheses, colons, hyphens, or two shorter sentences instead.

## Mechanics, lists, and formatting

Keep punctuation, numbers, lists, and emphasis consistent across every page:

- Use the Oxford comma in every series of 3 or more items.
- Hyphenate compound modifiers before nouns (for example, "local-first workflow", "high-resolution output", "step-by-step guide").
- Use en dashes (`–`) for ranges (for example, `5–10 business days`, `100–155 characters`, `Pages 1–12`). Leave plain hyphens intact inside URLs, slugs, and code.
- Use numerals in headings, percentages, money, measurements, dates, and numbers 10 or higher.
- Introduce every list with a complete sentence ending in a colon.
- Keep all items in a list grammatically parallel.
- Use numbered lists only for sequences or ordered steps; use bulleted lists for unordered items.
- Never create a 1-item list.
- Keep casing consistent and do not switch to mixed cases mid-page.
- Do not use bold (`<strong>`, `<b>`, or `**...**`) inside paragraphs. Keep body paragraphs plain and readable without bold highlights.
- Avoid AI-template patterns such as `<li><strong>Label:</strong> ...</li>` on every bullet and dot-separated metadata dumps (`·`).

## Metadata and on-page SEO

Write titles and meta descriptions that earn clicks accurately:

- Keep page titles `<= 65` characters (`Title | TheNexTools` or `Primary Keyword: Benefit | TheNexTools`).
- Keep every meta description between `100–155` characters (strict target `100–150` chars where possible).
- Include the topic, user benefit, and a clear value proposition in the meta description.
- Never copy or merely repeat the opening paragraph as the meta description.
- Keep page titles descriptive and include the main keyword naturally without stuffing.

## Internal links, images, and sourcing

Maintain trustworthy, accessible links and media on every page:

- Write meaningful, descriptive anchor text for internal links (never use "click here", "read more", or "this link").
- Write short, descriptive `alt` text for every image.
- Never start `alt` text with "image of", "picture of", or "photo of".
- Mark third-party external links with `rel="nofollow"` where appropriate.

## Automated validation

Run the bundled linter to verify Markdown files:

```bash
# Standard check (fails on ERRORs, prints WARNs)
python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py apps/website/public/llms.txt

# Strict check (fails on both ERRORs and WARNs)
python3 .agents/skills/seo-content-rules/scripts/check_seo_copy.py --strict path/to/file.md
```
