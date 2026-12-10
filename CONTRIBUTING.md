# Contributing

- **Add a resource**: add an entry to the matching file in `data/entries/` and open a
  pull request. Each item is `{ "name", "url", "description" }`.
- **Approve an Uncurated repository**: add it to the matching file in `data/entries/`;
  it disappears from Uncurated on the next build.
- **Add a blog post or video**: add an entry to `data/entries/blog.json`; set `"type": "video"`
  for videos.
- **Add a news source**: edit `data/sources.json`; the tracker reads it on the next run.
  Sources must be public JSON or RSS endpoints.
- **Run the site**: `cd site && npm install && npm run dev`. The site reads
  `data/entries/*.json`; changes appear on the next build.

Do not edit `data/items.json` by hand - the tracker regenerates it.