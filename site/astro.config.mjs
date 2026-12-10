import { defineConfig } from 'astro/config';

// Static output for GitHub Pages; the page fetches entries.json at runtime,
// so the data stays independent of the app bundle. BASE_PATH is for project
// pages (e.g. /awesome-nsh); with the foss.qreta.io custom domain it is /.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  server: { port: 4321, host: true },
});