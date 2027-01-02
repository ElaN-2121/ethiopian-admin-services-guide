import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './ui.css';

/**
 * Accessible accordion list matching the mockup's bordered details style.
 * Items: [{ id, title, content, defaultOpen }]
 */
export function Accordion({ items = [], allowMultiple = true, className }) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState(() =>
    items.filter((item) => item.defaultOpen).map((item, idx) => item.id ?? String(idx)),
  );

  const toggle = (key) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(key);
      if (isOpen) return prev.filter((id) => id !== key);
      return allowMultiple ? [...prev, key] : [key];
    });
  };

  return (
    <div className={['wp-accordion', className].filter(Boolean).join(' ')}>
      {items.map((item, idx) => {
        const key = item.id ?? String(idx);
        const isOpen = openIds.includes(key);
        const triggerId = `${baseId}-btn-${key}`;
        const panelId = `${baseId}-panel-${key}`;

        return (
          <div key={key} className="wp-accordion__item">
            <button
              id={triggerId}
              type="button"
              className="wp-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(key)}
            >
              <span>{item.title}</span>
              <ChevronDown
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className={['wp-accordion__chevron', isOpen && 'wp-accordion__chevron--open']
                  .filter(Boolean)
                  .join(' ')}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="wp-accordion__panel"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
