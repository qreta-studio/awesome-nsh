import { defineConfig } from 'astro/config';
import { repoSlug } from './scripts/repo-url.ts';

// Static output for GitHub Pages; the page fetches entries.json at runtime,
// so the data stays independent of the app bundle. BASE_PATH overrides the
// served path (the project site defaults to /<repository>).
const repo = repoSlug().split('/')[1];

export default defineConfig({
  base: process.env.BASE_PATH ?? `/${repo}`,
  output: 'static',
  server: { port: 4321, host: true },
});