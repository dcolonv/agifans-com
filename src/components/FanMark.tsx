/**
 * The site's mark: a fan-club pin, a round button badge with a star. It inherits its
 * colour from the text colour, and the star is cut out of the disc, so it works on any
 * background. Everything is centred on the middle of the box: the whole mark turns on
 * hover (see `.fan-mark` in globals.css) and must not wobble.
 */
export function FanMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className ? `fan-mark ${className}` : "fan-mark"}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="14.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M16 3.7a12.3 12.3 0 1 0 0 24.6a12.3 12.3 0 1 0 0-24.6ZM16 7.6L18.23 12.93L23.99 13.4L19.61 17.17L20.94 22.8L16 19.8L11.06 22.8L12.39 17.17L8.01 13.4L13.77 12.93Z"
      />
    </svg>
  );
}
