import './ui.css';

/**
 * Animated checklist/completion progress bar.
 * Tone: ok | navy | sand
 */
export function ProgressBar({ value = 0, max = 100, label, showText, tone = 'ok', className }) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = (clamped / safeMax) * 100;

  return (
    <div className={['wp-progress', className].filter(Boolean).join(' ')}>
      <div
        className="wp-progress__track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label || showText || 'Progress'}
      >
        <div
          className={['wp-progress__fill', tone !== 'ok' && `wp-progress__fill--${tone}`]
            .filter(Boolean)
            .join(' ')}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showText && <span className="wp-progress__label">{showText}</span>}
    </div>
  );
}
