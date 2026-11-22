/**
 * Sponsors. Empty at launch. Add an entry and the labelled sponsor row appears
 * at the top of the feed (and "Supported by" on guides) between `from` and `until`.
 * Every sponsor link is rendered with rel="sponsored nofollow" and a visible label.
 */
export type Sponsor = {
  name: string;
  /** One line shown next to the name, written by the sponsor and approved by the site. */
  message: string;
  url: string;
  /** Inclusive dates, YYYY-MM-DD (UTC). */
  from: string;
  until: string;
};

export const sponsors: Sponsor[] = [
  // { name: "Example Co", message: "One line about what they offer.", url: "https://example.com/", from: "2027-01-01", until: "2027-01-31" },
];

/** The sponsor to show on a given day, if any. */
export function activeSponsor(day: string): Sponsor | undefined {
  return sponsors.find((s) => s.from <= day && day <= s.until);
}
