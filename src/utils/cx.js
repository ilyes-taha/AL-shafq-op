/** Tiny class-name joiner — keeps conditional Tailwind strings readable. */
export default function cx(...parts) {
  return parts.flat(Infinity).filter(Boolean).join(' ');
}
