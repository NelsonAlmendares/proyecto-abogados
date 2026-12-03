# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page landing for **Lic. Verónica Paniagua** (Salvadoran attorney & notary in Los Angeles). The design brief `prompt_de_dise_o_ui_ux_landing_page_abogado.md` (Spanish) is the source of truth for copy, palette and sections — Spanish copy must match it verbatim.

## Stack & commands

React 19 + Material UI 9 (Emotion) + Vite 8, plain JSX (no TypeScript). Leaflet 1.9 (npm) with Esri World Street Map tiles for the map. No linter or tests.

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the build

## Architecture

- `src/theme.js` — MUI theme with `cssVariables` + `colorSchemes` (light/dark). Tokens are emitted as CSS vars; dark mode is the `[data-theme="dark"]` attribute on `<html>` (`InitColorSchemeScript` in `main.jsx` prevents flash). Custom palette keys: `background.alt` (cream / #121212), `background.footer`, `ink` (black/white inverted per scheme). Navy blue `#011B51` is identical in both schemes.
- `src/i18n/translations.js` — all copy for `es` / `en` plus the `CONTACT` constants (phone, email, address, coordinates). Never hard-code visible text in components; use `const { t } = useI18n()` and `t('section.key')` (can return arrays).
- `src/i18n/LanguageContext.jsx` — language state, persisted in localStorage, sets `<html lang>`.
- `src/components/` — one component per section, rendered in order by `App.jsx`: Header → Hero → Powers (`#poderes`) → Services (`#servicios`) → Quote → Contact (`#contacto`, with `LeafletMap`) → Footer. `Decorations.jsx` holds the pixel-square clusters, pastel circles and eyebrow labels.
- `LeafletMap.jsx` creates the map imperatively in an effect (no react-leaflet), uses an inline-SVG `divIcon` pin, and inverts tiles in dark mode via CSS filter.
- Styling is done with `sx` props; use CSS grid via `Box` rather than MUI `Grid`. Buttons are pill-shaped globally via theme overrides.
- Images are hot-linked from Unsplash (placeholders until the client supplies photos).
