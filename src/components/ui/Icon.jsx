/**
 * Inline SVG set matching the Material Symbols outlines used in the
 * reference design (menu, close, arrow_forward, arrow_outward, arrow_upward).
 * Kept inline so icons never depend on an external font request.
 */

const PATHS = {
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  close:
    'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  arrow_forward: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  arrow_outward: 'M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z',
  arrow_upward: 'M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z',
};

export default function Icon({ name, className = 'text-[18px]', label }) {
  const path = PATHS[name] || PATHS.arrow_forward;
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden={label ? undefined : 'true'}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      focusable="false"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d={path} />
    </svg>
  );
}
