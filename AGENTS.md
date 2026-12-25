# Grandmaster Strategy Cards — Ebony & Brass

Interactive matte-ebony and antique-brass strategy cards for the Top 10 chess grandmasters (EN/RU) with WebGL 3D wide-arc curved-cylinder card transitions on swipe, tactile touch/pointer 3D tilt with ring halo, motionless flat rest state, and a single-progress 3D flip-and-expand choreography into the back-of-card editorial Biography view.

## Structure
- `index.html`, `styles.css` — Ebony & Brass layout (`Cormorant Garamond`, `JetBrains Mono`, `Caveat`, `Manrope`), shared top-right `EN / RU` switcher and borderless sound toggle, full-stage WebGL deck canvas with balanced caption & brass rail footer, and a fixed matte-ebony card-back Biography shell (`#bio-view`) with sweeping brass sheen, embossed hairline ornament, and zero-reflow expanding content wrapper (`.bio-inner`).
- `src/data.js` — Top 10 grandmasters dataset (Carlsen, Kasparov, Fischer, Tal, Karpov, Capablanca, Alekhine, Anand, Nakamura, Polgár) with EN/RU card fields, full EN/RU biographies (`years`, `title`, `archetype`, `lead`, `paragraphs`, `milestones`), warm `brassTone` tuning, and 25 custom SVG brass emblems.
- `src/foil-shader.js` — `CurvedDeckRenderer`: unified WebGL wide-arc curved-cylinder deck renderer (`cylR = 1.06 W`, `spacing = 1.24 W`, 36-segment mesh per card, `26px` rounded SDF corners) with live micro-etched antique-brass guilloché shader, 2× retina card overlay baker, optical depth-of-field blur + subtle chromatic dispersion on receding flanks, antique-brass SDF bevel rim, touch/pointer halo ring, and native WebGL 3D front-face flip rotation (`u_flipY`, `u_flipScale`) with sweeping specular brass glare (plus Canvas 2D fallback).
- `src/handwriting.js` — Organic calligraphic handwriting reveal canvas (`Caveat`) supporting Latin & Cyrillic with offscreen sizing and per-frame WebGL texture sync.
- `src/audio.js` — Synthesized WebAudio foley voiced for Ebony & Brass (Staunton ebony piece tap, chess-clock lever detent, monograph page turn).
- `src/app.js` — 3-slot recycled curved-cylinder deck controller, zero-idle-motion rAF scheduler (`_wake()`), unified touch & mouse interactions (instant tilt + 170ms hold for 360° touch inspection, horizontal wide-arc curved swipe, single-progress `bioProgress` 0→1 live-drag and animated 3D flip-and-expand to/from Biography), keyboard/wheel controls, EN/RU persistence.
- `scripts/engrave_portraits.py` — Procedural warm silver-sepia intaglio engraving pipeline (`--crop` + MediaPipe masks -> `assets/portraits/*.webp`).
- `scripts/build-standalone.mjs` — Single-file offline builder outputting `dist/grandmaster-cards-standalone.html`.

## Deployment & Verification
- Syntax: `node --check src/*.js`
- Build standalone: `node scripts/build-standalone.mjs`
- Live host: `https://neophytes.dev/chess/` (`/var/www/neophytes/chess/`)
- Mirror: `https://bizneskind-droid.github.io/grandmaster-strategy-cards/`
