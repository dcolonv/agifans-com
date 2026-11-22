import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { isAffiliateId } from "@/data/affiliates";
import { AffiliateLink } from "./AffiliateLink";

type MdNode = { type: string; value?: string; children?: MdNode[] };

/**
 * A small remark plugin: straight quotes in prose become curly ones. Code is
 * left alone (it lives in `code` and `inlineCode` nodes, not `text` nodes).
 * Quote state is tracked per block, because a quotation can span several nodes
 * ("**bold** text").
 */
function remarkSmartQuotes() {
  const BLOCKS = new Set(["paragraph", "heading", "tableCell", "listItem", "blockquote"]);
  const walk = (node: MdNode, state: { open: boolean }) => {
    if (node.type === "text" && typeof node.value === "string") {
      node.value = node.value
        .replace(/"/g, () => {
          state.open = !state.open;
          return state.open ? "“" : "”";
        })
        .replace(/(\w)'(?=\w|\s|$|[.,;:!?)])/g, "$1’")
        .replace(/(^|[\s(\[])'(?=\w)/g, "$1‘");
      return;
    }
    if (!node.children) return;
    for (const child of node.children) walk(child, BLOCKS.has(child.type) && child.type !== "listItem" ? { open: false } : state);
  };
  return (tree: MdNode) => walk(tree, { open: false });
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** "What a token is" → "what-a-token-is" */
export function headingId(children: ReactNode): string {
  return textOf(Children.toArray(children))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Renders a guide's Markdown. Three kinds of link:
 *   [text](aff:some-id)  a commercial link from src/data/affiliates.ts, rendered by AffiliateLink
 *   [text](/path)        an internal link
 *   [text](https://…)    an external link, opened in a new tab
 */
export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkSmartQuotes]}
      urlTransform={(url) => (url.startsWith("aff:") ? url : defaultUrlTransform(url))}
      components={{
        a({ href = "", children }) {
          if (href.startsWith("aff:")) {
            const id = href.slice(4);
            if (!isAffiliateId(id)) throw new Error(`Unknown affiliate id "${id}" in a guide`);
            return <AffiliateLink id={id}>{children}</AffiliateLink>;
          }
          if (href.startsWith("/") || href.startsWith("#")) {
            return <Link href={href}>{children}</Link>;
          }
          return (
            <a href={href} target="_blank" rel="noopener">
              {children}
            </a>
          );
        },
        h2({ children }) {
          return <h2 id={headingId(children)}>{children}</h2>;
        },
        h3({ children }) {
          return <h3 id={headingId(children)}>{children}</h3>;
        },
        table({ children }) {
          return (
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
              <table>{children}</table>
            </div>
          );
        },
      }}
    >
      {source}
    </ReactMarkdown>
  );
}

/** Splits a guide body before its second "## " heading, so an ad slot can sit after the first section. */
export function splitAfterFirstSection(body: string): [string, string] {
  const first = body.indexOf("\n## ");
  if (first === -1) return [body, ""];
  const second = body.indexOf("\n## ", first + 4);
  if (second === -1) return [body, ""];
  return [body.slice(0, second), body.slice(second)];
}
