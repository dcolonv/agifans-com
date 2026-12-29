import { getFeed } from "@/lib/feed";
import { newsMcpHandler } from "@/lib/mcp";

/** The MCP endpoint. What it offers is in src/lib/mcp.ts; how to connect to it is on /connect. */
const handler = newsMcpHandler(getFeed);

export function POST(request: Request) {
  return handler.fetch(request);
}

/** MCP clients only POST here. A person who opens the address in a browser is sent to the page that explains it. */
export function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) {
    return new Response(null, { status: 303, headers: { Location: "/connect" } });
  }
  return handler.fetch(request);
}
