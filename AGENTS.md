# Grandmaster Strategy Cards

Interactive dark anodized-metal strategy cards for the Top 10 chess grandmasters (EN/RU), inspired by `recent.design/i/6dp2tic-investor-strategy-cards`.

## Structure
- `index.html`, `styles.css` — Main stage, anodized metallic card frame, bevel specular border, top-right EN/RU switcher, SVG RGB swipe dispersion filters.
- `src/data.js` — Top 10 grandmasters dataset (Carlsen, Kasparov, Fischer, Tal, Karpov, Capablanca, Alekhine, Anand, Nakamura, Polgár) with EN/RU metadata and 25 custom SVG foil emblems.
- `src/foil-shader.js` — Real-time WebGL micro-etched metallic wave foil shader with 3D-tilt specular iridescence (plus Canvas 2D fallback).
- `src/handwriting.js` — Organic calligraphic handwriting reveal canvas supporting Latin and Cyrillic (`Caveat`).
- `src/audio.js` — Synthesized WebAudio metallic swipe and detent foley.
- `src/app.js` — 3-slot recycled 3D swipe carousel, tilt spring physics, RGB swipe aberration, keyboard/wheel/touch/gyro controls, EN/RU persistence.
- `scripts/engrave_portraits.py` — Procedural intaglio cross-hatch laser-engraving pipeline for transparent portraits (`assets/portraits/*.webp`).
- `scripts/build-standalone.mjs` — Single-file offline builder outputting `dist/grandmaster-cards-standalone.html`.

## Verification
- Syntax: `node --check src/*.js`
- Build standalone: `node scripts/build-standalone.mjs`
- Serve locally: `python3 -m http.server 8080` or open `dist/grandmaster-cards-standalone.html` directly via `file://`.
