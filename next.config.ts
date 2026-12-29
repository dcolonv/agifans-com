import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { labs } from "./src/data/labs";
import { topics } from "./src/data/topics";

/** Matches any single path segment that is not one of the known slugs. */
const unknown = (slugs: string[]) => `((?!(?:${slugs.join("|")})$)[^/]+)`;

const guideSlugs = readdirSync("./content/guides")
  .filter((file) => file.endsWith(".md"))
  .map((file) => file.replace(/\.md$/, ""));

/**
 * agifans.com used to be a site about Sierra's Adventure Game Interpreter.
 * Its old addresses go to one page that says where that work lives now.
 */
const OLD_SITE_PATHS = [
  "/picedit",
  "/the-ruby-cast",
  "/history",
  "/links",
  "/files",
  "/utilities",
  "/welcome",
  "/home",
  "/projects",
  "/projects/:path*",
  "/projects-1",
  "/projects-1/:path*",
  "/news",
  "/news/:path*",
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The feed refreshes in the background about once an hour. `expire` is long so a
  // quiet page still answers instantly with the last copy while it refreshes.
  cacheLife: {
    feed: { stale: 300, revalidate: 3600, expire: 604800 },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    // The MCP server is public and has no login, so an agent running in a browser may call it from any site.
    return [
      {
        source: "/mcp",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
  async redirects() {
    return OLD_SITE_PATHS.map((source) => ({ source, destination: "/sierra-agi", permanent: true }));
  },
  async rewrites() {
    // Unknown slugs under a dynamic route must answer 404, not a prerendered shell with 200.
    return {
      beforeFiles: [
        { source: `/labs/:slug${unknown(labs.map((l) => l.id))}`, destination: "/not-found-page" },
        { source: `/topics/:slug${unknown(topics.map((t) => t.id))}`, destination: "/not-found-page" },
        { source: `/guides/:slug${unknown([...guideSlugs, "feed.xml"])}`, destination: "/not-found-page" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
