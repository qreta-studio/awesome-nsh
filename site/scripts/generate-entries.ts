// Merge data/entries/*.json into site/public/entries.json, the file the page
// fetches at runtime, and publish the tracked developments as Releases/News
// sections plus RSS feeds. Run before dev and build.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Item = { name: string; url: string; description?: string; type?: 'article' | 'video' };
type Section = { id: string; title: string; order: number; items: Item[] };
type TrackedItem = {
  title: string;
  url: string;
  source: string;
  repo?: string;
  kind?: 'release' | 'repo' | 'news' | 'article';
  summary?: string;
  published_at: string;
};
type StoredRepo = {
  repo: string;
  url: string;
  description?: string;
  evidence: string;
  discovered_at: string;
};

const here = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(here, '../..');
const entriesDir = join(root, 'data/entries');
const publicDir = join(here, '../public');

const normalize = (url: string): string => url.toLowerCase().replace(/\/+$/, '');

const files = (await readdir(entriesDir)).filter((file) => file.endsWith('.json'));
const sections: Section[] = await Promise.all(
  files.map(async (file) => {
    let section: Section;
    try {
      section = JSON.parse(await readFile(join(entriesDir, file), 'utf8')) as Section;
    } catch (error) {
      throw new Error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!section.id || !section.title || !Number.isFinite(section.order) || !Array.isArray(section.items)) {
      throw new Error(`${file}: expected { id, title, order, items[] }`);
    }
    for (const item of section.items) {
      if (!item.name || !item.url) throw new Error(`${file}: an item is missing name or url`);
      if (item.type && item.type !== 'article' && item.type !== 'video') {
        throw new Error(`${file}: item type must be "article" or "video"`);
      }
    }
    return section;
  }),
);

// Repositories found by the automated search stay Uncurated until a curated
// entries file lists them (approval by URL).
const UNCURATED_MAX = 200;

async function uncuratedSection(curated: Section[]): Promise<Section | null> {
  let repos: StoredRepo[] = [];
  try {
    repos = (JSON.parse(await readFile(join(root, 'data/discovered.json'), 'utf8')) as { repos?: StoredRepo[] })
      .repos ?? [];
  } catch {
    return null;
  }
  const listed = new Set(curated.flatMap((section) => section.items.map((item) => normalize(item.url))));
  const unapproved = repos
    .filter((repo) => !listed.has(normalize(repo.url)))
    .sort((a, b) => b.discovered_at.localeCompare(a.discovered_at) || a.repo.localeCompare(b.repo))
    .slice(0, UNCURATED_MAX);
  if (unapproved.length === 0) return null;
  return {
    id: 'uncurated',
    title: 'Uncurated',
    order: 10,
    items: unapproved.map((repo) => ({
      name: repo.repo,
      url: repo.url,
      description: repo.description ?? '',
    })),
  };
}

// The tracked developments are sections of the site, not a separate file.
const FEED_DAYS = 120;
const FEED_MAX = 80;

async function trackedItems(): Promise<TrackedItem[]> {
  try {
    return (JSON.parse(await readFile(join(root, 'data/items.json'), 'utf8')) as { items?: TrackedItem[] }).items ?? [];
  } catch {
    return [];
  }
}

function recent(items: TrackedItem[]): TrackedItem[] {
  const cutoff = Date.now() - FEED_DAYS * 86_400_000;
  return items.filter((item) => (Date.parse(item.published_at) || 0) >= cutoff);
}

// A story can be submitted several times; keep the newest per link.
function dedupeByUrl(items: TrackedItem[]): TrackedItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = normalize(item.url);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Releases from different repositories share version numbers (v0.2.0 three
// times), so the repository is part of the name.
function itemName(item: TrackedItem): string {
  return item.kind === 'release' && item.repo ? `${item.repo} ${item.title}` : item.title;
}

const SUMMARY_MAX = 200;

// The stored summary is the only context we have without per-item requests;
// a bare repository name and date says nothing.
function describe(item: TrackedItem): string {
  const summary = item.summary?.replace(/\s+/g, ' ').trim();
  const clipped = summary && summary.length > SUMMARY_MAX ? `${summary.slice(0, SUMMARY_MAX - 1)}…` : summary;
  return [clipped, item.published_at.slice(0, 10), item.source].filter(Boolean).join(' · ');
}

function feedSection(id: string, title: string, order: number, items: TrackedItem[]): Section | null {
  if (items.length === 0) return null;
  return {
    id,
    title,
    order,
    items: items.slice(0, FEED_MAX).map((item) => ({
      name: itemName(item),
      url: item.url,
      description: describe(item),
    })),
  };
}

function xml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rss(title: string, items: TrackedItem[]): string {
  const origin = process.env.SITE_URL ?? 'https://qreta-studio.github.io/awesome-nsh';
  const entries = items
    .slice(0, 50)
    .map(
      (item) => `    <item>
      <title>${xml(itemName(item))}</title>
      <link>${xml(item.url)}</link>
      <guid isPermaLink="true">${xml(item.url)}</guid>
      <pubDate>${new Date(item.published_at).toUTCString()}</pubDate>
      <description>${xml(`${item.source}${item.repo ? ` · ${item.repo}` : ''}`)}</description>
    </item>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(title)}</title>
    <link>${xml(origin)}</link>
    <description>${xml('Native Shell (NSH) developments')}</description>
    <language>en</language>
${entries}
  </channel>
</rss>
`;
}

const tracked = recent(await trackedItems());
const releases = tracked.filter((item) => item.kind === 'release');
// New repositories are Uncurated's job; News carries stories and articles.
// A story announcing a version ("Native Shell v0.7.0 Released") is release
// material that the Releases section already covers.
const VERSION = /\bv?\d+\.\d+(?:\.\d+)?\b/;
const isReleaseStory = (item: TrackedItem): boolean => VERSION.test(item.title) && /release/i.test(item.title);
const news = dedupeByUrl(
  tracked.filter((item) => item.kind !== 'release' && item.kind !== 'repo' && !isReleaseStory(item)),
);

const uncurated = await uncuratedSection(sections);
if (uncurated) sections.push(uncurated);
const releasesSection = feedSection('releases', 'Releases', 11, releases);
if (releasesSection) sections.push(releasesSection);
const newsSection = feedSection('news', 'News', 12, news);
if (newsSection) sections.push(newsSection);
sections.sort((a, b) => a.order - b.order);

await mkdir(publicDir, { recursive: true });
await writeFile(join(publicDir, 'entries.json'), `${JSON.stringify(sections, null, 2)}\n`);
await writeFile(join(publicDir, 'releases.xml'), rss('NSH releases', releases));
await writeFile(join(publicDir, 'news.xml'), rss('NSH news', news));
const entries = sections.reduce((count, section) => count + section.items.length, 0);
console.log(
  `entries.json: ${sections.length} sections, ${entries} entries; releases.xml: ${releases.length}; news.xml: ${news.length}`,
);