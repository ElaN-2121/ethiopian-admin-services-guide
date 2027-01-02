import './ui.css';

/**
 * Compact status/category pill chip.
 * Variants: plain | ok | warn | demo | glass
 */
export function Chip({ variant = 'plain', icon, className, children, ...rest }) {
  const classes = ['wp-chip', variant !== 'plain' && `wp-chip--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {icon}
      <span>{children}</span>
    </span>
  );
}
