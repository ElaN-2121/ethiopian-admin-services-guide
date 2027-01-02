import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import './ui.css';

/**
 * Styled native select with a lucide-react ChevronDown indicator.
 * Accepts either an `options` array (`{ value, label, disabled }`) or `<option>` children.
 */
export const Select = forwardRef(function Select(
  { size = 'md', invalid = false, options, className, children, ...rest },
  ref,
) {
  const classes = [
    'wp-input',
    'wp-select',
    size === 'sm' && 'wp-input--sm',
    invalid && 'wp-input--invalid',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="wp-select-wrap">
      <select ref={ref} className={classes} {...rest}>
        {options
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))
          : children}
      </select>
      <ChevronDown size={16} strokeWidth={1.75} className="wp-select-wrap__icon" aria-hidden="true" />
    </div>
  );
});
