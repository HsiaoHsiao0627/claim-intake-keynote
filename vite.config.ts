import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the deck from /<repo>/, so the CI build passes
// VITE_BASE. Local dev and `npm run preview` stay at the root.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
});
