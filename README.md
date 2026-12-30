# AGI Fans

**https://agifans.com** · Every AI lab, one feed.

An hourly AI and LLM news feed. It gathers what the labs publish themselves, what the press reports, new research, independent analysis, open-source releases, new models from Chinese labs and what developers are discussing, from 91 sources, and links every headline straight to the original. Around the feed: a page per lab, topic pages, a glossary and 13 plain-language guides.

- Why it exists and what else was considered: [docs/IDEA.md](docs/IDEA.md)
- Exactly what was built: [docs/SPEC.md](docs/SPEC.md)
- Build history: [docs/PLAN.md](docs/PLAN.md)
- Running it after launch, and the content roadmap: [docs/LAUNCH.md](docs/LAUNCH.md)
- Turning on revenue: [docs/MONETIZATION.md](docs/MONETIZATION.md)

## Run it

Requires Node 22.18 or newer and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

```bash
pnpm lint
pnpm test         # feed logic: parsing, filtering, tagging, de-duplication
pnpm build
pnpm start
```

No environment variables or API keys are needed. The build works without a network connection: if no source can be reached it uses the saved copy in `src/data/snapshot.json`.

## Change things

| To do this | Edit this |
|---|---|
| Name, domain, contact address, navigation | `src/site.config.ts` |
| Switch on ads, affiliate programmes or the newsletter block | the `monetization` block in `src/site.config.ts` (an empty value means off) |
| Add or remove a news source | `src/data/sources.ts`, then `pnpm sources:check <id>` and `pnpm snapshot` |
| Change which words file an item under a topic or lab | `src/data/topics.ts`, `src/data/labs.ts`, `src/data/terms.ts` |
| Add a guide | a new Markdown file in `content/guides/` (the file name is the address) |
| Add a glossary term | `src/data/glossary.ts` |
| Add a product or course link | `src/data/affiliates.ts`, then `[text](aff:<id>)` in a guide |
| Add a sponsor | `src/data/sponsors.ts` |

Pushing to `main` deploys to Vercel.

## How the feed works

1. `src/lib/aggregate.ts` fetches every source in parallel (8 second timeout each, at most 1.5 MB per feed), and a source that fails is simply left out.
2. Entries are cleaned, checked against the source's allowed link hosts, filtered for AI terms where the source is a general publication, tagged with topics and labs by keyword rules, and de-duplicated. Hacker News stories that match an existing item are folded into it.
3. `src/lib/feed.ts` caches the result for about an hour (the `feed` profile in `next.config.ts`). The aggregation is held once for all pages in the remote cache (`'use cache: remote'`), so the sources are read at most once an hour however many pages refresh. Every feed page is prerendered and refreshed in the background.
4. The site shows headline, source, time and link. Official, Research and Analysis items may show up to 200 characters of the publisher's own summary. Article text is never stored or shown.

## For AI assistants

`https://agifans.com/mcp` is a public, read-only MCP server with two tools, `get_ai_news` and `list_news_sources`. It reads the same cached feed as the pages. The tools are in `src/lib/mcp.ts`; set-up steps for people are at `/connect`.

To try it locally: `pnpm dev`, then `claude mcp add --transport http agifans-local http://localhost:3000/mcp`.

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, deployed on Vercel. Dependencies beyond the scaffold: `fast-xml-parser`, `gray-matter`, `react-markdown`, `remark-gfm`, `@vercel/analytics`, `@modelcontextprotocol/server`, `zod`, and `vitest` for tests. No database, no login, no paid services.

Conventions for anyone (or any agent) working on the code are in [CLAUDE.md](CLAUDE.md).

## Content and rights

The guides, glossary and site text are © AGI Fans. Headlines and excerpts belong to the publishers they link to. No licence is granted for reuse of this repository's contents.
