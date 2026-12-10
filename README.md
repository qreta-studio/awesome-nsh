# Awesome NSH

> A curated list of [Native Shell (NSH)](https://nsh.dev) resources, plus an automated feed of NSH developments.

Native Shell is a native UI framework for iOS, Android, macOS, Windows, Linux and the web, built in Rust. Write an app in TSX, extend it with Rust, or write the whole app in Rust; each platform draws with its own native views.

- [Official](#official)
- [Documentation and learning](#documentation-and-learning)
- [Platforms and integrations](#platforms-and-integrations)
- [Components and libraries](#components-and-libraries)
- [Apps and showcases](#apps-and-showcases)
- [Tooling](#tooling)
- [Community](#community)
- [Developments feed](#developments-feed)

## Official

- [nsh.dev](https://nsh.dev) - The official site: guides, reference and live demos.
- [longbridge/nsh](https://github.com/longbridge/nsh) - The framework and the `nsh` CLI.
- [Installation](https://nsh.dev/docs/installation) - Every way to install `nsh`: script, Homebrew, MacPorts, PowerShell and from source.
- [Goals and design principles](https://nsh.dev/docs/goals) - How NSH draws the line between shared behavior and app-owned design.
- [llms.txt](https://nsh.dev/llms.txt) - Model-readable documentation for AI agents.
- [@native_shell](https://x.com/native_shell) - Updates on X.

## Documentation and learning

- [Examples](https://github.com/longbridge/nsh/tree/main/examples) - Gallery, counter, tasks, Rust exports, hopper, desktop, embed-ios/android, tasks-rs, gallery-rs and bench.
- [Skills for AI coding agents](https://github.com/longbridge/nsh/tree/main/skills) - The `nsh` and `nsh-design-guides` skills, installable with `npx skills add longbridge/nsh`.
- [nshm](https://nsh.dev/docs/nshm) - Packages of components, modules and classes shared between TSX and Rust.
- [Building with Rust](https://nsh.dev/docs/rust) - Writing a whole app in Rust, with no JavaScript VM.
- [nsh-compat](https://github.com/longbridge/nsh-compat) - The frozen API of released NSH versions and the checks that hold later checkouts to it.

## Platforms and integrations

NSH ships backends for iOS, Android, macOS, Windows, Linux, GPUI, the terminal and the web. Community platforms:

- [nsh-platform-harmonyos](https://github.com/huacnlee/nsh-platform-harmonyos) - NSH for HarmonyOS.
- [nsh-platform-miniprogram](https://github.com/huacnlee/nsh-platform-miniprogram) - Run NSH apps in WeChat Mini Programs (demonstration platform).
- [nsh-platform-tizen](https://github.com/teng-lin/nsh-platform-tizen) - NSH on Samsung Tizen TVs: Rust UI in WebAssembly with a DOM renderer and AVPlay.

## Components and libraries

- [nsh-longbridge](https://github.com/longbridge/nsh-longbridge) - One Rust implementation of a component library for TSX and Rust apps, with a neutral look customizable through design tokens.
- [nsh-icon](https://github.com/native-shell/nsh-icon) - Icons for NSH apps from popular icon sets.
- [nsh-omarchy](https://github.com/native-shell/nsh-omarchy) - Omarchy-style looks for NSH apps.
- [nsh-system-controls](https://github.com/native-shell/nsh-system-controls) - The system's segmented control, switch and date/time picker, as an nshm.
- [nsh-oauth2](https://github.com/native-shell/nsh-oauth2) - OAuth 2 sign-in sessions: ASWebAuthenticationSession on iOS, Custom Tab on Android, the system browser on desktops.
- [nsh-richtext](https://github.com/huacnlee/nsh-richtext) - Rich text for NSH apps.
- [nsh-shadcn](https://github.com/caoxing9/nsh-shadcn) - shadcn/ui components for NSH, in Rust.
- [nsh-ui-sdk](https://github.com/realmorrisliu/nsh-ui-sdk) - Composable headless UI behaviors and a semantic runtime agent bridge.
- [shadcn-nsh](https://github.com/aningdev/shadcn-nsh) - Styled UI for NSH on `nsh/base`, with Apple, Material, WinUI, shadcn and other themes, as a TSX nshm.
- [nsh-py](https://github.com/lucianosrp/nsh-py) - Native UIs in plain Python, powered by NSH.
- [nsh-ghostty](https://github.com/richerfu/nsh-ghostty) - A ghostty-vt terminal emulation engine for NSH.
- [nsh_erika](https://github.com/KOPZWMZ/nsh_erika) - A native video component for NSH bridging the erika playback core: hardware decoding, libass subtitles and danmaku.
- [a2ui-nsh](https://github.com/yerlytech/a2ui-nsh) - An A2UI 1.0 renderer for NSH: agent-described interfaces as native controls on desktop, web and terminal.
- [nsh-screen-guard](https://github.com/yerly-tech/nsh-screen-guard) - Keeps sensitive NSH screens out of screenshots, recordings and tapjacking (an nshm).

## Apps and showcases

- [nsh-showcases](https://github.com/longbridge/nsh-showcases) - Showcase apps.
- [spotish](https://github.com/huacnlee/spotish) - A Spotify music player.
- [nsh-music](https://github.com/richerfu/nsh-music) - Cross-platform music player with JS plugins and native media controls.
- [disktree](https://github.com/huacnlee/disktree) - A disk usage tree view.
- [sysmon](https://github.com/huacnlee/sysmon) - A system monitor.
- [brewman](https://github.com/huacnlee/brewman) - A native macOS Homebrew package manager.
- [omasend](https://github.com/huacnlee/omasend) - An Omarchy-native LocalSend client.
- [mahjong](https://github.com/huacnlee/mahjong) - Sichuan mahjong (血战到底), written with NSH.
- [kitty-pro](https://github.com/fagao-ai/kitty-pro) - Cross-platform proxy client with a statically linked sing-box core.
- [apaste](https://github.com/carloscage2026/apaste) - Cross-platform Paste-style clipboard manager in TSX + Rust.
- [weibo-nsh](https://github.com/jcdiv47/weibo-nsh) - A native Weibo client.
- [mira](https://github.com/chaxus/mira) - Cross-platform screenshot and screen recording.
- [adshield](https://github.com/xxww0098/adshield) - On-device ad and tracker blocker, pure Rust + NSH.
- [Ferrix](https://github.com/ryujane/Ferrix) - A native Redis desktop client, mixed mode.
- [Calliope](https://github.com/LanceHuang245/Calliope) - A local-first Markdown knowledge base.
- [nsh-business](https://github.com/thabetrighi/nsh-business) - Local-first business management: POS, inventory, accounting.
- [cursor-byok-next](https://github.com/sandogeek/cursor-byok-next) - Bring your own model APIs to Grok Build (formerly Cursor): a Rust local takeover with an NSH desktop UI.
- [NTV](https://github.com/Ackites/NTV) - An Android video-on-demand aggregator built on NSH, with plugins for media libraries, playback sources, web resolvers and themes.
- [colors-nsh](https://github.com/BafS/colors-nsh) - Copy colors from your favourite palette.
- [fileee](https://github.com/fileee-app/app) - The desktop and mobile app for fileee, a self-hosted file manager for S3-compatible storage.
- [ePubViewer](https://github.com/flmn/ePubViewer) - A minimal ePub viewer.
- [ytmfast](https://github.com/niuguy/ytmfast) - An unofficial native YouTube Music client, forked from Spotish.
- [si](https://github.com/HenryZhang-ZHY/si) - A stock buy-point and moving-average divergence monitor (Native Shell + stock-sdk + shadcn-nsh).
- [scoop-deck](https://github.com/JQiue/scoop-deck) - A native Windows GUI for Scoop.
- [VeloFiles](https://github.com/shixiaozhong/VeloFiles) - A fast native Windows file explorer with tabs, dual pane, Git overlays, Quick Look and virtual archives.
- [slowpage](https://github.com/thinksmart-systems/slowpage) - An agent-native PDF and EPUB reader for macOS (Rust, NSH).

## Tooling

- [`nsh` CLI](https://nsh.dev/docs/installation) - `init`, `build`, `test`, `check`, `dev`, `run`, `package`, `publish`, `verify`, `certify`, `revoke`, `update-manifest`, `symbolicate`, `update` and `add`/`remove`/`upgrade` for nshm.
- [icon-generator](https://github.com/SuperNSH/icon-generator) - Generates correct app icons for every NSH platform from one logo and wires them into `nsh.json`.
- [nsh-perf-bench](https://github.com/longbridge/nsh-perf-bench) - Performance benchmarks for NSH.
- [dsh-native](https://github.com/hu568/dsh-native) - A small coding agent for NSH apps: agent loop and 7 tools, no plugins, no dynamic loading.

## Community

- [Issues](https://github.com/longbridge/nsh/issues) - Bugs and feature requests for the framework.
- [Contributing to this list](CONTRIBUTING.md) - Add a resource or a news source.

## Developments feed

- [NEWS.md](NEWS.md) - NSH releases, new ecosystem repositories and web mentions, updated automatically.
- [data/sources.json](data/sources.json) - Everything the tracker watches: GitHub repositories, repository search, Hacker News, Google News and dev.to.

## License

[MIT](LICENSE)