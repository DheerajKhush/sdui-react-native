<div align="center">

# Server-Driven UI in React Native

**A JSON schema, a component registry and a renderer that turn a server payload into a native home screen.**

![React Native](https://img.shields.io/badge/React_Native-0.86-6C5CE7?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6C5CE7?style=flat-square&logo=typescript&logoColor=white)
![Jest](https://img.shields.io/badge/tests-Jest-6C5CE7?style=flat-square&logo=jest&logoColor=white)
![Status](https://img.shields.io/badge/status-take--home_assignment-6C5CE7?style=flat-square)

</div>

> This is a take-home assignment, built to explore server-driven UI design. It is not affiliated with or endorsed by any company. Screenshots are not added yet.

## Why this project

In server-driven UI (SDUI) the backend decides what a screen contains and the app only knows how to draw a fixed set of components. New layouts ship without an app release. The hard parts are the contract (schema), safe evolution (versioning, unknown types) and cost (is it as fast as a hand-written screen?). This repo works through all three.

## Features

- Typed schema: `SDUIScreen` with ordered `sections`, each an `SDUIComponentNode` with `id`, `type`, `version`, `props`, `style`, `actions` and optional `children`
- Component registry mapping `type` to a renderer, with a documented prop contract per component
- Safe fallback: an unknown component type logs a warning and renders a visible, harmless `FallbackComponent` instead of crashing
- Generic action model: `navigate`, `update_state`, `open_bottom_sheet`, `compute_value`
- Tokenized styling boundary: server controls spacing and surfaces, client owns typography and design tokens
- 12 registered components (headers, chip bar, card and tile rails, grids, banners, bottom navigation)
- A hand-written static home screen with the same design system, kept for fair comparison
- In-app benchmark harness (TTR, TTI, schema parse, view build, scroll frame proxy)

## Architecture

```mermaid
flowchart LR
  J["JSON payload (src/mock-server)"] --> S["Schema types (SDUIScreen)"]
  S --> R["Renderer (renderScreen)"]
  R --> Reg{"Component registry"}
  Reg -- "known type" --> C["Native components"]
  Reg -- "unknown type" --> F["FallbackComponent + warning log"]
  C --> A["Action dispatcher"]
  A -->|navigate / update_state / open_bottom_sheet / compute_value| N["Navigation shell"]
```

Key decisions, written up in detail in [SCHEMA_DESIGN.md](SCHEMA_DESIGN.md):

1. Flat list of sections with optional nesting, so the common case stays simple.
2. Every node carries `type` and `version`, so the client can pick a renderer or fallback per contract version.
3. One generic action shape instead of per-component callbacks.
4. Tokenized styling (`padding: "md"`) rather than raw pixels from the server.
5. Unknown types never crash the app.

Component prop contracts live in [COMPONENT_REGISTRY.md](COMPONENT_REGISTRY.md) and section examples in [SECTIONS.md](SECTIONS.md).

Example node:

```json
{
  "id": "bannerCard",
  "type": "ClickableCard",
  "version": "1.0",
  "props": { "title": "Exclusive Offer", "subtitle": "Save 20% today", "image": "promo_banner" }
}
```

## Performance

[PERF.md](PERF.md) defines the benchmark method (release build, `adb shell am start -S`, `dumpsys gfxinfo`, in-app `RNBenchmark` log timings, 10 cold-start runs and 5 scroll runs per variant, SDUI vs static). The result tables are **not filled in yet**, so no numbers are claimed here.

## Tech stack

React Native 0.86, React 19, TypeScript, Jest with `react-test-renderer`, `react-native-safe-area-context`.

## Getting started

Prerequisites: Node.js 22.11+, Android Studio or Xcode set up for React Native.

```bash
git clone https://github.com/DheerajKhush/sdui-react-native.git
cd sdui-react-native
npm install
npm start
# in another terminal
npm run android   # or: npm run ios (run `bundle exec pod install` in ios/ first)
```

The payload is bundled as JSON in `src/mock-server`, so no backend is needed.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Start Metro |
| `npm run android` / `npm run ios` | Build and run the app |
| `npm test` | Run Jest tests |
| `npm run lint` | Run ESLint |

## Roadmap

- [ ] Fill in the PERF.md benchmark tables on a real device
- [ ] Register `BannerCarousel` (implemented, not yet in the registry)
- [ ] Runtime schema validation and version negotiation
- [ ] Fetch the payload over the network instead of bundling it
- [ ] Fix remaining TypeScript errors (`npx tsc --noEmit`)
- [ ] Screenshots

## License

No license file yet. All rights reserved by default until one is added.

## Author

Built by **Dheeraj Khushalani** - [GitHub](https://github.com/DheerajKhush) - [LinkedIn](https://www.linkedin.com/in/dheeraj-khushalani)
