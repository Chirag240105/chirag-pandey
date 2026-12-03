// Extend Vitest's `expect` with DOM assertions like `toBeInTheDocument()` and `toHaveAttribute()`.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Unmount rendered components and reset spies after each test so tests stay isolated.
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

if (typeof window !== 'undefined') {
  // jsdom does not implement matchMedia. Defaulting `(prefers-reduced-motion: reduce)` to true
  // skips the IntroLoader countdown, Lenis smooth scroll, and GSAP pin loops during unit tests.
  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }

  // Stub window.scrollTo because jsdom throws "Not implemented" if navigation helpers invoke it.
  if (!window.scrollTo) {
    window.scrollTo = () => {};
  }
}

// Stub IntersectionObserver used by the `useReveal` hook for scroll-triggered animations.
if (typeof IntersectionObserver === 'undefined') {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.defineProperty(globalThis, 'IntersectionObserver', {
    writable: true,
    value: MockIntersectionObserver,
  });
}

// Stub ResizeObserver for layout/scroll observers in jsdom.
if (typeof ResizeObserver === 'undefined') {
  class MockResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(globalThis, 'ResizeObserver', {
    writable: true,
    value: MockResizeObserver,
  });
}

// Return null for 2D canvas contexts so AmbientCanvas and RibbonCursor mount without jsdom errors.
if (typeof HTMLCanvasElement !== 'undefined') {
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
    writable: true,
    value: () => null,
  });
}
