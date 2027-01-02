import './brand.css';

const PIN_PATH = 'M16 2C9.4 2 5 6.7 5 12.6 5 20 16 30 16 30s11-10 11-17.4C27 6.7 22.6 2 16 2z';
const DIAMOND_PATH = 'M16 7.5l5.5 5.5-5.5 5.5L10.5 13z';

/**
 * WayPoint ET pin-and-diamond brand mark.
 * Variants: "navy" (default, for light backgrounds) | "sand" (for dark backgrounds).
 */
export function PinLogo({ variant = 'navy', size = 30, className, title }) {
  const isSand = variant === 'sand';
  const bodyFill = isSand ? '#CFAA7F' : '#0F1E3F';
  const accentStroke = isSand ? '#0F1E3F' : '#CFAA7F';

  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={['wp-pin-logo', className].filter(Boolean).join(' ')}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <path d={PIN_PATH} fill={bodyFill} />
      <path d={DIAMOND_PATH} fill="none" stroke={accentStroke} strokeWidth="2.2" />
      <circle cx="16" cy="13" r="1.6" fill={accentStroke} />
    </svg>
  );
}
