# NSH developments

> Automatically tracked from GitHub and the web.
> This file is maintained automatically: watchers live in
> [data/sources.json](data/sources.json), the full history in [data/items.json](data/items.json).

## December 2026

- **2026-12-09** · Release · [nsh nightly 2026-12-09 (3e06f36)](<https://github.com/longbridge/nsh/releases/tag/nightly>) · `longbridge/nsh`
  The latest main, built 2026-12-09 from 3e06f36. It is rebuilt every night that main changes.
- **2026-12-09** · Release · [nsh v0.9.0](<https://github.com/longbridge/nsh/releases/tag/v0.9.0>) · `longbridge/nsh`
  NSH 0.9 makes Rust and TSX speak one API and makes apps faster and smaller at real-world size. Rust now uses the same names as TSX, the old aliases are removed, and checks that us…
- **2026-12-06** · Article · [Native Shell (nsh) vs Flutter: my piano app's player rewritten in Rust and timed on 5 devices](<https://dev.to/guillaume_fortin/native-shell-nsh-vs-flutter-my-piano-apps-player-rewritten-in-rust-and-timed-on-5-devices-a34>) · dev.to
  I build a piano-learning app in Flutter. Notes fall onto a keyboard, a staff scrolls under a cursor,...
- **2026-12-04** · Repo · [Ackites/NTV](<https://github.com/Ackites/NTV>) · `Ackites/NTV`
  Android video-on-demand aggregator built on Native Shell (NSH): a minimal TSX + Rust framework where the media library, playback sources, web resolvers and themes are all plugins.
- **2026-12-04** · Release · [nsh v0.8.1](<https://github.com/longbridge/nsh/releases/tag/v0.8.1>) · `longbridge/nsh`
  A patch release on top of v0.8.0: 108 performance and bug fixes from main, with no new public API and no breaking changes.
- **2026-12-03** · Release · [v0.2.4](<https://github.com/native-shell/nsh-icon/releases/tag/v0.2.4>) · `native-shell/nsh-icon`
  - Web apps no longer pull SVG parsing into their WebAssembly runtime. nsh-icon now turns on nsh-core's svg feature for native targets only; in the browser, NSH draws SVG itself, s…
- **2026-12-03** · Repo · [hu568/dsh-native](<https://github.com/hu568/dsh-native>) · `hu568/dsh-native`
  DSH, natively — a ~2600-line coding agent for Native Shell (NSH) apps: agent loop + 7 tools, no plugins, no dynamic loading.
- **2026-12-02** · Repo · [shixiaozhong/VeloFiles](<https://github.com/shixiaozhong/VeloFiles>) · `shixiaozhong/VeloFiles`
  Fast, lightweight native Windows file explorer built with NSH & Rust — tabs, dual pane, File Shelf, Git overlays, 3D/PDF Quick Look, virtual archives, DiskTree & zero-UAC NTFS sea…
- **2026-12-02** · Release · [v0.2.3](<https://github.com/native-shell/nsh-icon/releases/tag/v0.2.3>) · `native-shell/nsh-icon`
  Full Changelog: https://github.com/huacnlee/nsh-icon/compare/v0.2.2...v0.2.3
- **2026-12-02** · Release · [v0.2.0](<https://github.com/native-shell/nsh-system-controls/releases/tag/v0.2.0>) · `native-shell/nsh-system-controls`
  Requires NSH 0.8. On NSH 0.7, stay on nsh-system-controls 0.1.
- **2026-12-02** · Release · [v0.2.0](<https://github.com/native-shell/nsh-oauth2/releases/tag/v0.2.0>) · `native-shell/nsh-oauth2`
  Requires NSH 0.8. On NSH 0.7, stay on nsh-oauth2 0.1.
- **2026-12-02** · Release · [nsh v0.8.0](<https://github.com/longbridge/nsh/releases/tag/v0.8.0>) · `longbridge/nsh`
  A large release: 558 pull requests since v0.7.0 from 64 contributors (fixes already shipped in v0.7.1 and v0.7.2 are included). Highlights are spreadsheet-style DataTable selectio…
- **2026-12-01** · Repo · [yerly-tech/nsh-screen-guard](<https://github.com/yerly-tech/nsh-screen-guard>) · `yerly-tech/nsh-screen-guard`
  Keep sensitive Native Shell screens out of screenshots, recordings and tapjacking (an nshm).
- **2026-12-01** · Repo · [realmorrisliu/nsh-ui-sdk](<https://github.com/realmorrisliu/nsh-ui-sdk>) · `realmorrisliu/nsh-ui-sdk`
  Composable headless UI behaviors and semantic runtime Agent Bridge for Native Shell (NSH) — TSX nshm + Rust crates

## November 2026

- **2026-11-28** · News · [Native Shell](<https://nsh.dev/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50681742>)
  7 points · 3 comments
- **2026-11-28** · Repo · [HenryZhang-ZHY/si](<https://github.com/HenryZhang-ZHY/si>) · `HenryZhang-ZHY/si`
  si — 红利股季线买点 + 均线背离盯盘工具（Native Shell + stock-sdk + shadcn-nsh）
- **2026-11-27** · Release · [v0.1.0](<https://github.com/native-shell/nsh-system-controls/releases/tag/v0.1.0>) · `native-shell/nsh-system-controls`
  First release of nsh-system-controls, an nshm with the system's own segmented control, switch and date and time picker for Native Shell (NSH) apps, from Rust and TSX.
- **2026-11-27** · Release · [v0.1.0](<https://github.com/native-shell/nsh-oauth2/releases/tag/v0.1.0>) · `native-shell/nsh-oauth2`
  First release of nsh-oauth2, an nshm that runs OAuth 2 sign-in sessions for Native Shell (NSH) apps, from Rust and TSX.
- **2026-11-27** · Release · [nsh v0.7.2](<https://github.com/longbridge/nsh/releases/tag/v0.7.2>) · `longbridge/nsh`
  This is a patch release on top of v0.7.1. It fixes a Windows abort when opening a URL or showing a notification, a macOS timer that could spin the main thread, and two 0.7 regress…
- **2026-11-27** · Repo · [native-shell/nsh-oauth2](<https://github.com/native-shell/nsh-oauth2>) · `native-shell/nsh-oauth2`
  OAuth 2 sign-in sessions for Native Shell (NSH) apps, as an nshm: ASWebAuthenticationSession on iOS, Custom Tab on Android, the system browser on the desktops.
- **2026-11-26** · Repo · [caoxing9/nsh-shadcn](<https://github.com/caoxing9/nsh-shadcn>) · `caoxing9/nsh-shadcn`
  shadcn/ui for NSH (Native Shell), in Rust: the same components and look, on native views
- **2026-11-26** · Repo · [longbridge/nsh-longbridge](<https://github.com/longbridge/nsh-longbridge>) · `longbridge/nsh-longbridge`
  A component library for NSH (Native Shell) apps: one Rust implementation for TSX and Rust apps, with a neutral look customizable through design tokens.
- **2026-11-25** · Release · [nsh v0.7.1](<https://github.com/longbridge/nsh/releases/tag/v0.7.1>) · `longbridge/nsh`
  This is a patch release on top of v0.7.0. It fixes the Windows title bar accent color leaking into window content, and brings canvas panning, sound playback and media linking fixe…
- **2026-11-25** · Release · [v0.2.2](<https://github.com/native-shell/nsh-icon/releases/tag/v0.2.2>) · `native-shell/nsh-icon`
  Full Changelog: https://github.com/huacnlee/nsh-icon/compare/v0.2.1...v0.2.2
- **2026-11-25** · Release · [v0.2.1](<https://github.com/native-shell/nsh-icon/releases/tag/v0.2.1>) · `native-shell/nsh-icon`
  Full Changelog: https://github.com/huacnlee/nsh-icon/compare/v0.2.0...v0.2.1
- **2026-11-25** · Release · [v0.2.0](<https://github.com/native-shell/nsh-icon/releases/tag/v0.2.0>) · `native-shell/nsh-icon`
  Full Changelog: https://github.com/huacnlee/nsh-icon/compare/v0.1.0...v0.2.0
- **2026-11-25** · News · [Native Shell v0.7.0 Released](<https://nsh.dev/releases/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50638541>)
  4 points · 0 comments
- **2026-11-25** · Release · [v0.1.0](<https://github.com/native-shell/nsh-icon/releases/tag/v0.1.0>) · `native-shell/nsh-icon`
  Full Changelog: https://github.com/huacnlee/nsh-icon/commits/v0.1.0
- **2026-11-25** · Release · [nsh v0.7.0](<https://github.com/longbridge/nsh/releases/tag/v0.7.0>) · `longbridge/nsh`
  A large release: 606 pull requests since v0.6.0 from 76 contributors (fixes already shipped in v0.6.1 are included). Highlights are independent desktop windows with app quit modes…
- **2026-11-25** · Repo · [native-shell/nsh-icon](<https://github.com/native-shell/nsh-icon>) · `native-shell/nsh-icon`
  Icons for NSH apps with popular icon sets.
- **2026-11-24** · Repo · [richerfu/nsh-ghostty](<https://github.com/richerfu/nsh-ghostty>) · `richerfu/nsh-ghostty`
  ibghostty-vt terminal emulation engine for NSH
- **2026-11-24** · Repo · [richerfu/nsh-music](<https://github.com/richerfu/nsh-music>) · `richerfu/nsh-music`
  Cross-platform native music player built with Rust and NSH, featuring extensible JS plugins and OS-native media controls.
- **2026-11-23** · News · [Native Shell – Write only TSX and ship native clients that keep pace with Rust](<https://nsh.dev/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50619138>)
  2 points · 0 comments
- **2026-11-23** · Repo · [sandogeek/cursor-byok-next](<https://github.com/sandogeek/cursor-byok-next>) · `sandogeek/cursor-byok-next`
  Bring your own model APIs to Grok Build (formerly Cursor): a Rust local takeover with an NSH desktop UI
- **2026-11-23** · Repo · [yerlytech/a2ui-nsh](<https://github.com/yerlytech/a2ui-nsh>) · `yerlytech/a2ui-nsh`
  An A2UI 1.0 renderer for Native Shell (nsh): agent-described interfaces as native controls on desktop, web and terminal
- **2026-11-23** · News · [Native Shell: Build once, native UI everywhere](<https://nsh.dev/versions/main/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50610064>)
  4 points · 1 comments
- **2026-11-20** · Release · [nsh v0.6.1](<https://github.com/longbridge/nsh/releases/tag/v0.6.1>) · `longbridge/nsh`
  Native apps using SVG files through asset! or assets! now get a build error explaining which platform feature to enable. SVG remains optional. Runtime URLs are checked when loaded.
- **2026-11-19** · Repo · [huacnlee/mahjong](<https://github.com/huacnlee/mahjong>) · `huacnlee/mahjong`
  基于 NSH 开发的四川麻将血战到底
- **2026-11-19** · Repo · [huacnlee/brewman](<https://github.com/huacnlee/brewman>) · `huacnlee/brewman`
  A native macOS app for managing Homebrew packages, built with NSH.
- **2026-11-18** · Release · [nsh v0.6.0](<https://github.com/longbridge/nsh/releases/tag/v0.6.0>) · `longbridge/nsh`
  A large release: 457 commits since v0.5.1 from 60+ contributors. Highlights are native mobile controls (Switch, DateTimePicker, system context menus and share sheet, iOS sheet det…
- **2026-11-17** · Repo · [native-shell/nsh-omarchy](<https://github.com/native-shell/nsh-omarchy>) · `native-shell/nsh-omarchy`
  Build Omarchy style looks for NSH apps.
- **2026-11-15** · Repo · [flmn/ePubViewer](<https://github.com/flmn/ePubViewer>) · `flmn/ePubViewer`
  使用 NSH 开发的极简 ePub 文件浏览器
- **2026-11-15** · Repo · [KOPZWMZ/nsh\_erika](<https://github.com/KOPZWMZ/nsh_erika>) · `KOPZWMZ/nsh_erika`
  Native Shell (NSH) 的原生视频组件：把 erika 播放内核桥接成 \`erika.video\`。硬解 + libass 字幕 + 弹幕，Linux 走 dma-buf、Windows 走 D3D11 共享纹理，画面不经过 CPU 回读。
- **2026-11-14** · Release · [nsh v0.5.1](<https://github.com/longbridge/nsh/releases/tag/v0.5.1>) · `longbridge/nsh`
  NSH 0.5.1 is a patch release of 0.5.0 with bug fixes only: no new features and no API changes, so apps built for 0.5.0 run unchanged. It collects the fixes made on main since 0.5.…
- **2026-11-12** · Repo · [JQiue/scoop-deck](<https://github.com/JQiue/scoop-deck>) · `JQiue/scoop-deck`
  A native Windows GUI for Scoop, built with Rust and NSH | 一个使用 Rust 和 NSH 构建的 Scoop 包管理器 Windows GUI
- **2026-11-11** · Repo · [BafS/colors-nsh](<https://github.com/BafS/colors-nsh>) · `BafS/colors-nsh`
  A handy app for copying colors from your favourite palette - Made with NSH
- **2026-11-11** · Repo · [fileee-app/app](<https://github.com/fileee-app/app>) · `fileee-app/app`
  Desktop and mobile app for fileee, the self-hosted file manager for S3-compatible storage. Built with NSH (TSX + Rust) for macOS, Windows, Linux, iOS and Android.
- **2026-11-10** · News · [Native Shell: A Native UI Framework for iOS, Android, macOS, Windows and the Web](<https://github.com/longbridge/nsh>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50440411>)
  1 points · 1 comments
- **2026-11-10** · News · [Native Shell: Build once, native everywhere with Rust](<https://nsh.dev/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50438562>)
  1 points · 0 comments
- **2026-11-10** · Repo · [ryujane/Ferrix](<https://github.com/ryujane/Ferrix>) · `ryujane/Ferrix`
  A native Redis desktop client built with nsh mixed mode. The target platforms are macOS, Windows and Linux;
- **2026-11-10** · Repo · [niuguy/ytmfast](<https://github.com/niuguy/ytmfast>) · `niuguy/ytmfast`
  Unofficial native YouTube Music client built with NSH, forked from Spotish
- **2026-11-09** · Repo · [huacnlee/nsh-platform-harmonyos](<https://github.com/huacnlee/nsh-platform-harmonyos>) · `huacnlee/nsh-platform-harmonyos`
  NSH for HarmonyOS platform.
- **2026-11-09** · Repo · [huacnlee/nsh-platform-miniprogram](<https://github.com/huacnlee/nsh-platform-miniprogram>) · `huacnlee/nsh-platform-miniprogram`
  A demonstration NSH platform: run Native Shell apps in WeChat Mini Programs (not maintained long term; maintainers welcome)
- **2026-11-08** · Repo · [huacnlee/spotish](<https://github.com/huacnlee/spotish>) · `huacnlee/spotish`
  A Spotify music player build with NSH
- **2026-11-07** · News · [Native Shell (NSH) is a native UI framework. Build once, native everywhere](<https://github.com/longbridge/nsh>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50405790>)
  1 points · 1 comments
- **2026-11-06** · News · [Native Shell is a native UI framework built in Rust](<https://github.com/longbridge/nsh>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50387448>)
  2 points · 0 comments
- **2026-11-03** · Repo · [lucianosrp/nsh-py](<https://github.com/lucianosrp/nsh-py>) · `lucianosrp/nsh-py`
  Native UIs in plain Python, powered by Native Shell (NSH)
- **2026-11-03** · Repo · [thinksmart-systems/slowpage](<https://github.com/thinksmart-systems/slowpage>) · `thinksmart-systems/slowpage`
  Agent-native PDF and EPUB reader for macOS (Rust, NSH); Apple Books–level UX with agent hooks.

## October 2026

- **2026-10-31** · Repo · [aningdev/shadcn-nsh](<https://github.com/aningdev/shadcn-nsh>) · `aningdev/shadcn-nsh`
- **2026-10-29** · News · [Native Shell（NSH）应用上架iOS与Android：运行、打包与嵌入完全指南](<http://www.bing.com/news/apiclick.aspx?ref=FexRss&aid=&tid=6b19a06cae0947a68e5318020fbb0276&url=https%3a%2f%2fblog.csdn.net%2fgitblog_00825%2farticle%2fdetails%2f160541064&c=15892323514660898430&mkt=en-ww>) · Bing News
- **2026-10-29** · News · [Native Shell: native UI framework in Rust for mobile, desktop and web](<https://github.com/longbridge/nsh>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50285786>)
  2 points · 1 comments
- **2026-10-29** · News · [5分钟上手Native Shell（NSH）：新手友好的Rust与TSX双版Counter应用教程](<http://www.bing.com/news/apiclick.aspx?ref=FexRss&aid=&tid=6b19a06cae0947a68e5318020fbb0276&url=https%3a%2f%2fblog.csdn.net%2fgitblog_00905%2farticle%2fdetails%2f169450384&c=2649532590420127548&mkt=en-ww>) · Bing News
- **2026-10-28** · Repo · [longbridge/nsh-showcases](<https://github.com/longbridge/nsh-showcases>) · `longbridge/nsh-showcases`
  NSH Showcases
- **2026-10-26** · Repo · [huacnlee/nsh-richtext](<https://github.com/huacnlee/nsh-richtext>) · `huacnlee/nsh-richtext`
- **2026-10-23** · Repo · [huacnlee/sysmon](<https://github.com/huacnlee/sysmon>) · `huacnlee/sysmon`
  A system monitor build by NSH.
- **2026-10-22** · News · [NSH: One Module, Native Everywhere](<https://nsh.dev/>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50195330>)
  1 points · 0 comments
- **2026-10-21** · Repo · [longbridge/nsh-compat](<https://github.com/longbridge/nsh-compat>) · `longbridge/nsh-compat`
  The API Native Shell's releases froze, and the checks that hold later checkouts of NSH to it.
- **2026-10-19** · News · [Native Shell – a Rust runtime for dynamically delivered native UI](<https://github.com/longbridge/nsh>) · Hacker News · [discussion](<https://news.ycombinator.com/item?id=50151934>)
  2 points · 1 comments
- **2026-10-17** · Repo · [huacnlee/disktree](<https://github.com/huacnlee/disktree>) · `huacnlee/disktree`
  A disktree like build by Native Shell (nsh).
- **2026-10-14** · Repo · [longbridge/nsh](<https://github.com/longbridge/nsh>) · `longbridge/nsh`
  Native Shell is a native UI framework for iOS, Android, macOS, Windows, Linux and the web, built in Rust.
