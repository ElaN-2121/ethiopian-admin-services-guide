import { useEffect } from 'react';
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import './ui.css';

const VARIANT_ICONS = {
  info: Info,
  ok: CircleCheck,
  warn: TriangleAlert,
  error: TriangleAlert,
};

/**
 * Notification toast. Variants: info | ok | warn | error.
 * Automatically dismisses after `duration` ms when `onClose` is provided (0 disables).
 */
export function Toast({
  variant = 'info',
  title,
  message,
  duration = 4500,
  onClose,
  className,
}) {
  const Icon = VARIANT_ICONS[variant] || Info;

  useEffect(() => {
    if (!onClose || !duration || duration <= 0) return undefined;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={['wp-toast', variant !== 'info' && `wp-toast--${variant}`, className]
        .filter(Boolean)
        .join(' ')}
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
    >
      <Icon size={20} strokeWidth={1.75} className="wp-toast__icon" aria-hidden="true" />
      <div className="wp-toast__body">
        {title && <span className="wp-toast__title">{title}</span>}
        {message && <span className="wp-toast__msg">{message}</span>}
      </div>
      {onClose && (
        <button
          type="button"
          className="wp-toast__close"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
