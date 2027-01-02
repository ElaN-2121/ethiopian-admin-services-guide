import './brand.css';

/**
 * Decorative divider featuring small gold diamonds and a slow light sweep.
 * Motion automatically pauses under prefers-reduced-motion.
 */
export function Divider({ className }) {
  return (
    <div
      className={['wp-tibeb', className].filter(Boolean).join(' ')}
      role="presentation"
      aria-hidden="true"
    />
  );
}
