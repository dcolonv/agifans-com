import Link from "next/link";
import { lanes, type LaneId } from "@/data/lanes";

/** The row of lane tabs above every feed page. */
export function LaneTabs({ active }: { active: LaneId | "all" }) {
  const tabs = [{ id: "all", name: "All", href: "/" }, ...lanes.map((l) => ({ id: l.id, name: l.name, href: `/${l.id}` }))];
  return (
    // Side padding sits on the list so it also follows the last tab when scrolled to the end.
    <nav aria-label="Feed lanes" className="no-scrollbar -mx-4 overflow-x-auto sm:mx-0">
      <ul className="flex w-max gap-2 px-4 whitespace-nowrap sm:px-0">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`label inline-block rounded-full border px-3 py-1.5 no-underline transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : "border-rule bg-card text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {tab.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
