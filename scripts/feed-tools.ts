/**
 * Command-line helpers for the feed. Run with Node 22.18+ / 24 (it runs TypeScript directly):
 *
 *   pnpm sources:check     fetch every source and print what it returned
 *   pnpm snapshot          write src/data/snapshot.json, the fallback used when no source answers
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { sources } from "../src/data/sources.ts";
import { aggregate, fetchHfModels, fetchHnHits, fetchRssEntries, hfEntries, normalizeEntries, normalizeHnHits } from "../src/lib/aggregate.ts";
import { site } from "../src/site.config.ts";

const options = { userAgent: site.feedUserAgent, timeoutMs: 15000 };
const command = process.argv[2];
const only = process.argv[3];

async function check() {
  const now = new Date();
  let failed = 0;
  const list = only ? sources.filter((s) => s.id === only || s.lane === only) : sources;
  await Promise.all(
    list.map(async (source) => {
      let line: string;
      try {
        if (source.kind === "hn") {
          const hits = await fetchHnHits(source, options);
          const items = normalizeHnHits(source, hits, now);
          line = `ok    ${source.id.padEnd(28)} hits=${hits.length} kept=${items.length} oldestHit=${hits.at(-1)?.created_at?.slice(0, 10)}`;
          if (only) for (const i of items) console.log(`      ${i.published.slice(0, 16)} ${i.hn?.points} ${i.title}`);
        } else {
          const raw = source.kind === "hf" ? hfEntries(await fetchHfModels(source, options)) : await fetchRssEntries(source, options);
          const items = normalizeEntries(source, raw, now);
          const withDate = raw.filter((r) => r.date).length;
          const withLink = raw.filter((r) => r.link).length;
          const excerpts = items.filter((i) => i.excerpt).length;
          // A lab can go a month without a new model; a publication with nothing in a month has probably moved its feed.
          const quiet = items.length === 0 && source.kind === "hf";
          const flag = quiet ? "quiet" : items.length === 0 ? "EMPTY" : "ok   ";
          if (items.length === 0 && !quiet) failed++;
          line = `${flag} ${source.id.padEnd(28)} raw=${String(raw.length).padStart(2)} dated=${String(withDate).padStart(2)} linked=${String(withLink).padStart(2)} kept=${String(items.length).padStart(2)} excerpts=${String(excerpts).padStart(2)} newest=${items[0]?.published.slice(0, 10) ?? "-"} | ${items[0]?.title.slice(0, 70) ?? raw[0]?.link ?? ""}`;
          if (only) {
            for (const i of items) console.log(`      ${i.published.slice(0, 16)} [${i.topics.join(",")}] {${i.labs.join(",")}} ${i.title}\n          ${i.url}\n          ${i.excerpt ?? "(no excerpt)"}`);
            const dropped = raw.filter((r) => !items.some((i) => i.url === r.link));
            for (const d of dropped.slice(0, 5)) console.log(`      dropped: ${d.date} ${d.link} ${d.title?.slice(0, 60)}`);
          }
        }
      } catch (error) {
        failed++;
        line = `FAIL  ${source.id.padEnd(28)} ${(error as Error).name}: ${(error as Error).message}`;
      }
      console.log(line);
    }),
  );
  console.log(`\n${list.length} sources, ${failed} failed or empty`);
}

async function snapshot() {
  const data = await aggregate(sources, options);
  const ok = data.status.filter((s) => s.ok).length;
  if (data.items.length < 100) {
    console.error(`Only ${data.items.length} items from ${ok} sources; snapshot not written.`);
    process.exit(1);
  }
  // The newest 400 items are plenty for a fallback and keep the file small.
  const trimmed = { ...data, items: data.items.slice(0, 400) };
  const path = fileURLToPath(new URL("../src/data/snapshot.json", import.meta.url));
  writeFileSync(path, `${JSON.stringify(trimmed)}\n`);
  console.log(`Wrote ${trimmed.items.length} items (${ok}/${data.status.length} sources answered) to src/data/snapshot.json`);
}

if (command === "check") await check();
else if (command === "snapshot") await snapshot();
else {
  console.error("Usage: node scripts/feed-tools.ts <check [source-id|lane] | snapshot>");
  process.exit(1);
}
