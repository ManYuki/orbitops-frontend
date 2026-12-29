import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  test: {
    include: ['tests/**/*.test.{js,jsx,ts,tsx}'],

    exclude: [
      'e2e/**',
      'node_modules/**',
      'dist/**',
      'playwright-report/**',
      'test-results/**',
    ],

    environment: 'jsdom',

    setupFiles: './tests/setup.js',

    globals: true,
  },
});
