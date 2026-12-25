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
    this._rafId = null;

    // Cached card dimensions (never call getBoundingClientRect inside render loop!)
    this.cardW = 340;
    this.cardH = 490;

    // Dead-flat & motionless at rest
    this.tilt = { x: 0, y: 0 };
    this.targetTilt = { x: 0, y: 0 };
    this.isPointerOnCard = false;

    // 3D convex cylinder carousel state (matches ref.mp4)
    this.swipe = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
      offset: 0,         // live normalized cylinder position (-1..+1)
      velOffset: 0,      // spring velocity for crisp settle
      targetOffset: 0,
      lockedAxis: null,  // 'swipe' | 'tilt' | null
    };

    // Card Stage DOM
    this.cardStage = document.getElementById('card-stage');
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

    // Biography DOM (clean: no photo, no signature game)
    this.bioView = document.getElementById('bio-view');
    this.bioBackTop = document.getElementById('bio-back-top');
    this.bioBackTopLabel = document.getElementById('bio-back-top-label');
    this.bioBackBottom = document.getElementById('bio-back-bottom');
    this.bioBackBottomLabel = document.getElementById('bio-back-bottom-label');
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
    this.bioPrev = document.getElementById('bio-prev');
    this.bioPrevLabel = document.getElementById('bio-prev-label');
    this.bioPrevName = document.getElementById('bio-prev-name');
    this.bioNext = document.getElementById('bio-next');
    this.bioNextLabel = document.getElementById('bio-next-label');
    this.bioNextName = document.getElementById('bio-next-name');

    // 3 recycled physical card slots: prev (-1), active (0), next (+1)
    this.slots = [-1, 0, 1].map((rel) => {
      const el = this.viewport.querySelector(`.card-slot[data-slot="${rel}"]`);
      return this._createCardSlot(el, rel);
    });

    this._buildRail();
    this._measureAndResize();
    this._bindEvents();
    this._syncLanguageUI();
    this._syncAllSlots({ animateQuote: false });
    this._syncBio();
    this._renderScene();

    // Preload portraits silently
    GRANDMASTERS.forEach((gm) => {
      const img = new Image();
      img.src = gm.portrait;
    });

    // Wait for Caveat font before running initial handwriting reveal
    const startQuote = () => {
      this.slots[1].handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: false });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startQuote);
    } else {
      setTimeout(startQuote, 180);
    }

    this._tick = this._tick.bind(this);
  }

  _detectInitialLang() {
    try {
      const saved = localStorage.getItem('gm-cards-lang');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (_) {}
    return 'en';
  }

  _measureAndResize() {
    const center = this.slots[1];
    const w = center.cardEl.offsetWidth || 340;
    const h = center.cardEl.offsetHeight || Math.round(w * 1.445);
    this.cardW = w;
    this.cardH = h;
    for (let i = 0; i < this.slots.length; i++) {
      this.slots[i].foil.resize(w, h);
    }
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

      if (slot.rel === 0 && animateQuote) {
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
    }, 80);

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
    this._syncAllSlots({ animateQuote: window.scrollY < window.innerHeight * 0.4 });
    this._syncBio();
    this._wake();
  }

  step(delta) {
    if (!delta) return;
    this.audio.unlock();
    this.audio.playCardSwipe(delta > 0 ? 1 : -1);

    this.index = mod(this.index + delta, N);
    this.swipe.offset = delta > 0 ? Math.min(1, this.swipe.offset + 1) : Math.max(-1, this.swipe.offset - 1);
    this.swipe.targetOffset = 0;
    this.swipe.velOffset = 0;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;

    this._syncAllSlots({ animateQuote: window.scrollY < window.innerHeight * 0.4 });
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
    this.swipe.offset = dir * 0.85;
    this.swipe.targetOffset = 0;
    this.swipe.velOffset = 0;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;

    this._syncAllSlots({ animateQuote: window.scrollY < window.innerHeight * 0.4 });
    this._syncBio();
    this._wake();
  }

  scrollToBio() {
    this.audio.unlock();
    this.audio.playPageFlip(1);
    this.bioView.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToCard() {
    this.audio.unlock();
    this.audio.playPageFlip(-1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

    // Card & Bio navigation
    this.navPrev.addEventListener('click', () => this.step(-1));
    this.navNext.addEventListener('click', () => this.step(1));
    this.bioCue.addEventListener('click', () => this.scrollToBio());
    this.bioBackTop.addEventListener('click', () => this.scrollToCard());
    this.bioBackBottom.addEventListener('click', () => this.scrollToCard());
    this.bioPrev.addEventListener('click', () => {
      this.step(-1);
      this.bioView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    this.bioNext.addEventListener('click', () => {
      this.step(1);
      this.bioView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    this.deckRail.addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump]');
      if (pip) this.jumpTo(Number(pip.dataset.jump));
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.step(-1);
      } else if (e.key === 'Escape' && window.scrollY > 40) {
        e.preventDefault();
        this.scrollToCard();
      }
    });

    // Horizontal trackpad/wheel swipe on card stage (never blocks native vertical scroll!)
    let wheelXAccum = 0;
    let wheelCooldown = 0;
    this.cardStage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2) return;
        const now = performance.now();
        if (now < wheelCooldown) return;
        wheelXAccum += e.deltaX;
        if (Math.abs(wheelXAccum) > 55) {
          this.step(wheelXAccum > 0 ? 1 : -1);
          wheelXAccum = 0;
          wheelCooldown = now + 380;
        }
      },
      { passive: true }
    );

    // Interactive tilt STRICTLY when hovering over the center card (never tilts when cursor is outside!)
    const centerCard = this.slots[1].cardEl;
    const centerHalo = this.slots[1].haloEl;
    const vp = this.viewport;

    const updateTiltFromEvent = (clientX, clientY, showHalo) => {
      const rect = centerCard.getBoundingClientRect();
      if (rect.width < 10) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      this.targetTilt.x = nx;
      this.targetTilt.y = ny;

      if (showHalo) {
        centerHalo.style.left = `${((nx + 1) * 50).toFixed(1)}%`;
        centerHalo.style.top = `${((ny + 1) * 50).toFixed(1)}%`;
        centerHalo.classList.add('is-visible');
      }
      this._wake();
    };

    centerCard.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !this.swipe.active) {
        this.isPointerOnCard = true;
        updateTiltFromEvent(e.clientX, e.clientY, false);
      }
    });

    centerCard.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && !this.swipe.active) {
        this.isPointerOnCard = true;
        updateTiltFromEvent(e.clientX, e.clientY, false);
      }
    });

    centerCard.addEventListener('pointerleave', () => {
      this.isPointerOnCard = false;
      if (!this.swipe.active) {
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
        centerHalo.classList.remove('is-visible');
        this._wake();
      }
    });

    // Horizontal 3D cylinder swipe (leaves native vertical scroll 100% free via touch-action: pan-y!)
    vp.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      this.audio.unlock();

      this.swipe.active = true;
      this.swipe.pointerId = e.pointerId;
      this.swipe.startX = e.clientX;
      this.swipe.startY = e.clientY;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = performance.now();
      this.swipe.velocity = 0;
      this.swipe.lockedAxis = null;

      // On mouse press directly on card, show tactile spotlight ring
      if (e.pointerType === 'mouse' && e.target.closest('.metal-card')) {
        updateTiltFromEvent(e.clientX, e.clientY, true);
      }
    });

    vp.addEventListener('pointermove', (e) => {
      if (!this.swipe.active || e.pointerId !== this.swipe.pointerId) return;

      const dx = e.clientX - this.swipe.startX;
      const dy = e.clientY - this.swipe.startY;
      const now = performance.now();
      const dt = Math.max(8, now - this.swipe.lastTime);
      this.swipe.velocity = (e.clientX - this.swipe.lastX) / dt;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = now;

      if (!this.swipe.lockedAxis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
        if (Math.abs(dx) > Math.abs(dy) * 1.1) {
          this.swipe.lockedAxis = 'swipe';
          vp.classList.add('is-dragging');
          try { vp.setPointerCapture(e.pointerId); } catch (_) {}
        } else {
          // Vertical gesture: release immediately so browser handles silky native vertical scroll!
          this.swipe.active = false;
          this.swipe.lockedAxis = null;
          this.targetTilt.x = 0;
          this.targetTilt.y = 0;
          centerHalo.classList.remove('is-visible');
          this._wake();
          return;
        }
      }

      if (this.swipe.lockedAxis === 'swipe') {
        this.swipe.offset = Math.max(-1.15, Math.min(1.15, dx / (this.cardW * 0.88)));
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
        centerHalo.classList.remove('is-visible');
        this._wake();
      } else if (e.pointerType === 'mouse' && this.isPointerOnCard) {
        updateTiltFromEvent(e.clientX, e.clientY, true);
      }
    });

    const endDrag = (e) => {
      if (!this.swipe.active || e.pointerId !== this.swipe.pointerId) return;
      const axis = this.swipe.lockedAxis;
      this.swipe.active = false;
      this.swipe.lockedAxis = null;
      vp.classList.remove('is-dragging');
      centerHalo.classList.remove('is-visible');

      if (axis === 'swipe') {
        const off = this.swipe.offset;
        const vel = this.swipe.velocity;
        if (off < -0.20 || vel < -0.40) {
          this.step(1);
        } else if (off > 0.20 || vel > 0.40) {
          this.step(-1);
        } else {
          this.swipe.targetOffset = 0;
          this._wake();
        }
      } else if (!this.isPointerOnCard) {
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
        this._wake();
      }
    };

    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', () => {
      this._measureAndResize();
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

    // Smooth critically damped tilt settle
    const tiltEase = this.isPointerOnCard ? 0.16 : 0.14;
    this.tilt.x += (this.targetTilt.x - this.tilt.x) * tiltEase;
    this.tilt.y += (this.targetTilt.y - this.tilt.y) * tiltEase;

    // Crisp damped spring for 3D cylinder carousel rotation (fast, silky, zero sluggishness)
    if (!this.swipe.active) {
      const force = (this.swipe.targetOffset - this.swipe.offset) * 0.20;
      this.swipe.velOffset = (this.swipe.velOffset + force) * 0.68;
      this.swipe.offset += this.swipe.velOffset;
    }

    const tiltDiff = Math.hypot(this.targetTilt.x - this.tilt.x, this.targetTilt.y - this.tilt.y);
    const offDiff = Math.abs(this.swipe.targetOffset - this.swipe.offset) + Math.abs(this.swipe.velOffset);

    if (!this.swipe.active && offDiff < 0.0012) {
      this.swipe.offset = this.swipe.targetOffset;
      this.swipe.velOffset = 0;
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
      Math.abs(this.swipe.targetOffset - this.swipe.offset) + Math.abs(this.swipe.velOffset) >= 0.0012;

    if (needsMore) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  _renderScene() {
    const offset = this.swipe.offset;
    // Convex 3D cylindrical wheel radius behind the deck (exact ref.mp4 circular 3D drum!)
    const radius = this.cardW * 1.18;

    const tiltMag = Math.min(1, Math.hypot(this.tilt.x, this.tilt.y));
    this.ambientGlow.style.setProperty('--glow-x', `${(50 + this.tilt.x * 16).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-y', `${(44 + this.tilt.y * 12).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-opacity', (0.48 + tiltMag * 0.42).toFixed(3));

    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      const pos = s.rel + offset;
      const dist = Math.abs(pos);

      const visible = dist < 1.25;
      s.slotEl.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) continue;

      // Exact convex 3D cylinder wrap:
      // pos < 0 -> rotateY(-56deg) (left edge recedes into depth, right edge stays near viewer)
      // pos > 0 -> rotateY(+56deg) (right edge recedes into depth, left edge enters toward viewer)
      const angleDeg = pos * 56;
      const opacity = Math.max(0, 1 - Math.pow(dist, 1.65) * 0.86);

      s.slotEl.style.transform = `translate3d(0, 0, ${(-radius).toFixed(1)}px) rotateY(${angleDeg.toFixed(2)}deg) translate3d(0, 0, ${radius.toFixed(1)}px)`;
      s.slotEl.style.opacity = opacity.toFixed(3);

      // Center card tilts strictly from interactive hover; side cards remain flat on the cylinder face
      const localTx = s.rel === 0 ? this.tilt.x : 0;
      const localTy = s.rel === 0 ? this.tilt.y : 0;
      const localMag = Math.min(1, Math.hypot(localTx, localTy));
      const rotY = localTx * 13;
      const rotX = -localTy * 10;

      s.cardEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      s.cardEl.style.setProperty('--tx', localTx.toFixed(3));
      s.cardEl.style.setProperty('--ty', localTy.toFixed(3));
      s.cardEl.style.setProperty('--tilt-mag', localMag.toFixed(3));
      s.cardEl.style.setProperty('--spec-x', `${(50 + localTx * 44).toFixed(1)}%`);
      s.cardEl.style.setProperty('--spec-y', `${(34 + localTy * 40).toFixed(1)}%`);

      // Dirty-checked fast WebGL draw (side cards don't redraw during hover tilt!)
      s.foil.render(localTx, localTy);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__chessCards = new ChessCardsApp();
});
