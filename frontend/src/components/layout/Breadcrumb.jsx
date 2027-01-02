import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './layout.css';

/**
 * Accessible breadcrumb trail.
 * Items: [{ label, to }] — the last item renders as plain text with aria-current="page".
 */
export function Breadcrumb({ items = [], className }) {
  if (!items.length) return null;

  return (
    <nav
      className={['wp-crumb', className].filter(Boolean).join(' ')}
      aria-label="Breadcrumb"
    >
      <ol className="wp-crumb__list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="wp-crumb__item">
              {idx > 0 && (
                <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              {isLast || !item.to ? (
                <span className="wp-crumb__current" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="wp-crumb__link">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
