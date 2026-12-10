// Merge data/entries/*.json into site/public/entries.json, the file the page
// fetches at runtime. Run before dev and build.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const entriesDir = join(root, 'data/entries');
const publicDir = join(import.meta.dirname, '../public');

const files = (await readdir(entriesDir)).filter((file) => file.endsWith('.json'));
const sections = await Promise.all(
  files.map(async (file) => JSON.parse(await readFile(join(entriesDir, file), 'utf8'))),
);
sections.sort((a, b) => a.order - b.order);

await mkdir(publicDir, { recursive: true });
await writeFile(join(publicDir, 'entries.json'), `${JSON.stringify(sections, null, 2)}\n`);
console.log(
  `entries.json: ${sections.length} sections, ${sections.reduce((count, section) => count + section.items.length, 0)} entries`,
);