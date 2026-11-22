/** The site's mark: a three-blade desk fan. Inherits its colour from the text colour. */
export function FanMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
      <g className="fan-blades" fill="currentColor">
        <path d="M16 16C15 9 19 3.6 23.4 6.6 26 8.6 22 14.6 16 16Z" />
        <path d="M16 16C15 9 19 3.6 23.4 6.6 26 8.6 22 14.6 16 16Z" transform="rotate(120 16 16)" />
        <path d="M16 16C15 9 19 3.6 23.4 6.6 26 8.6 22 14.6 16 16Z" transform="rotate(240 16 16)" />
      </g>
      <circle cx="16" cy="16" r="2.2" fill="var(--paper)" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
