"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { label: string; href: string };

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
