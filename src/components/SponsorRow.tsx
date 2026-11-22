import { activeSponsor } from "@/data/sponsors";

/**
 * The labelled sponsor line. `day` is YYYY-MM-DD; pass the day the page data was
 * built so the output stays cacheable. Renders nothing when no sponsor is active.
 */
export function SponsorRow({ day, variant = "feed" }: { day: string; variant?: "feed" | "guide" }) {
  const sponsor = activeSponsor(day);
  if (!sponsor) return null;
  return (
    <aside aria-label="Sponsor" className="my-4 rounded-md border border-rule bg-card px-4 py-3">
      <p className="label text-muted">{variant === "guide" ? "Supported by" : "Sponsor"}</p>
      <p className="mt-1 text-[0.9375rem] text-ink">
        <a href={sponsor.url} target="_blank" rel="sponsored nofollow noopener" data-sponsor={sponsor.name} className="text-link font-medium">
          {sponsor.name}
        </a>{" "}
        <span className="text-muted">{sponsor.message}</span>
      </p>
    </aside>
  );
}
