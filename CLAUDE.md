# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build → dist/
npm run preview   # Serve production build locally
npm run lint      # ESLint (flat config, ESLint 9+)
```

No test framework is configured.

## Architecture

React 19 SPA built with Vite. Two pages, no backend, no state management.

**Routing** (`src/App.jsx`): React Router DOM v7 with two routes — `/` (Home) and `/press` (PressKit).

**Data**: All data is static. Tour dates live in `src/data/tourDates.js` as a plain array. No API calls anywhere.

**Styling**: Single global stylesheet `src/index.css` (~310 lines). Uses CSS custom properties for the design system — `--color-bg` (#1a2e2e), `--color-gold` (#c4a35a), Space Mono font. Styles are organized by feature section within the one file (no CSS modules or preprocessors).

**Components**: Small, prop-driven. `TrackCard` is the only reusable generic component; the rest are page-section components. `LatestRelease.jsx` and `SoundCloudPlayer.jsx` exist but are unused.

**Assets**: `public/artist.jpg` is the hero image. `src/assets/` is empty.
