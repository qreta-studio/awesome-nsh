import { defineConfig } from 'astro/config';

// Static output for GitHub Pages; the page fetches entries.json at runtime,
// so the data stays independent of the app bundle. BASE_PATH overrides the
// served path (the project site defaults to /awesome-nsh).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/awesome-nsh',
  output: 'static',
  server: { port: 4321, host: true },
});