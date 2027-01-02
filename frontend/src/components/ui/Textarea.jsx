import { forwardRef } from 'react';
import './ui.css';

/**
 * Styled multi-line text area.
 */
export const Textarea = forwardRef(function Textarea(
  { invalid = false, rows = 4, className, ...rest },
  ref,
) {
  const classes = ['wp-input', 'wp-textarea', invalid && 'wp-input--invalid', className]
    .filter(Boolean)
    .join(' ');

  return <textarea ref={ref} rows={rows} className={classes} {...rest} />;
});
