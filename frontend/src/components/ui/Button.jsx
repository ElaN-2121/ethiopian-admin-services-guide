import { Link } from 'react-router-dom';
import './ui.css';

function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

/**
 * Pill button matching the WayPoint ET mockup.
 * Renders a React Router Link when `to` is set, an anchor when `href` is set,
 * or a native button otherwise.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  glow = false,
  fullWidth = false,
  type = 'button',
  to,
  href,
  icon,
  iconRight,
  className,
  children,
  ...rest
}) {
  const classes = cx(
    'wp-btn',
    variant !== 'primary' && `wp-btn--${variant}`,
    size === 'sm' && 'wp-btn--sm',
    glow && 'wp-btn--glow',
    fullWidth && 'wp-btn--full',
    className,
  );

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconRight}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
