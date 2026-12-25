# Grandmaster Strategy Cards — Ebony & Brass

Interactive matte-ebony and antique-brass strategy cards for the Top 10 chess grandmasters (EN/RU) with C¹-continuous WebGL 3D curved-cylinder card transitions on swipe, motionless static 3D resting tilt poise layered with tactile touch/pointer 3D tilt and ring halo, and a single-progress 3D flip-and-expand choreography across a centered engraved Staunton Pawn card back into an obsidian minimalist monograph Biography with scroll-parallax drifting chess pieces.

## Structure
- `index.html`, `styles.css` — Ebony & Brass layout (`Cormorant Garamond`, `JetBrains Mono`, `Caveat`, `Manrope`), shared top-right `EN / RU` switcher and borderless sound toggle, full-stage WebGL deck canvas with balanced caption & brass rail footer, and a fixed deep-obsidian (`#050404`) card-back Biography shell (`#bio-view`) featuring a sweeping sheen, centered Staunton Pawn reverse emblem (`#bio-card-ornament`), 12 antique-brass 3-depth scroll-parallax drifting chess piece silhouettes (`#bio-parallax`), and pure minimalist monograph typography (zero tables, dividers, quote lines, or navigation buttons).
- `src/data.js` — Top 10 grandmasters dataset (Carlsen, Kasparov, Fischer, Tal, Karpov, Capablanca, Alekhine, Anand, Nakamura, Polgár) with EN/RU card fields, full 4-paragraph EN/RU biographies (`years`, `title`, `archetype`, `lead`, `paragraphs`, `milestones`), warm `brassTone` tuning, and 25 custom SVG brass emblems.
- `src/foil-shader.js` — `CurvedDeckRenderer`: unified WebGL convex curved-cylinder deck renderer (`flatHalf = 0.0`, `cylR = 0.88 W`, `spacing = 1.24 W`, `swipeCamZ = 1.88 W`, wide `0..0.62` bend blend for sculptural mid-swipe arc with zero landing snap, 36-segment mesh per card, `26px` rounded SDF corners) with static 3D resting poise (`rotZ = +2.3°` Y-up, `rotY = -6°`, `rotX = +3.5°`), live micro-etched antique-brass guilloché shader, 2× retina card overlay baker, optical depth-of-field blur + subtle chromatic dispersion on receding flanks, antique-brass SDF bevel rim, touch/pointer halo ring, and native WebGL 3D front-face flip rotation (`u_flipY`, `u_flipScale`) with sweeping specular brass glare (plus Canvas 2D fallback).
- `src/handwriting.js` — Organic calligraphic handwriting reveal canvas (`Caveat`) supporting Latin & Cyrillic with offscreen sizing and per-frame WebGL texture sync.
- `src/audio.js` — Synthesized WebAudio foley voiced for Ebony & Brass (Staunton ebony piece tap, chess-clock lever detent, monograph page turn).
- `src/app.js` — 3-slot recycled curved-cylinder deck controller, zero-idle-motion rAF scheduler (`_wake()`), analytical critically-damped `dt`-normalized swipe spring (`SWIPE_SPRING_OMEGA = 9.6`), unified touch & mouse interactions (instant tilt + 170ms hold for 360° touch inspection, horizontal curved swipe, single-progress `bioProgress` 0→1 live-drag and animated 3D flip-and-expand to/from Biography), smooth `dt`-normalized damped Biography scroll-parallax controller (stops cleanly at rest with `_parallaxRafId === null`), keyboard/wheel controls (including `Escape`, scroll-up/pull-down at top to return to card), and EN/RU persistence.
- `scripts/engrave_portraits.py` — Procedural warm silver-sepia intaglio engraving pipeline (`--crop` + MediaPipe masks -> `assets/portraits/*.webp`).
- `scripts/build-standalone.mjs` — Single-file offline builder outputting `dist/grandmaster-cards-standalone.html`.

## Deployment & Verification
- Syntax: `node --check src/*.js`
- Build standalone: `node scripts/build-standalone.mjs`
- Live host: `https://neophytes.dev/chess/` (`/var/www/neophytes/chess/`)
- Mirror: `https://bizneskind-droid.github.io/grandmaster-strategy-cards/`
