# Awesome NSH

> A curated list of [Native Shell (NSH)](https://nsh.dev) resources.

Native Shell is a native UI framework for iOS, Android, macOS, Windows, Linux and the web, built in Rust. Write an app in TSX, extend it with Rust, or write the whole app in Rust; each platform draws with its own native views.

The list is data, not prose: one JSON file per section under [`data/entries`](data/entries), rendered by the [site](site) at request time.

| Section | File | Entries |
| --- | --- | --- |
| Official | [`official.json`](data/entries/official.json) | 6 |
| Documentation and learning | [`learning.json`](data/entries/learning.json) | 6 |
| Foundations | [`foundations.json`](data/entries/foundations.json) | 4 |
| Platforms and integrations | [`platforms.json`](data/entries/platforms.json) | 3 |
| Components and libraries | [`components.json`](data/entries/components.json) | 14 |
| Apps and showcases | [`apps.json`](data/entries/apps.json) | 26 |
| Tooling | [`tooling.json`](data/entries/tooling.json) | 4 |
| Community | [`community.json`](data/entries/community.json) | 2 |

The [developments feed](NEWS.md) collects NSH releases, new ecosystem repositories and web mentions automatically; its watchers live in [`data/sources.json`](data/sources.json).

## Contributing

- **Add a resource**: add an entry to the matching file in `data/entries/` and open a pull request. Each item is `{ "name", "url", "description" }`.
- **Add a news source**: edit `data/sources.json`; the tracker reads it on the next run.
- **Run the site**: `cd site && npm install && npm run dev` (dynamic Astro server, base path `/nsh`).

Do not edit `NEWS.md` or `data/items.json` by hand - the tracker regenerates them.

## License

[MIT](LICENSE)
