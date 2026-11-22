import { notFound } from "next/navigation";

/**
 * Target of the rewrites in next.config.ts: unknown slugs under /labs/, /topics/
 * and /guides/ are sent here so they answer with a real 404 status.
 */
export default function NotFoundPage() {
  notFound();
}
