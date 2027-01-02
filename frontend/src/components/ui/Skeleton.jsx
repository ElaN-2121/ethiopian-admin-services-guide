import './ui.css';

/**
 * Animated loading placeholder. Variants: line | title | rect | circle | card.
 * Pass `lines` (e.g. `lines={3}`) to render stacked text lines.
 */
export function Skeleton({ variant = 'line', width, height, lines = 1, className, style }) {
  const sizeStyle = {
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...style,
  };

  if (variant === 'line' && lines > 1) {
    return (
      <div className={['wp-skeleton-group', className].filter(Boolean).join(' ')} aria-hidden="true">
        {Array.from({ length: lines }).map((_, idx) => (
          <span
            key={idx}
            className="wp-skeleton wp-skeleton--line"
            style={idx === lines - 1 ? { width: '72%', ...sizeStyle } : sizeStyle}
          />
        ))}
      </div>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={['wp-skeleton', `wp-skeleton--${variant}`, className].filter(Boolean).join(' ')}
      style={sizeStyle}
    />
  );
}
