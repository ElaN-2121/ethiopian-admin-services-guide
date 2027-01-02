import { cloneElement, isValidElement, useId } from 'react';
import { TriangleAlert } from 'lucide-react';
import './ui.css';

/**
 * Accessible form field wrapper connecting label, hint, and error message
 * to its input child via htmlFor, aria-invalid, and aria-describedby.
 */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  className,
  children,
}) {
  const generatedId = useId();
  const fieldId = htmlFor || (isValidElement(children) && children.props.id) || generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const enhancedChild = isValidElement(children)
    ? cloneElement(children, {
        id: children.props.id || fieldId,
        'aria-invalid': error ? true : children.props['aria-invalid'],
        'aria-describedby': children.props['aria-describedby'] || describedBy,
        ...(typeof children.type !== 'string' ? { invalid: error ? true : children.props.invalid } : {}),
        required: required || children.props.required,
      })
    : children;

  return (
    <div className={['wp-field', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="wp-field__label" htmlFor={fieldId}>
          {label}
          {required && (
            <span className="wp-field__req" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {enhancedChild}
      {hint && (
        <span id={hintId} className="wp-field__hint">
          {hint}
        </span>
      )}
      {error && (
        <span id={errorId} className="wp-field__error" role="alert">
          <TriangleAlert size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}
