// vite.config.ts
// Vite replaces react-scripts (Create React App).
// It's faster, more modern, and works with TypeScript 5.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
