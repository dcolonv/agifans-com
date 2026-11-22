import Link from "next/link";
import type { ReactNode } from "react";

/** Wide container for feed and hub pages. */
export function Wide({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Narrow container for reading: guides and trust pages. */
export function Narrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[46rem] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="quiet-link">
            Home
          </Link>
        </li>
        {trail.map((crumb) => (
          <li key={crumb.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {crumb.href ? (
              <Link href={crumb.href} className="quiet-link">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page title block: optional breadcrumb, h1, and a standfirst. The standfirst is body content, so it sits outside <header>. */
export function PageHeader({ title, intro, trail, kicker }: { title: string; intro?: ReactNode; trail?: Crumb[]; kicker?: string }) {
  return (
    <div className="pt-8 pb-2">
      <header>
        {trail ? <Breadcrumbs trail={trail} /> : null}
        {kicker ? <p className="label mt-4 text-accent">{kicker}</p> : null}
        <h1 className={`font-serif text-[2rem] leading-[1.12] font-semibold tracking-tight text-balance sm:text-[2.6rem] ${trail || kicker ? "mt-3" : ""}`}>
          {title}
        </h1>
      </header>
      {intro ? <div className="mt-4 max-w-3xl space-y-3 text-[1.0625rem] leading-relaxed text-muted">{intro}</div> : null}
    </div>
  );
}

/** Section heading used inside pages. */
export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-serif text-2xl leading-tight font-semibold tracking-tight">
      {children}
    </h2>
  );
}

/** A bordered panel. */
export function Panel({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-md border border-rule bg-card p-4 ${className}`}>
      {title ? <h2 className="label mb-3 text-muted">{title}</h2> : null}
      {children}
    </section>
  );
}
