import { useEffect, useRef, useState } from 'react';

/**
 * Returns true when the user has requested reduced motion.
 * Safe in test/SSR environments without window.matchMedia.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reveals an element when it scrolls into view using IntersectionObserver.
 * Immediately reveals if reduced motion is enabled or IntersectionObserver is unavailable.
 */
export function useReveal({ threshold = 0.15, rootMargin = '0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (isVisible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return {
    ref,
    isVisible,
    className: isVisible ? 'reveal in' : 'reveal',
  };
}

/**
 * Counts smoothly from 0 up to `target` using cubic ease-out (same curve as the mockup).
 * Jumps straight to `target` when prefers-reduced-motion is enabled.
 */
export function useCountUp(target, { duration = 1300, active = true } = {}) {
  const numericTarget = Number(target) || 0;
  const [value, setValue] = useState(() =>
    !active || prefersReducedMotion() || duration <= 0 ? numericTarget : 0,
  );

  useEffect(() => {
    if (!active) return undefined;
    if (prefersReducedMotion() || duration <= 0) {
      setValue(numericTarget);
      return undefined;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(numericTarget * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [numericTarget, duration, active]);

  return value;
}

/**
 * Computes inline CSS custom property `--i` for staggered entrance animations
 * (paired with the `.stagger-item` class in styles/base.css).
 */
export function staggerStyle(index, { stepMs = 70, maxItems = 12 } = {}) {
  if (prefersReducedMotion()) {
    return {};
  }
  const slot = Math.max(0, index) % maxItems;
  return {
    '--i': slot,
    animationDelay: `${slot * stepMs}ms`,
  };
}
