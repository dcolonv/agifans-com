"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { label: string; href: string };

/** The button at the end of the menu bar, filled in while its own page is open. */
export function NavAction({ item }: { item: Item }) {
  const active = usePathname() === item.href;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 rounded-full border border-accent px-3 py-1 text-sm font-medium whitespace-nowrap no-underline transition-colors ${
        active ? "bg-accent text-paper" : "text-accent hover:bg-accent hover:text-paper"
      }`}
    >
      {item.label}
    </Link>
  );
}

/** Main navigation links with the current section marked. `feedPaths` also count as "Feed". */
export function NavLinks({ items, feedPaths }: { items: Item[]; feedPaths: string[] }) {
  const pathname = usePathname();
  return (
    <>
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/" || feedPaths.includes(pathname)
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block border-b-2 py-2.5 text-[0.9375rem] font-medium no-underline transition-colors ${
                active ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
