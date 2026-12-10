import { defineConfig } from 'astro/config';

// Static output for GitHub Pages; the page fetches entries.json at runtime,
// so the data stays independent of the app bundle. The project site is served
// under the organization's foss.qreta.io domain at /awesome-nsh; BASE_PATH
// overrides the path.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/awesome-nsh',
  output: 'static',
  server: { port: 4321, host: true },
});