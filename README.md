# Vimaan Suan Foundation website

React + TypeScript + Vite approval prototype, developed with Project ROAM.

## Current scope

All six pages are implemented: Home, About, Adopt, Cats, Contact and Donate. Shared navigation uses React Router, preserves the plain Donate link styling, and indicates the current page. Route changes update titles/descriptions and move focus to the main content.

Contact and adoption forms support client-side field checks only. Sending is disabled; no submission service is connected. Donation amounts are USD ($10/$25/$50/$100 or custom), with one-time/monthly selection. Payment processing is disabled. No payment credentials, submissions, analytics, browser storage, or unapproved external integrations are used. Use sample form details only.

The official logo is stored unchanged in `src/assets/logo/vimaan-suan-foundation.png` and shared by the header and footer through `src/config/site.ts`. It was retrieved from `src/cropped-VSLogo-e1600559365550.png` at upstream commit `7b9885e4d7e24dfe86fda692743f6c1fa37a596c`. The original 150 × 150 PNG is rendered with its colours and proportions preserved; do not redraw or generate a substitute.

All ten photography slots are intentional numbered placeholders, with the original IDs preserved. See [IMAGE_GUIDE.md](IMAGE_GUIDE.md). Never renumber or reuse assigned or retired IDs.

## Development

Use Node 24 (`nvm use`, when nvm is installed) and npm. Dependencies are installed locally, not tracked in Git.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

`build` runs the type checker and writes production assets to `dist/`.

## Browser checks

```sh
npx playwright install chromium
npm run build
npm test
```

When Chromium is already installed, select it without downloading another browser:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test
```

The suite starts a production preview on port 4173 through the Vite API, so the runner can close it cleanly. Its 26 desktop/mobile checks cover all six direct routes, page metadata, logo loading, permanent image IDs, mobile menu behaviour, keyboard access, navigation, field errors, conditional phone requirements, USD donation controls, lack of submission/storage, and 404 handling. It checks overflow from 320px to 1440px. It is not a full accessibility audit.

## Structure

- `src/config/`: site settings and the permanent image registry.
- `src/components/layout/`: header, navigation and footer.
- `src/components/ui/`: image, page-introduction, demo-notice and shared enquiry-form components.
- `src/pages/`: the six page components.
- `src/styles/`: shared tokens, base styles, homepage styling and supporting-page styles.
- `tests/`: browser regression checks.
- `docs/CLEANUP_REVIEW.md`: separate cleanup checkpoint and evidence.

There are no third-party fonts, stock images, animal listings, or invented contact details. Foundation activities/history and partner details remain pending verification. The preview is marked `noindex, nofollow`; review this before public launch. Future production hosting must rewrite application routes to `index.html`.

Vite may report upstream `use client` directive warnings from React Router/Lucide. This is a client-only SPA; the production build completes and browser tests exercise the generated bundle.

## Prototype handoff

See [docs/PROTOTYPE_REVIEW.md](docs/PROTOTYPE_REVIEW.md) for implemented behaviour, remaining content and production prerequisites. The `demo` flag in `src/config/site.ts` identifies the prototype; changing it does not activate sending or payments. There are no production handlers to enable.
