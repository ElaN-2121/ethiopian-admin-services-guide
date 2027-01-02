import { forwardRef } from 'react';
import './ui.css';

/**
 * Styled text input. Supports optional `startIcon`, `endAdornment`, `size="sm"`,
 * and `invalid` styling.
 */
export const Input = forwardRef(function Input(
  { size = 'md', invalid = false, startIcon, endAdornment, className, type = 'text', ...rest },
  ref,
) {
  const classes = [
    'wp-input',
    size === 'sm' && 'wp-input--sm',
    invalid && 'wp-input--invalid',
    startIcon && 'wp-input--with-start',
    endAdornment && 'wp-input--with-end',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inputEl = <input ref={ref} type={type} className={classes} {...rest} />;

  if (!startIcon && !endAdornment) {
    return inputEl;
  }

  return (
    <div className="wp-input-wrap">
      {startIcon && <span className="wp-input-wrap__start">{startIcon}</span>}
      {inputEl}
      {endAdornment && <span className="wp-input-wrap__end">{endAdornment}</span>}
    </div>
  );
});
