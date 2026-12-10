import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

// Read at request time, not at build time: the JSON directory is the source of
// truth and the site must reflect an edit without a rebuild. ENTRIES_DIR is
// relative to the working directory the server starts in (site/ by default).
const ENTRIES_DIR = resolve(process.cwd(), process.env.ENTRIES_DIR ?? '../data/entries');

export async function loadEntries() {
  const files = (await readdir(ENTRIES_DIR)).filter((file) => file.endsWith('.json'));
  const sections = await Promise.all(
    files.map(async (file) => JSON.parse(await readFile(join(ENTRIES_DIR, file), 'utf8'))),
  );
  return sections.sort((a, b) => a.order - b.order);
}
