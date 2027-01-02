import { forwardRef } from 'react';
import './ui.css';

/**
 * White surface card with line border, 16px radius, and soft navy shadow.
 */
export const Card = forwardRef(function Card(
  { as: Tag = 'div', interactive = false, dashed = false, accent, className, children, ...rest },
  ref,
) {
  const classes = [
    'wp-ui-card',
    interactive && 'wp-ui-card--interactive',
    dashed && 'wp-ui-card--dashed',
    accent && `wp-ui-card--accent-${accent}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
});
