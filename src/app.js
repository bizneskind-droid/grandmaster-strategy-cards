import { GRANDMASTERS, FOIL_GLYPHS, UI_COPY } from './data.js';
import { FoilRenderer } from './foil-shader.js';
import { HandwritingReveal } from './handwriting.js';
import { TactileAudio } from './audio.js';

const N = GRANDMASTERS.length;
const mod = (i, n) => ((i % n) + n) % n;

const BIO_META_LABELS = {
  en: { years: 'Years', origin: 'Origin' },
  ru: { years: 'Годы', origin: 'Откуда' },
};

class ChessCardsApp {
  constructor() {
    this.index = 0;
    this.lang = this._detectInitialLang();
    this.audio = new TactileAudio();
    this._bioOpen = false;
    this._bioOpenedAt = 0;
    this._bioReachedTopAt = 0;
    this._bioTouchStartY = null;
    this._bioTouchStartedAtTop = false;
    this._rafId = null;

    // Perfectly still at rest: zero idle wobble
    this.tilt = { x: 0, y: 0 };
    this.targetTilt = { x: 0, y: 0 };
    this.isPointerOnCard = false;

    this.swipe = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
      offset: 0,
      targetOffset: 0,
      lockedAxis: null, // 'swipe' | 'vertical' | null
    };

    // Card Stage DOM
    this.viewport = document.getElementById('deck-viewport');
    this.ambientGlow = document.getElementById('ambient-glow');
    this.gmCaption = document.getElementById('gm-caption');
    this.gmName = document.getElementById('gm-name');
    this.gmSubtitle = document.getElementById('gm-subtitle');
    this.deckRail = document.getElementById('deck-rail');
    this.bioCue = document.getElementById('bio-cue');
    this.bioCueLabel = document.getElementById('bio-cue-label');
    this.langSwitch = document.getElementById('lang-switch');
    this.soundBtn = document.getElementById('sound-btn');
    this.navPrev = document.getElementById('nav-prev');
    this.navNext = document.getElementById('nav-next');

    // Biography Dossier DOM
    this.bioView = document.getElementById('bio-view');
    this.bioBackTop = document.getElementById('bio-back-top');
    this.bioBackTopLabel = document.getElementById('bio-back-top-label');
    this.bioBackBottom = document.getElementById('bio-back-bottom');
    this.bioBackBottomLabel = document.getElementById('bio-back-bottom-label');
    this.bioPortrait = document.getElementById('bio-portrait');
    this.bioTitle = document.getElementById('bio-title');
    this.bioName = document.getElementById('bio-name');
    this.bioLabelYears = document.getElementById('bio-label-years');
    this.bioLabelOrigin = document.getElementById('bio-label-origin');
    this.bioLabelElo = document.getElementById('bio-label-elo');
    this.bioLabelStyle = document.getElementById('bio-label-style');
    this.bioMetaYears = document.getElementById('bio-meta-years');
    this.bioMetaOrigin = document.getElementById('bio-meta-origin');
    this.bioMetaElo = document.getElementById('bio-meta-elo');
    this.bioMetaStyle = document.getElementById('bio-meta-style');
    this.bioLead = document.getElementById('bio-lead');
    this.bioParagraphs = document.getElementById('bio-paragraphs');
    this.bioMilestonesHeading = document.getElementById('bio-milestones-heading');
    this.bioMilestones = document.getElementById('bio-milestones');
    this.bioGameHeading = document.getElementById('bio-game-heading');
    this.bioGameTitle = document.getElementById('bio-game-title');
    this.bioGameEvent = document.getElementById('bio-game-event');
    this.bioGameOpeningLabel = document.getElementById('bio-game-opening-label');
    this.bioGameOpening = document.getElementById('bio-game-opening');
    this.bioGameMoves = document.getElementById('bio-game-moves');
    this.bioGameNote = document.getElementById('bio-game-note');
    this.bioPrev = document.getElementById('bio-prev');
    this.bioPrevLabel = document.getElementById('bio-prev-label');
    this.bioPrevName = document.getElementById('bio-prev-name');
    this.bioNext = document.getElementById('bio-next');
    this.bioNextLabel = document.getElementById('bio-next-label');
    this.bioNextName = document.getElementById('bio-next-name');

    // SVG optical dispersion nodes
    this.chromaL_Warm = document.getElementById('chroma-left-warm');
    this.chromaL_Cool = document.getElementById('chroma-left-cool');
    this.chromaL_Blur = document.getElementById('chroma-left-blur');
    this.chromaR_Warm = document.getElementById('chroma-right-warm');
    this.chromaR_Cool = document.getElementById('chroma-right-cool');
    this.chromaR_Blur = document.getElementById('chroma-right-blur');

    // 3 recycled physical slots: prev (-1), active (0), next (+1)
    this.slots = [-1, 0, 1].map((rel) => {
      const el = this.viewport.querySelector(`.card-slot[data-slot="${rel}"]`);
      return this._createCardSlot(el, rel);
    });

    this._buildRail();
    this._bindEvents();
    this._syncLanguageUI();
    this._syncAllSlots({ animateQuote: false });
    this._syncBio();

    // Render initial motionless resting frame immediately
    this._renderScene();

    // Preload portraits silently
    GRANDMASTERS.forEach((gm) => {
      const img = new Image();
      img.src = gm.portrait;
    });

    // Wait for Caveat font before running initial handwriting reveal
    const startQuote = () => {
      const center = this.slots[1];
      center.handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: this._bioOpen });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startQuote);
    } else {
      setTimeout(startQuote, 180);
    }

    this._tick = this._tick.bind(this);
  }

  get isBioOpen() {
    return this._bioOpen;
  }

  _detectInitialLang() {
    try {
      const saved = localStorage.getItem('gm-cards-lang');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (_) {}
    return 'en';
  }

  _createCardSlot(slotEl, rel) {
    slotEl.innerHTML = `
      <article class="metal-card">
        <div class="card-bevel" aria-hidden="true"></div>
        <div class="card-surface">
          <canvas class="foil-canvas" aria-hidden="true"></canvas>
          <div class="foil-emblems" aria-hidden="true">
            <div class="emblem-col emblem-left"></div>
            <div class="emblem-col emblem-right"></div>
          </div>
          <div class="portrait-wrap">
            <img class="portrait-img" alt="" draggable="false" />
          </div>
          <div class="card-vignette" aria-hidden="true"></div>
          <div class="card-glare" aria-hidden="true"></div>
          <div class="card-city"></div>
          <div class="card-bottom">
            <div class="card-stat-row">
              <span class="card-elo"></span>
              <span class="card-elo-unit"></span>
            </div>
            <div class="handwriting-wrap">
              <canvas class="handwriting-canvas"></canvas>
            </div>
          </div>
          <div class="card-edge-tag"></div>
          <div class="pointer-halo" aria-hidden="true"></div>
        </div>
      </article>
    `;

    const cardEl = slotEl.querySelector('.metal-card');
    const foilCanvas = slotEl.querySelector('.foil-canvas');
    const hwCanvas = slotEl.querySelector('.handwriting-canvas');

    return {
      rel,
      slotEl,
      cardEl,
      foilCanvas,
      foil: new FoilRenderer(foilCanvas),
      handwriting: new HandwritingReveal(hwCanvas),
      emblemLeft: slotEl.querySelector('.emblem-left'),
      emblemRight: slotEl.querySelector('.emblem-right'),
      portraitImg: slotEl.querySelector('.portrait-img'),
      cityEl: slotEl.querySelector('.card-city'),
      eloEl: slotEl.querySelector('.card-elo'),
      eloUnitEl: slotEl.querySelector('.card-elo-unit'),
      edgeTagEl: slotEl.querySelector('.card-edge-tag'),
      haloEl: slotEl.querySelector('.pointer-halo'),
      gmId: null,
      renderedLang: null,
    };
  }

  _populateSlot(slot, gmIndex, { animateQuote = false } = {}) {
    const gm = GRANDMASTERS[mod(gmIndex, N)];
    const loc = gm[this.lang];
    const ui = UI_COPY[this.lang];

    const changedGm = slot.gmId !== gm.id;
    const changedLang = slot.renderedLang !== this.lang;

    if (changedGm) {
      slot.gmId = gm.id;
      slot.portraitImg.src = gm.portrait;
      slot.portraitImg.alt = loc.name;
      slot.eloEl.textContent = gm.elo;
      slot.foil.setConfig(gm.seed, gm.brassTone ?? 0);

      slot.emblemLeft.innerHTML = gm.glyphsLeft
        .map((k) => `<span class="foil-emblem">${FOIL_GLYPHS[k] || ''}</span>`)
        .join('');
      slot.emblemRight.innerHTML = gm.glyphsRight
        .map((k) => `<span class="foil-emblem">${FOIL_GLYPHS[k] || ''}</span>`)
        .join('');
    }

    if (changedGm || changedLang) {
      slot.renderedLang = this.lang;
      slot.portraitImg.alt = loc.name;
      slot.cityEl.textContent = loc.city;
      slot.eloUnitEl.textContent = ui[gm.eloType];
      slot.edgeTagEl.textContent = loc.edgeTag;

      if (slot.rel === 0 && animateQuote && !this._bioOpen) {
        slot.handwriting.setText(loc.quote, { instant: false });
      } else {
        slot.handwriting.setText(loc.quote, { instant: true });
      }
    }
  }

  _syncAllSlots({ animateQuote = true } = {}) {
    this._populateSlot(this.slots[0], this.index - 1, { animateQuote: false });
    this._populateSlot(this.slots[1], this.index, { animateQuote });
    this._populateSlot(this.slots[2], this.index + 1, { animateQuote: false });
    this._syncFooter();
  }

  _syncFooter() {
    const gm = GRANDMASTERS[this.index];
    const loc = gm[this.lang];

    this.gmCaption.classList.add('is-swapping');
    clearTimeout(this._captionTimer);
    this._captionTimer = setTimeout(() => {
      this.gmName.textContent = loc.name;
      this.gmSubtitle.textContent = loc.bio.title;
      this.gmCaption.classList.remove('is-swapping');
    }, 85);

    const pips = this.deckRail.querySelectorAll('.rail-pip');
    pips.forEach((pip, i) => {
      const active = i === this.index;
      pip.classList.toggle('is-active', active);
      pip.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  _syncBio() {
    const gm = GRANDMASTERS[this.index];
    const loc = gm[this.lang];
    const bio = loc.bio;
    const ui = UI_COPY[this.lang];
    const labels = BIO_META_LABELS[this.lang];

    this.bioPortrait.src = gm.portrait;
    this.bioPortrait.alt = loc.name;
    this.bioTitle.textContent = bio.title;
    this.bioName.textContent = loc.name;

    this.bioLabelYears.textContent = labels.years;
    this.bioLabelOrigin.textContent = labels.origin;
    this.bioLabelElo.textContent = ui[gm.eloType];
    this.bioLabelStyle.textContent = ui.playingStyle;

    this.bioMetaYears.textContent = bio.years;
    this.bioMetaOrigin.textContent = loc.city;
    this.bioMetaElo.textContent = gm.elo;
    this.bioMetaStyle.textContent = bio.archetype;

    this.bioLead.textContent = bio.lead;

    this.bioParagraphs.innerHTML = '';
    bio.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      this.bioParagraphs.appendChild(p);
    });

    this.bioMilestonesHeading.textContent = ui.milestonesHeading;
    this.bioMilestones.innerHTML = '';
    bio.milestones.forEach((m) => {
      const li = document.createElement('li');
      li.className = 'bio-milestone-row';
      const yr = document.createElement('span');
      yr.className = 'bio-milestone-year';
      yr.textContent = m.year;
      const desc = document.createElement('span');
      desc.className = 'bio-milestone-text';
      desc.textContent = m.text;
      li.append(yr, desc);
      this.bioMilestones.appendChild(li);
    });

    const game = bio.signatureGame;
    this.bioGameHeading.textContent = ui.signatureGameHeading;
    this.bioGameTitle.textContent = game.title;
    this.bioGameEvent.textContent = game.event;
    this.bioGameOpeningLabel.textContent = ui.openingLabel;
    this.bioGameOpening.textContent = game.opening;
    this.bioGameMoves.textContent = game.moves;
    this.bioGameNote.textContent = game.note;

    const prevGm = GRANDMASTERS[mod(this.index - 1, N)][this.lang];
    const nextGm = GRANDMASTERS[mod(this.index + 1, N)][this.lang];
    this.bioPrevLabel.textContent = ui.prevBio;
    this.bioPrevName.textContent = prevGm.name;
    this.bioNextLabel.textContent = ui.nextBio;
    this.bioNextName.textContent = nextGm.name;
  }

  _buildRail() {
    this.deckRail.innerHTML = GRANDMASTERS.map(
      (gm, i) =>
        `<button class="rail-pip${i === 0 ? ' is-active' : ''}" type="button" data-jump="${i}" aria-label="${gm.en.name}"></button>`
    ).join('');
  }

  _syncLanguageUI() {
    const ui = UI_COPY[this.lang];
    document.documentElement.lang = this.lang;
    this.langSwitch.dataset.lang = this.lang;
    this.langSwitch.querySelectorAll('.lang-opt').forEach((btn) => {
      const on = btn.dataset.setLang === this.lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    this.navPrev.setAttribute('aria-label', ui.prevAria);
    this.navNext.setAttribute('aria-label', ui.nextAria);
    this.soundBtn.setAttribute('aria-label', this.audio.enabled ? ui.soundOn : ui.soundOff);
    this.bioCueLabel.textContent = ui.scrollBio;
    this.bioBackTopLabel.textContent = ui.backToCard;
    this.bioBackBottomLabel.textContent = ui.backToCard;

    const pips = this.deckRail.querySelectorAll('.rail-pip');
    pips.forEach((pip, i) => pip.setAttribute('aria-label', GRANDMASTERS[i][this.lang].name));
  }

  setLanguage(lang) {
    if (lang !== 'en' && lang !== 'ru') return;
    if (lang === this.lang) return;
    this.audio.unlock();
    this.audio.playDetent();
    this.lang = lang;
    try { localStorage.setItem('gm-cards-lang', lang); } catch (_) {}
    this._syncLanguageUI();
    this._syncAllSlots({ animateQuote: !this._bioOpen });
    this._syncBio();
    this._wake();
  }

  step(delta) {
    if (!delta) return;
    this.audio.unlock();
    this.audio.playCardSwipe(delta > 0 ? 1 : -1);

    this.index = mod(this.index + delta, N);
    if (!this._bioOpen) {
      this.swipe.offset = delta > 0 ? Math.min(1, this.swipe.offset + 1) : Math.max(-1, this.swipe.offset - 1);
      this.swipe.targetOffset = 0;
      this.tilt.x = delta > 0 ? -0.1 : 0.1;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
    } else {
      this.swipe.offset = 0;
      this.swipe.targetOffset = 0;
      this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
    }

    this._syncAllSlots({ animateQuote: !this._bioOpen });
    this._syncBio();
    this._wake();
  }

  jumpTo(targetIdx) {
    const clamped = mod(targetIdx, N);
    if (clamped === this.index) return;
    this.audio.unlock();
    this.audio.playDetent();
    const diff = clamped - this.index;
    const dir = diff > 0 ? 1 : -1;
    this.index = clamped;
    if (!this._bioOpen) {
      this.swipe.offset = dir * 0.85;
      this.swipe.targetOffset = 0;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
    } else {
      this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
    }
    this._syncAllSlots({ animateQuote: !this._bioOpen });
    this._syncBio();
    this._wake();
  }

  openBio() {
    if (this._bioOpen) return;
    this.audio.unlock();
    this.audio.playPageFlip(1);
    this._bioOpen = true;
    this._bioOpenedAt = performance.now();
    this._bioReachedTopAt = 0;
    this.swipe.active = false;
    this.swipe.lockedAxis = null;
    this.swipe.offset = 0;
    this.swipe.targetOffset = 0;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;
    this.isPointerOnCard = false;
    this.slots[1].haloEl.classList.remove('is-visible');
    this.viewport.classList.remove('is-dragging');

    this._syncBio();
    this.bioView.scrollTop = 0;
    document.body.classList.add('is-bio-open');
    this.bioView.setAttribute('aria-hidden', 'false');
    this._wake();
  }

  closeBio() {
    if (!this._bioOpen) return;
    this.audio.unlock();
    this.audio.playPageFlip(-1);
    this._bioOpen = false;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;
    this.tilt.x = 0;
    this.tilt.y = 0;
    document.body.classList.remove('is-bio-open');
    this.bioView.setAttribute('aria-hidden', 'true');
    this._renderScene();
  }

  _bindEvents() {
    // Shared top-right controls
    this.langSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-lang]');
      if (btn) this.setLanguage(btn.dataset.setLang);
    });

    this.soundBtn.addEventListener('click', () => {
      const next = !this.audio.enabled;
      this.audio.setEnabled(next);
      this.soundBtn.setAttribute('aria-pressed', String(next));
      const ui = UI_COPY[this.lang];
      this.soundBtn.setAttribute('aria-label', next ? ui.soundOn : ui.soundOff);
      if (next) this.audio.playDetent();
    });

    // Card navigation
    this.navPrev.addEventListener('click', () => this.step(-1));
    this.navNext.addEventListener('click', () => this.step(1));
    this.bioCue.addEventListener('click', () => this.openBio());

    this.deckRail.addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump]');
      if (pip) this.jumpTo(Number(pip.dataset.jump));
    });

    // Bio controls
    this.bioBackTop.addEventListener('click', () => this.closeBio());
    this.bioBackBottom.addEventListener('click', () => this.closeBio());
    this.bioPrev.addEventListener('click', () => this.step(-1));
    this.bioNext.addEventListener('click', () => this.step(1));

    // Track when bio scroll settles at top so inertial scroll doesn't instantly close bio
    let wasAtTop = true;
    this.bioView.addEventListener(
      'scroll',
      () => {
        const atTop = this.bioView.scrollTop <= 2;
        if (atTop && !wasAtTop) {
          this._bioReachedTopAt = performance.now();
        }
        wasAtTop = atTop;
      },
      { passive: true }
    );

    // Touch pull-down at top of bio closes dossier
    this.bioView.addEventListener(
      'touchstart',
      (e) => {
        if (!this._bioOpen || e.touches.length !== 1) return;
        this._bioTouchStartY = e.touches[0].clientY;
        this._bioTouchStartedAtTop = this.bioView.scrollTop <= 2;
      },
      { passive: true }
    );

    this.bioView.addEventListener(
      'touchmove',
      (e) => {
        if (!this._bioOpen || !this._bioTouchStartedAtTop || this._bioTouchStartY === null) return;
        if (performance.now() - this._bioOpenedAt < 450) return;
        const dy = e.touches[0].clientY - this._bioTouchStartY;
        if (dy > 65 && this.bioView.scrollTop <= 2) {
          this._bioTouchStartY = null;
          this._bioTouchStartedAtTop = false;
          this.closeBio();
        }
      },
      { passive: true }
    );

    this.bioView.addEventListener(
      'touchend',
      () => {
        this._bioTouchStartY = null;
        this._bioTouchStartedAtTop = false;
      },
      { passive: true }
    );

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (this._bioOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.closeBio();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.step(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.step(-1);
        }
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        this.step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.step(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.openBio();
      }
    });

    // Wheel navigation: vertical down opens bio, vertical up at top closes bio, horizontal steps deck
    let wheelXAccum = 0;
    let wheelCooldown = 0;
    window.addEventListener(
      'wheel',
      (e) => {
        const now = performance.now();
        if (this._bioOpen) {
          if (
            e.deltaY < -36 &&
            this.bioView.scrollTop <= 2 &&
            now - this._bioOpenedAt > 500 &&
            now - this._bioReachedTopAt > 360
          ) {
            this.closeBio();
          }
          return;
        }

        if (now < wheelCooldown) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          wheelXAccum += e.deltaX;
          if (Math.abs(wheelXAccum) > 55) {
            this.step(wheelXAccum > 0 ? 1 : -1);
            wheelXAccum = 0;
            wheelCooldown = now + 420;
          }
        } else if (e.deltaY > 36) {
          this.openBio();
          wheelCooldown = now + 450;
        }
      },
      { passive: true }
    );

    // Pointer tilt + horizontal circular swipe + vertical swipe-up to Biography
    const vp = this.viewport;

    const updateTiltFromEvent = (clientX, clientY, showHalo) => {
      const centerSlot = this.slots[1];
      const rect = centerSlot.cardEl.getBoundingClientRect();
      if (rect.width < 10) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      this.targetTilt.x = nx;
      this.targetTilt.y = ny;

      if (showHalo) {
        centerSlot.haloEl.style.left = `${((nx + 1) * 50).toFixed(1)}%`;
        centerSlot.haloEl.style.top = `${((ny + 1) * 50).toFixed(1)}%`;
        centerSlot.haloEl.classList.add('is-visible');
      }
      this._wake();
    };

    vp.addEventListener('pointermove', (e) => {
      if (this._bioOpen) return;
      if (!this.swipe.active) {
        if (e.pointerType === 'mouse') {
          this.isPointerOnCard = true;
          updateTiltFromEvent(e.clientX, e.clientY, false);
        }
        return;
      }
      if (e.pointerId !== this.swipe.pointerId) return;

      const dx = e.clientX - this.swipe.startX;
      const dy = e.clientY - this.swipe.startY;
      const now = performance.now();
      const dt = Math.max(8, now - this.swipe.lastTime);
      this.swipe.velocity = (e.clientX - this.swipe.lastX) / dt;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = now;

      if (!this.swipe.lockedAxis && (Math.abs(dx) > 14 || Math.abs(dy) > 14)) {
        if (Math.abs(dx) > Math.abs(dy) * 1.15) {
          this.swipe.lockedAxis = 'swipe';
        } else {
          this.swipe.lockedAxis = 'vertical';
        }
      }

      if (this.swipe.lockedAxis === 'swipe') {
        const cardW = this.slots[1].cardEl.offsetWidth || 340;
        this.swipe.offset = Math.max(-1.15, Math.min(1.15, dx / (cardW * 0.92)));
        this.targetTilt.x = Math.max(-1, Math.min(1, -this.swipe.offset * 0.85));
        this.slots[1].haloEl.classList.remove('is-visible');
        this._wake();
      } else {
        updateTiltFromEvent(e.clientX, e.clientY, true);
      }
    });

    vp.addEventListener('pointerdown', (e) => {
      if (this._bioOpen || (e.button && e.button !== 0)) return;
      this.audio.unlock();
      vp.setPointerCapture(e.pointerId);
      vp.classList.add('is-dragging');

      this.swipe.active = true;
      this.swipe.pointerId = e.pointerId;
      this.swipe.startX = e.clientX;
      this.swipe.startY = e.clientY;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = performance.now();
      this.swipe.velocity = 0;
      this.swipe.lockedAxis = null;

      updateTiltFromEvent(e.clientX, e.clientY, true);
    });

    const endDrag = (e) => {
      if (!this.swipe.active || e.pointerId !== this.swipe.pointerId) return;
      const dy = e.clientY - this.swipe.startY;
      const axis = this.swipe.lockedAxis;
      this.swipe.active = false;
      this.swipe.lockedAxis = null;
      vp.classList.remove('is-dragging');
      this.slots[1].haloEl.classList.remove('is-visible');

      if (axis === 'swipe') {
        const off = this.swipe.offset;
        const vel = this.swipe.velocity;
        if (off < -0.22 || vel < -0.45) {
          this.step(1);
        } else if (off > 0.22 || vel > 0.45) {
          this.step(-1);
        } else {
          this.swipe.targetOffset = 0;
        }
      } else if (axis === 'vertical' && dy < -65) {
        this.openBio();
        return;
      }

      if (!this.isPointerOnCard) {
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
      }
      this._wake();
    };

    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);

    vp.addEventListener('pointerleave', () => {
      this.isPointerOnCard = false;
      if (!this.swipe.active) {
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
        this.slots[1].haloEl.classList.remove('is-visible');
        this._wake();
      }
    });

    // Optional mobile gyroscope tilt (only updates when non-null readings arrive)
    window.addEventListener(
      'deviceorientation',
      (e) => {
        if (this._bioOpen || this.swipe.active || this.isPointerOnCard) return;
        if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
          this.targetTilt.x = Math.max(-1, Math.min(1, e.gamma / 28));
          this.targetTilt.y = Math.max(-1, Math.min(1, (e.beta - 42) / 28));
          this._wake();
        }
      },
      { passive: true }
    );

    // Resize canvases cleanly on viewport change
    window.addEventListener('resize', () => {
      this.slots.forEach((s) => {
        const rect = s.cardEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          s.foil.resize(rect.width, rect.height);
        }
      });
      this.slots[1].handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: true });
      this._renderScene();
    });
  }

  _wake() {
    if (this._rafId === null) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  _tick() {
    this._rafId = null;

    // Return smoothly to motionless zero when not hovering/dragging
    if (!this.isPointerOnCard && !this.swipe.active) {
      this.tilt.x += (this.targetTilt.x - this.tilt.x) * 0.12;
      this.tilt.y += (this.targetTilt.y - this.tilt.y) * 0.12;
    } else {
      this.tilt.x += (this.targetTilt.x - this.tilt.x) * 0.14;
      this.tilt.y += (this.targetTilt.y - this.tilt.y) * 0.14;
    }

    if (!this.swipe.active) {
      this.swipe.offset += (this.swipe.targetOffset - this.swipe.offset) * 0.14;
    }

    const tiltDiff = Math.hypot(this.targetTilt.x - this.tilt.x, this.targetTilt.y - this.tilt.y);
    const offDiff = Math.abs(this.swipe.targetOffset - this.swipe.offset);

    if (!this.swipe.active && offDiff < 0.001) {
      this.swipe.offset = this.swipe.targetOffset;
    }
    if (tiltDiff < 0.0008 && Math.abs(this.targetTilt.x) < 0.0008 && Math.abs(this.targetTilt.y) < 0.0008) {
      this.tilt.x = 0;
      this.tilt.y = 0;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
    } else if (tiltDiff < 0.0008) {
      this.tilt.x = this.targetTilt.x;
      this.tilt.y = this.targetTilt.y;
    }

    this._renderScene();

    const needsMore =
      this.swipe.active ||
      Math.hypot(this.targetTilt.x - this.tilt.x, this.targetTilt.y - this.tilt.y) >= 0.0008 ||
      Math.abs(this.swipe.targetOffset - this.swipe.offset) >= 0.001;

    if (needsMore) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  _renderScene() {
    const offset = this.swipe.offset;
    const cardW = this.slots[1].cardEl.offsetWidth || 340;

    // Warm tungsten backdrop responds strictly to interactive tilt (dead center at rest)
    const tiltMag = Math.min(1, Math.hypot(this.tilt.x, this.tilt.y));
    this.ambientGlow.style.setProperty('--glow-x', `${(50 + this.tilt.x * 16).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-y', `${(44 + this.tilt.y * 12).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-opacity', (0.5 + tiltMag * 0.4).toFixed(3));

    // Optical motion dispersion strictly during active swipe (none when resting!)
    const absOff = Math.abs(offset);
    const chromaActive = absOff > 0.035;
    if (chromaActive) {
      const shift = Math.min(5.5, absOff * 6.5);
      const blurX = Math.min(2.6, absOff * 3.0);
      this.chromaL_Warm.setAttribute('dx', (-shift).toFixed(2));
      this.chromaL_Cool.setAttribute('dx', shift.toFixed(2));
      this.chromaL_Blur.setAttribute('stdDeviation', `${blurX.toFixed(2)} 0.2`);
      this.chromaR_Warm.setAttribute('dx', shift.toFixed(2));
      this.chromaR_Cool.setAttribute('dx', (-shift).toFixed(2));
      this.chromaR_Blur.setAttribute('stdDeviation', `${blurX.toFixed(2)} 0.2`);
    }

    // Circular / orbital arc fanning around a pivot below the viewport
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      const pos = s.rel + offset;
      const dist = Math.abs(pos);

      const visible = dist < 1.38;
      s.slotEl.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) continue;

      const arcAngle = pos * 0.62;
      const txPx = Math.sin(arcAngle) * cardW * 1.85;
      const tyPx = (1 - Math.cos(arcAngle)) * 260;
      const rollDeg = pos * 15;
      const yawDeg = -pos * 24;
      const tzPx = -dist * 110;
      const scale = Math.max(0.84, 1 - dist * 0.1);
      const opacity = Math.max(0, 1 - Math.pow(dist, 1.5) * 0.82);

      s.slotEl.style.transform = `translate3d(${txPx.toFixed(2)}px, ${tyPx.toFixed(2)}px, ${tzPx.toFixed(1)}px) rotateZ(${rollDeg.toFixed(2)}deg) rotateY(${yawDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      s.slotEl.style.opacity = opacity.toFixed(3);

      if (chromaActive && dist > 0.08) {
        s.slotEl.style.filter = pos < 0 ? 'url(#swipe-chroma-left)' : 'url(#swipe-chroma-right)';
      } else {
        s.slotEl.style.filter = 'none';
      }

      const localTx = s.rel === 0 ? this.tilt.x : -pos * 0.35;
      const localTy = s.rel === 0 ? this.tilt.y : 0;
      const localMag = Math.min(1, Math.hypot(localTx, localTy));
      const rotY = localTx * 14;
      const rotX = -localTy * 11;

      s.cardEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      s.cardEl.style.setProperty('--tx', localTx.toFixed(3));
      s.cardEl.style.setProperty('--ty', localTy.toFixed(3));
      s.cardEl.style.setProperty('--tilt-mag', localMag.toFixed(3));
      s.cardEl.style.setProperty('--spec-x', `${(50 + localTx * 44).toFixed(1)}%`);
      s.cardEl.style.setProperty('--spec-y', `${(34 + localTy * 40).toFixed(1)}%`);

      const rect = s.cardEl.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        s.foil.resize(rect.width, rect.height);
        s.foil.render(localTx, localTy);
      }
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__chessCards = new ChessCardsApp();
});
