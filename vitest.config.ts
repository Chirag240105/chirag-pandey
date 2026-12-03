import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

// Separate Vitest config so test settings don't require vitest types inside vite.config.ts.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Match the "@" path alias configured in vite.config.ts and tsconfig.json.
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  test: {
    // Simulate a browser DOM for React component rendering and user interaction tests.
    environment: 'jsdom',
    // Runs before each test file to register jest-dom matchers and browser API mocks.
    setupFiles: ['./src/test/setup.ts'],
    // Scope Vitest to src/ so Playwright specs in e2e/ are not picked up by mistake.
    include: ['src/**/*.test.{ts,tsx}'],
    // Skip CSS parsing in unit tests for faster runs; layout/styling is verified in E2E tests.
    css: false,
  },
});
