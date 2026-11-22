import { site } from "@/site.config";

/**
 * Newsletter signup. Renders only when `newsletterFormUrl` is set in
 * src/site.config.ts. It links to the provider's hosted form, so this site
 * never collects or stores an email address itself.
 */
export function NewsletterSignup() {
  const url = site.monetization.newsletterFormUrl;
  if (!url) return null;
  return (
    <section aria-labelledby="newsletter-title" className="rounded-md border border-ink bg-card p-4">
      <h2 id="newsletter-title" className="font-serif text-xl font-semibold">
        The week in AI, in one email
      </h2>
      <p className="mt-1 text-[0.9375rem] text-muted">A short weekly digest of the headlines that mattered. No spam; unsubscribe any time.</p>
      <a
        href={url}
        target="_blank"
        rel="noopener"
        className="label mt-3 inline-block rounded-full border border-ink bg-ink px-4 py-2 text-paper no-underline hover:bg-accent hover:border-accent"
      >
        Subscribe
      </a>
    </section>
  );
}
