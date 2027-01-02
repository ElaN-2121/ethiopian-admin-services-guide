import { useRef } from 'react';
import './ui.css';

/**
 * Pill-shaped segmented tabs with arrow-key navigation.
 * Options: [{ value, label, icon }]
 */
export function Segmented({ options = [], value, onChange, ariaLabel = 'Options', className }) {
  const btnRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % options.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + options.length) % options.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = options.length - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const nextOption = options[nextIndex];
    onChange?.(nextOption.value);
    btnRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className={['wp-seg', className].filter(Boolean).join(' ')}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt, index) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            className={['wp-seg__btn', active && 'wp-seg__btn--on'].filter(Boolean).join(' ')}
            onClick={() => onChange?.(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
