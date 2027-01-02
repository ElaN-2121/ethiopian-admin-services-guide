import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Toast } from './Toast.jsx';
import './ui.css';

const ToastContext = createContext(null);

/**
 * Provides a `notify({ variant, title, message, duration })` helper and renders
 * stacked notifications in the bottom-right viewport corner.
 */
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(({ variant = 'info', title, message, duration = 4500 }) => {
    const id = nextId.current++;
    setItems((prev) => [...prev, { id, variant, title, message, duration }]);
    return id;
  }, []);

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {items.length > 0 && (
        <div className="wp-toast-region" aria-label="Notifications">
          {items.map((item) => (
            <Toast
              key={item.id}
              variant={item.variant}
              title={item.title}
              message={item.message}
              duration={item.duration}
              onClose={() => dismiss(item.id)}
            />
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      notify: () => 0,
      dismiss: () => {},
    };
  }
  return ctx;
}
