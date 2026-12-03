import 'dotenv/config';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  server: {
    host: process.env.NODE_ENV === 'production' ? '127.0.0.1' : '0.0.0.0',
    port: Number(process.env.PORT || 3000),
  },
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts'],
  },
});
