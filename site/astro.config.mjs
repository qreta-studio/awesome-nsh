import node from '@astrojs/node';
import { defineConfig } from 'astro/config';

// Served under a path on a shared host; the dynamic pages read
// data/entries/*.json per request, so `output: "server"` is required.
export default defineConfig({
  base: '/nsh',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  server: { port: 4321, host: true },
});