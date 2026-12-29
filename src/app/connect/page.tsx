import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { labs } from "@/data/labs";
import { lanes } from "@/data/lanes";
import { sources } from "@/data/sources";
import { topics } from "@/data/topics";
import { DEFAULT_LIMIT, MAX_LIMIT, MCP_PATH } from "@/lib/mcp";
import { handMeta } from "@/lib/seo";
import { absoluteUrl, site } from "@/site.config";

export const metadata = handMeta("/connect");

/** Shown as text, never as a link: programs send requests to this address, and there is nothing on it to read. */
const endpoint = absoluteUrl(MCP_PATH);

const jsonConfig = JSON.stringify({ mcpServers: { agifans: { type: "http", url: endpoint } } }, null, 2);

function Doc({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Command({ children }: { children: string }) {
  return (
    <pre tabIndex={0}>
      <code>{children}</code>
    </pre>
  );
}

const ids = (entries: { id: string }[]) =>
  entries.map((entry, i) => (
    <span key={entry.id}>
      {i > 0 ? ", " : null}
      <code>{entry.id}</code>
    </span>
  ));

export default function ConnectPage() {
  return (
    <TrustPage
      title="Connect an AI assistant to the feed"
      path="/connect"
      lead={`${site.name} has an MCP server: an address you give to an AI assistant or agent so that it can read this news feed by itself. It is free and read-only, and needs no account or key.`}
    >
      <Command>{endpoint}</Command>
      <p>
        MCP, the <Doc href="https://modelcontextprotocol.io/">Model Context Protocol</Doc>, is an open standard for connecting AI applications to
        outside tools and data. The guide to <Link href="/guides/ai-agents-and-mcp">AI agents and MCP</Link> explains the idea.
      </p>

      <h2 id="set-up">Set it up</h2>

      <h3>Claude Code</h3>
      <Command>{`claude mcp add --transport http agifans ${endpoint}`}</Command>
      <p>
        That adds it to the current project. Add <code>--scope user</code> to have it in all of them. Details:{" "}
        <Doc href="https://code.claude.com/docs/en/mcp">Claude Code’s MCP documentation</Doc>.
      </p>

      <h3>Claude (web, desktop and mobile apps)</h3>
      <p>
        Open Claude’s connectors page, choose “Add”, then “Add custom connector”, and paste the address. If it asks for a sign-in method, choose “No
        sign-in”. On Team and Enterprise plans an owner, or someone with permission to manage connectors, adds it first. Details:{" "}
        <Doc href="https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp">
          Claude’s help page on custom connectors
        </Doc>
        .
      </p>

      <h3>ChatGPT</h3>
      <p>
        On the web, open Plugins, select the plus button, then “Add custom MCP server”. Paste the address as the server URL, choose “No
        authentication” and create it as a plugin. Install the plugin, then type <code>@</code> in a chat to use it. Details:{" "}
        <Doc href="https://developers.openai.com/api/docs/guides/custom-mcp-server">OpenAI’s page on custom MCP servers</Doc>.
      </p>

      <h3>Codex</h3>
      <Command>{`codex mcp add agifans --url ${endpoint}`}</Command>
      <p>
        Details: <Doc href="https://learn.chatgpt.com/docs/extend/mcp">OpenAI’s MCP documentation for Codex</Doc>.
      </p>

      <h3>Gemini CLI</h3>
      <Command>{`gemini mcp add --transport http agifans ${endpoint}`}</Command>
      <p>
        Details: <Doc href="https://geminicli.com/docs/tools/mcp-server/">Gemini CLI’s MCP documentation</Doc>.
      </p>

      <h3>Anything else</h3>
      <p>
        Other clients take the address in a settings screen or in a JSON file, often in this form. The names of the fields differ a little from one
        to the next, so check your client’s documentation. The transport is called Streamable HTTP.
      </p>
      <Command>{jsonConfig}</Command>

      <h2 id="ask">What to ask</h2>
      <p>Once it is connected, ask in your own words. For example:</p>
      <ul>
        <li>What did the AI labs announce themselves this week?</li>
        <li>What has the press written about Anthropic since Monday?</li>
        <li>Is there any AI policy news from the last two days? Link the originals.</li>
        <li>Which versions of Ollama and vLLM came out this month?</li>
      </ul>

      <h2 id="tools">The tools</h2>
      <p>
        <code>get_ai_news</code> returns headlines, newest first, each with its publisher, time and link. With no filters it gives the{" "}
        <Link href="/">front page</Link>. With filters, which can be combined, it gives every match from the last 30 days.
      </p>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Filters of get_ai_news">
        <table>
          <thead>
            <tr>
              <th scope="col">Filter</th>
              <th scope="col">What it takes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>lane</code>
              </td>
              <td>The kind of source: {ids(lanes)}</td>
            </tr>
            <tr>
              <td>
                <code>lab</code>
              </td>
              <td>Posts by or about one lab: {ids(labs)}</td>
            </tr>
            <tr>
              <td>
                <code>own_posts</code>
              </td>
              <td>
                <code>true</code> for only the posts on a lab’s own site, without the coverage by others
              </td>
            </tr>
            <tr>
              <td>
                <code>topic</code>
              </td>
              <td>{ids(topics)}</td>
            </tr>
            <tr>
              <td>
                <code>source</code>
              </td>
              <td>
                One source, by its id from <code>list_news_sources</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>query</code>
              </td>
              <td>Words that must all be in the headline or the source’s name</td>
            </tr>
            <tr>
              <td>
                <code>since</code>
              </td>
              <td>A date or a date and time (ISO 8601, UTC unless it says otherwise)</td>
            </tr>
            <tr>
              <td>
                <code>limit</code>, <code>offset</code>
              </td>
              <td>
                How many to return ({DEFAULT_LIMIT} unless asked, {MAX_LIMIT} at most) and how many to skip
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <code>list_news_sources</code> returns the {sources.length} <Link href="/sources">sources</Link> with their ids, and says which of them
        answered at the last refresh.
      </p>

      <h2 id="expect">What to expect</h2>
      <ul>
        <li>
          <strong>Headlines, not articles.</strong> The server returns what the site shows and nothing more: some sources come with the start of
          the publisher’s own summary, and the press, release feeds and Hacker News with the headline only. To read a story, the assistant or you
          open the publisher’s page.
        </li>
        <li>
          <strong>The publisher is the source.</strong> An assistant that repeats a story should cite and link the publication it came from, not{" "}
          {site.name}. The server tells it so.
        </li>
        <li>
          <strong>An hourly feed.</strong> The sources are read about once an hour, so there is nothing to gain from asking more often. Every answer
          says when they were last read.
        </li>
        <li>
          <strong>Filed by keyword.</strong> Labs and topics are matched by simple rules, described on the{" "}
          <Link href="/how-it-works#tags">how it works</Link> page, and they sometimes get it wrong.
        </li>
        <li>
          <strong>Nothing to sign up for.</strong> The site does not know who is asking and keeps no record of what an assistant asks for. The web
          host’s ordinary server logs are described in the <Link href="/privacy">privacy policy</Link>, and the{" "}
          <Link href="/terms">terms of use</Link> apply.
        </li>
      </ul>
      <p>
        If something does not work, <Link href="/contact">write in</Link>. To follow the feed in a news reader instead, use the{" "}
        <a href="/feed.xml">RSS feed</a>.
      </p>
    </TrustPage>
  );
}
