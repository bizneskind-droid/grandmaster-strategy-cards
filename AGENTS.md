# Grandmaster Strategy Cards — Ebony & Brass

Interactive matte-ebony and antique-brass strategy cards for the Top 10 chess grandmasters (EN/RU) with circular arc swipe transitions, motionless rest state, and a scroll-down editorial Biography Dossier.

## Structure
- `index.html`, `styles.css` — Ebony & Brass card stage (`Cormorant Garamond`, `JetBrains Mono`, `Caveat`, `Manrope`), editorial top-right `EN / RU` switcher and borderless sound toggle, circular-arc 3D card deck, and full Biography Dossier monograph view.
- `src/data.js` — Top 10 grandmasters dataset (Carlsen, Kasparov, Fischer, Tal, Karpov, Capablanca, Alekhine, Anand, Nakamura, Polgár) with EN/RU card fields, full EN/RU biographies (`years`, `title`, `archetype`, `lead`, `paragraphs`, `milestones`, `signatureGame`), warm `brassTone` tuning, and 25 custom SVG brass emblems.
- `src/foil-shader.js` — Real-time WebGL micro-etched antique-brass guilloché shader reacting strictly to interactive 3D tilt (zero idle drift; includes Canvas 2D fallback).
- `src/handwriting.js` — Organic calligraphic handwriting reveal canvas supporting Latin and Cyrillic (`Caveat`) with auto-fit sizing and safe descender padding.
- `src/audio.js` — Synthesized WebAudio foley voiced for Ebony & Brass (Staunton ebony piece tap, chess-clock lever detent, monograph page turn).
- `src/app.js` — 3-slot recycled circular-arc 3D swipe carousel, zero-idle-motion rAF scheduler (`_wake()`), vertical transition to/from Biography Dossier (wheel, touch swipe, `ArrowDown`/`Escape`, button), keyboard/touch/gyro controls, EN/RU persistence.
- `scripts/engrave_portraits.py` — Procedural warm silver-sepia intaglio engraving pipeline (`--crop` + MediaPipe masks -> `assets/portraits/*.webp`).
- `scripts/build-standalone.mjs` — Single-file offline builder outputting `dist/grandmaster-cards-standalone.html`.

## Deployment & Verification
- Syntax: `node --check src/*.js`
- Build standalone: `node scripts/build-standalone.mjs`
- Live host: `https://neophytes.dev/chess/` (`/var/www/neophytes/chess/`)
- Mirror: `https://bizneskind-droid.github.io/grandmaster-strategy-cards/`
