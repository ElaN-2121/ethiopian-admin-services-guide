import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { staggerStyle, useCountUp, useReveal } from './motion.js';

function MotionProbe() {
  const count = useCountUp(100, { duration: 1000 });
  const reveal = useReveal();
  return (
    <div>
      <span data-testid="count">{count}</span>
      <div data-testid="reveal" className={reveal.className} ref={reveal.ref} />
    </div>
  );
}

describe('motion hooks with prefers-reduced-motion', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('useCountUp, useReveal, and staggerStyle respect reduced motion', () => {
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<MotionProbe />);

    expect(screen.getByTestId('count')).toHaveTextContent('100');
    expect(screen.getByTestId('reveal')).toHaveClass('reveal', 'in');
    expect(staggerStyle(3)).toEqual({});
  });

  test('staggerStyle sets delay and --i when motion is enabled', () => {
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    expect(staggerStyle(2)).toEqual({ '--i': 2, animationDelay: '140ms' });
  });
});
