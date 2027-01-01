@AGENTS.md

# AGI Fans (agifans.com)

An hourly AI and LLM news feed with guides. What it is and why: `docs/IDEA.md`. What was built: `docs/SPEC.md`. Build history and state: `docs/PLAN.md`. After launch: `docs/LAUNCH.md`, `docs/MONETIZATION.md`.

## Commands

- `pnpm dev` · `pnpm build` · `pnpm start`
- `pnpm lint` · `pnpm test` (Vitest, feed logic) · `pnpm typecheck`
- `pnpm sources:check [source-id|lane]` fetches every source through the site's own parser and prints what it returned
- `pnpm snapshot` rewrites `src/data/snapshot.json`, the fallback shown when no source can be reached (also what makes the build work offline)

## Where things live

- `src/site.config.ts`: name, domain, contact, nav and every monetization ID. Empty ID means that stream is off. All absolute URLs come from `site.url`.
- `src/data/sources.ts`: the feed sources. Add one, run `pnpm sources:check <id>`, then `pnpm snapshot`.
  A source is an RSS/Atom feed (`kind: "rss"`), Hacker News (`"hn"`) or one organisation's models on Hugging Face (`"hf"`, added with the `hf()` helper, which needs the id of the lab's page in `labs.ts`). The same call fills `models`, a one-year list per lab that only lab pages show; keep it out of `items`, which is 30 days everywhere. Text that says where items come from is on `/how-it-works`, `/sources` and the front page.
- `src/data/lanes.ts`, `topics.ts`, `labs.ts`, `terms.ts`: lane texts, topic and lab keyword rules, the AI term list.
- `src/data/glossary.ts`, `affiliates.ts`, `sponsors.ts`: glossary terms, the only registry of commercial links, sponsor entries.
- `src/lib/`: pure feed logic (`parse`, `text`, `url`, `tagging`, `aggregate`, `select`, `xml`) with tests in `feed-logic.test.ts`. `feed.ts` is the cached entry point pages use.
- `src/lib/pages.ts`: the one list of every indexable page. `sitemap.xml` and `/llms.txt` (`src/lib/llms.ts`) are both generated from it, and hub and trust pages take their title and description from its `HAND_PAGES`. Tests in `site-files.test.ts`.
- `src/lib/mcp.ts`: the MCP server (its tools, their schemas and the HTTP handler), served by `src/app/mcp/route.ts` and explained on `/connect`. Tests in `mcp.test.ts`. A tool must return items through `toNewsItem()`, never a raw `FeedItem`, because the feed holds press excerpts the site may not show. The endpoint's address appears as text, never as a link: it answers `POST` only.
- `server.json`: the server's entry for the public MCP registry, not read by the site. Its version has to match the one in `src/lib/mcp.ts`. `public/.well-known/mcp-registry-auth` proves to the registry who owns the domain. How to publish: `docs/LAUNCH.md` §9.
- `src/data/crawlers.ts`: the AI crawlers named in `/robots.txt`, with the vendor page each name was read from. `allowAiTraining` in `src/site.config.ts` decides whether the training crawlers stay allowed.
- `content/guides/*.md`: guides. The file name is the slug. Frontmatter: title, description, summary, category, order, published, updated, affiliates, faq.
- `src/app/`: routes. Each lane has a small route file that renders `components/LanePage`.

## Conventions

- Files in `src/lib` and `src/data` that the command-line scripts import use relative imports with the `.ts` extension and `import type` for types, so plain Node can run them. Everything else uses the `@/` alias.
- The feed is cached with the `feed` cache profile in `next.config.ts` (refresh about hourly). The aggregation itself sits behind `'use cache: remote'` in `src/lib/feed.ts` so all pages share one read of the sources; keep it that way, because a read costs about two seconds of CPU and the free plan allows four hours a month. Do not add `export const revalidate` or `dynamic`; Cache Components is on and they fail the build.
- Feed items show headline, source, time and link. Press and Community items never show an excerpt. Never store or republish article text.
- Commercial links go through `<AffiliateLink id>` (or `[text](aff:id)` in a guide) and nowhere else.
- Every page builds its metadata with `pageMeta()` from `src/lib/seo.ts` (hub and trust pages through `handMeta("/path")`, which reads `HAND_PAGES`) so it has its own canonical and the share image. A title that already contains the site name sets `absoluteTitle`, or the name is printed twice.
- A new guide, lab or topic is picked up by the sitemap, by `/llms.txt` and by the 404 rewrites in `next.config.ts` automatically. The rewrite list is read when the server starts, so restart `pnpm dev` after adding a guide or it will answer 404. A new top-level page must be added to `HAND_PAGES` and `sitePages()` in `src/lib/pages.ts`.
- Structured data comes from the helpers in `src/lib/seo.ts` and describes only what is visible on the page. A visible question-and-answer block (`<Faq>`, or `faq` in a guide's frontmatter) is paired with `faqLd()` given the same items. Other publishers' headlines are never marked up as this site's articles.
- Content rules: `docs/SPEC.md` §5. Nothing invented; every specific claim links to a primary source.

## Companion skills

The project uses the agent skills listed in `skills-lock.json`: `vercel-react-best-practices`, `vercel-composition-patterns` and `next-dev-loop` (React and Next.js practice), `web-design-guidelines` (design review), `agent-browser` (browser testing), `ai-sdk`, `seo` and `seo-audit` (search: building pages a crawler can read, and auditing the finished site), and `seo-geo` (a checklist for visibility in AI search; its figures are unsourced estimates, and only its `scripts/seo_audit.py` is meant to be run here). They live in `.claude/skills/`, which is not committed. On a fresh clone restore them with `npx skills experimental_install`.

## Checks before pushing

`pnpm lint && pnpm test && pnpm build`, then serve with `npx next start -p 4310` and run the site checker from the domain-to-site skill against it.
