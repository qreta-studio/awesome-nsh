import { loadEntries } from '../../lib/entries';

export const prerender = false;

export async function GET() {
  const sections = await loadEntries();
  return new Response(JSON.stringify(sections, null, 2), {
    headers: { 'content-type': 'application/json' },
  });
}