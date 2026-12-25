export const UI_COPY = {
  en: {
    brand: 'GRANDMASTER EDITION',
    hint: 'Tilt to catch light · Swipe or use ← →',
    eloUnit: 'peak elo',
    histEloUnit: 'hist. elo',
    cardCounter: (i, n) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`,
    prevAria: 'Previous grandmaster',
    nextAria: 'Next grandmaster',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
  },
  ru: {
    brand: 'КОЛЛЕКЦИЯ ГРОССМЕЙСТЕРОВ',
    hint: 'Наклоняйте карту · Свайп или ← →',
    eloUnit: 'пик эло',
    histEloUnit: 'ист. эло',
    cardCounter: (i, n) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`,
    prevAria: 'Предыдущий гроссмейстер',
    nextAria: 'Следующий гроссмейстер',
    soundOn: 'Звук вкл',
    soundOff: 'Звук выкл',
  },
};

/**
 * Precision laser-milled metallic foil emblems (viewBox 0 0 48 48).
 * Designed with clean negative space and bold silhouettes so they catch
 * the dynamic holographic sheen just like stamped metallic marks.
 */
export const FOIL_GLYPHS = {
  king: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M22.2 4h3.6v4.2H30v3.4h-4.2v3.6c5.8.7 10.2 4.6 10.2 9.7 0 4.3-2.9 7.8-6.4 10.1H18.4C14.9 32.7 12 29.2 12 24.9c0-5.1 4.4-9 10.2-9.7v-3.6H18V8.2h4.2V4zm-6.8 33.4h17.2l2.1 4.6H13.3l2.1-4.6z"/>
  </svg>`,
  queen: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <circle cx="8" cy="14" r="3"/><circle cx="16" cy="10" r="3"/><circle cx="24" cy="8" r="3.2"/><circle cx="32" cy="10" r="3"/><circle cx="40" cy="14" r="3"/>
    <path d="M9.5 18.2l6.2 14.8h16.6l6.2-14.8-7.4 6.6-7.1-11.2-7.1 11.2-7.4-6.6zM14.5 36h19l2 5.5h-23l2-5.5z"/>
  </svg>`,
  rook: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M12 8h5.5v5.5h4V8h5v5.5h4V8H36v10.2l-3.8 3.2v12.8l3.8 3.8v4H12v-4l3.8-3.8V21.4L12 18.2V8z"/>
  </svg>`,
  knight: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M33.5 36.2c.5-8.4-1.5-15.6-6.2-21.3-1.4-1.7-3.4-3-5.6-3.7l1.8-4.4-5.2 2.4c-3.7 1.8-6.8 5.2-8.4 9.5l-2.3 5.7 4.4 2.4 4.8-2.9c1-.6 2.1-.3 2.5.4.5 1-.2 2.3-1.5 3.3-3.6 2.6-5.5 5.4-6.1 8.6h21.8zM12 38.6h24v3.8H12v-3.8z"/>
  </svg>`,
  bishop_pair: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M24 5a3.2 3.2 0 1 1 0 6.4A3.2 3.2 0 0 1 24 5zm0 8.2c5.4 3.4 9.2 9.4 9.2 14.9 0 3.7-2 6.8-4.7 8.4H19.5c-2.7-1.6-4.7-4.7-4.7-8.4 0-5.5 3.8-11.5 9.2-14.9zm-2.4 9.8l5.8-5.8 1.9 1.9-5.8 5.8-1.9-1.9zM14 39h20l1.8 3.5H12.2L14 39z"/>
  </svg>`,
  crown: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M6 15l8.5 8.5L24 11l9.5 12.5L42 15l-4.2 20H10.2L6 15zm4.5 23h27v3.6h-27V38z"/>
  </svg>`,
  endgame_grid: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <rect x="8" y="8" width="14" height="14" rx="1.5"/>
    <rect x="26" y="8" width="14" height="14" rx="1.5" opacity="0.28"/>
    <rect x="8" y="26" width="14" height="14" rx="1.5" opacity="0.28"/>
    <rect x="26" y="26" width="14" height="14" rx="1.5"/>
  </svg>`,
  clock: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true">
    <circle cx="24" cy="26" r="14"/>
    <path d="M24 18v8l5.5 3.2M19 6h10M24 6v5"/>
  </svg>`,
  bolt: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M27.5 4L10 26.5h12.2L19.5 44 38 20.8H25.6L27.5 4z"/>
  </svg>`,
  flame: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M26.2 5c.6 6.4-4.8 9.6-4.8 14.8 0 2.5 1.8 4.4 4.1 4.4 3.1 0 5.1-3.3 4.8-7.4 5 3.6 8.2 9.4 8.2 15.2 0 7.7-6.3 13-14.5 13S9.5 39.7 9.5 32c0-7.6 5.6-13.2 10.6-18.3 2.7-2.8 5.2-5.4 6.1-8.7z"/>
  </svg>`,
  spark: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M24 4l4.4 15.6L44 24l-15.6 4.4L24 44l-4.4-15.6L4 24l15.6-4.4L24 4z"/>
  </svg>`,
  boa: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true">
    <path d="M36 14c-3-4-8-6-13-5-7 1.2-11.5 7.5-10.2 14.4 1.1 5.8 6.4 9.6 12.1 8.5 4.4-.8 7.3-4.9 6.5-9.2-.7-3.4-3.9-5.6-7.3-4.9-2.4.5-4 2.8-3.5 5.2"/>
  </svg>`,
  pawn_chain: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <circle cx="13" cy="31" r="4"/><path d="M8.5 40c0-3 2-5 4.5-5s4.5 2 4.5 5h-9z"/>
    <circle cx="24" cy="22" r="4"/><path d="M19.5 31c0-3 2-5 4.5-5s4.5 2 4.5 5h-9z"/>
    <circle cx="35" cy="13" r="4"/><path d="M30.5 22c0-3 2-5 4.5-5s4.5 2 4.5 5h-9z"/>
  </svg>`,
  balance: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M24 8v30M14 38h20M10 16h28M10 16l-4 11h8l-4-11zm28 0l-4 11h8l-4-11z"/>
  </svg>`,
  gun: `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <rect x="17" y="7" width="14" height="8" rx="1.5"/>
    <rect x="15" y="19" width="18" height="8" rx="1.5"/>
    <rect x="13" y="31" width="22" height="9" rx="1.5"/>
  </svg>`,
  e4: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="25" letter-spacing="-1">1.e4</text>
  </svg>`,
  d4: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="25" letter-spacing="-1">1.d4</text>
  </svg>`,
  sicilian: `<svg viewBox="0 0 54 40" fill="currentColor" aria-hidden="true">
    <text x="27" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="27" letter-spacing="-0.5">c5</text>
  </svg>`,
  nf3: `<svg viewBox="0 0 58 40" fill="currentColor" aria-hidden="true">
    <text x="29" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="24" letter-spacing="-0.5">Nf3</text>
  </svg>`,
  nf6: `<svg viewBox="0 0 58 40" fill="currentColor" aria-hidden="true">
    <text x="29" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="24" letter-spacing="-0.5">Nf6</text>
  </svg>`,
  brilliant: `<svg viewBox="0 0 52 44" fill="currentColor" aria-hidden="true">
    <text x="26" y="34" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="800" font-size="34" letter-spacing="-2">!!</text>
  </svg>`,
  checkmate: `<svg viewBox="0 0 48 44" fill="currentColor" aria-hidden="true">
    <text x="24" y="34" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="34">#</text>
  </svg>`,
  one_zero: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="28" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="700" font-size="22" letter-spacing="-1">1–0</text>
  </svg>`,
  six_zero: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="28" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="700" font-size="22" letter-spacing="-1">6–0</text>
  </svg>`,
  sacrifice: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="29" text-anchor="middle" font-family="'Space Grotesk','Inter',sans-serif" font-weight="700" font-size="24" letter-spacing="-0.5">Q×</text>
  </svg>`,
};

export const GRANDMASTERS = [
  {
    id: 'carlsen',
    portrait: 'assets/portraits/carlsen.webp',
    elo: '2882',
    eloType: 'eloUnit',
    seed: 1.13,
    foilHue: 158, // signature anodized emerald-mint
    glyphsLeft: ['endgame_grid', 'one_zero'],
    glyphsRight: ['king', 'crown', 'clock'],
    en: {
      name: 'Magnus Carlsen',
      city: 'TØNSBERG, NORWAY',
      quote: 'Grind the edge. Never blink.',
      edgeTag: 'WORLD CHAMP · 2013–2023',
      meta: '16th World Champion · All-time Elo record',
    },
    ru: {
      name: 'Магнус Карлсен',
      city: 'ТЁНСБЕРГ, НОРВЕГИЯ',
      quote: 'Выжми перевес. Не моргай.',
      edgeTag: 'ЧЕМПИОН МИРА · 2013–2023',
      meta: '16-й чемпион мира · Абсолютный рекорд Эло',
    },
  },
  {
    id: 'kasparov',
    portrait: 'assets/portraits/kasparov.webp',
    elo: '2851',
    eloType: 'eloUnit',
    seed: 2.41,
    foilHue: 162,
    glyphsLeft: ['sicilian', 'flame'],
    glyphsRight: ['queen', 'brilliant', 'rook'],
    en: {
      name: 'Garry Kasparov',
      city: 'BAKU, AZERBAIJAN',
      quote: 'Attack first. Let them calculate.',
      edgeTag: 'WORLD CHAMP · 1985–2000',
      meta: '13th World Champion · 255 months at #1',
    },
    ru: {
      name: 'Гарри Каспаров',
      city: 'БАКУ, АЗЕРБАЙДЖАН',
      quote: 'Атакуй первым. Пусть считают они.',
      edgeTag: 'ЧЕМПИОН МИРА · 1985–2000',
      meta: '13-й чемпион мира · 255 месяцев на №1',
    },
  },
  {
    id: 'fischer',
    portrait: 'assets/portraits/fischer.webp',
    elo: '2785',
    eloType: 'eloUnit',
    seed: 3.77,
    foilHue: 154,
    glyphsLeft: ['e4', 'six_zero'],
    glyphsRight: ['bishop_pair', 'knight', 'checkmate'],
    en: {
      name: 'Bobby Fischer',
      city: 'BROOKLYN, NEW YORK',
      quote: 'Find the truth. Play the board.',
      edgeTag: 'WORLD CHAMP · 1972–1975',
      meta: '11th World Champion · 20 wins in a row',
    },
    ru: {
      name: 'Бобби Фишер',
      city: 'БРУКЛИН, НЬЮ-ЙОРК',
      quote: 'Ищи истину. Играй с доской.',
      edgeTag: 'ЧЕМПИОН МИРА · 1972–1975',
      meta: '11-й чемпион мира · 20 побед подряд',
    },
  },
  {
    id: 'tal',
    portrait: 'assets/portraits/tal.webp',
    elo: '2705',
    eloType: 'eloUnit',
    seed: 4.92,
    foilHue: 166,
    glyphsLeft: ['brilliant', 'sacrifice'],
    glyphsRight: ['knight', 'spark', 'checkmate'],
    en: {
      name: 'Mikhail Tal',
      city: 'RIGA, LATVIA',
      quote: 'Lead them into a deep dark forest.',
      edgeTag: '8TH WORLD CHAMP · 1960',
      meta: 'The Magician from Riga · Master of sacrifice',
    },
    ru: {
      name: 'Михаил Таль',
      city: 'РИГА, ЛАТВИЯ',
      quote: 'Уведи соперника в тёмный лес.',
      edgeTag: '8-Й ЧЕМПИОН МИРА · 1960',
      meta: 'Рижский волшебник · Гений жертвы',
    },
  },
  {
    id: 'karpov',
    portrait: 'assets/portraits/karpov.webp',
    elo: '2780',
    eloType: 'eloUnit',
    seed: 5.38,
    foilHue: 156,
    glyphsLeft: ['d4', 'boa'],
    glyphsRight: ['rook', 'pawn_chain', 'endgame_grid'],
    en: {
      name: 'Anatoly Karpov',
      city: 'ZLATOUST, RUSSIA',
      quote: 'Squeeze the board. Leave no air.',
      edgeTag: 'WORLD CHAMP · 1975–1985',
      meta: '12th World Champion · 160+ tournament titles',
    },
    ru: {
      name: 'Анатолий Карпов',
      city: 'ЗЛАТОУСТ, РОССИЯ',
      quote: 'Сожми позицию. Не оставь воздуха.',
      edgeTag: 'ЧЕМПИОН МИРА · 1975–1985',
      meta: '12-й чемпион мира · Более 160 побед в турнирах',
    },
  },
  {
    id: 'capablanca',
    portrait: 'assets/portraits/capablanca.webp',
    elo: '2725',
    eloType: 'histEloUnit',
    seed: 6.19,
    foilHue: 150,
    glyphsLeft: ['balance', 'endgame_grid'],
    glyphsRight: ['king', 'rook', 'crown'],
    en: {
      name: 'José Raúl Capablanca',
      city: 'HAVANA, CUBA',
      quote: 'See one move ahead. The right one.',
      edgeTag: '3RD WORLD CHAMP · 1921–1927',
      meta: 'The Chess Machine · 8 years undefeated',
    },
    ru: {
      name: 'Хосе Рауль Капабланка',
      city: 'ГАВАНА, КУБА',
      quote: 'Смотри на ход вперёд. Но на верный.',
      edgeTag: '3-Й ЧЕМПИОН МИРА · 1921–1927',
      meta: 'Шахматный автомат · 8 лет без поражений',
    },
  },
  {
    id: 'alekhine',
    portrait: 'assets/portraits/alekhine.webp',
    elo: '2690',
    eloType: 'histEloUnit',
    seed: 7.55,
    foilHue: 164,
    glyphsLeft: ['nf6', 'gun'],
    glyphsRight: ['queen', 'bishop_pair', 'checkmate'],
    en: {
      name: 'Alexander Alekhine',
      city: 'MOSCOW, RUSSIA',
      quote: 'Calculate deeper. Strike the king.',
      edgeTag: '4TH WORLD CHAMP · 1927–1946',
      meta: '4th World Champion · Died undefeated champion',
    },
    ru: {
      name: 'Александр Алехин',
      city: 'МОСКВА, РОССИЯ',
      quote: 'Считай глубже. Бей по королю.',
      edgeTag: '4-Й ЧЕМПИОН МИРА · 1927–1946',
      meta: '4-й чемпион мира · Ушёл непобеждённым',
    },
  },
  {
    id: 'anand',
    portrait: 'assets/portraits/anand.webp',
    elo: '2817',
    eloType: 'eloUnit',
    seed: 8.27,
    foilHue: 155,
    glyphsLeft: ['e4', 'bolt'],
    glyphsRight: ['knight', 'clock', 'crown'],
    en: {
      name: 'Viswanathan Anand',
      city: 'CHENNAI, INDIA',
      quote: 'Think fast. Strike like lightning.',
      edgeTag: 'WORLD CHAMP · 2007–2013',
      meta: '15th World Champion · Five-time world title',
    },
    ru: {
      name: 'Вишванатан Ананд',
      city: 'ЧЕННАИ, ИНДИЯ',
      quote: 'Думай быстро. Бей как молния.',
      edgeTag: 'ЧЕМПИОН МИРА · 2007–2013',
      meta: '15-й чемпион мира · Пятикратный чемпион мира',
    },
  },
  {
    id: 'nakamura',
    portrait: 'assets/portraits/nakamura.webp',
    elo: '2816',
    eloType: 'eloUnit',
    seed: 9.04,
    foilHue: 168,
    glyphsLeft: ['nf3', 'bolt'],
    glyphsRight: ['clock', 'knight', 'one_zero'],
    en: {
      name: 'Hikaru Nakamura',
      city: 'SUNRISE, FLORIDA',
      quote: 'Play the clock. Keep them guessing.',
      edgeTag: '5× US CHAMP · BLITZ KING',
      meta: '5× US Champion · Fischer Random World Champ',
    },
    ru: {
      name: 'Хикару Накамура',
      city: 'САНРАЙЗ, ФЛОРИДА',
      quote: 'Играй на время. Держи в напряжении.',
      edgeTag: '5× ЧЕМП. США · КОРОЛЬ БЛИЦА',
      meta: '5× чемпион США · Чемпион по шахматам Фишера',
    },
  },
  {
    id: 'polgar',
    portrait: 'assets/portraits/polgar.webp',
    elo: '2735',
    eloType: 'eloUnit',
    seed: 10.61,
    foilHue: 160,
    glyphsLeft: ['sicilian', 'flame'],
    glyphsRight: ['queen', 'brilliant', 'crown'],
    en: {
      name: 'Judit Polgár',
      city: 'BUDAPEST, HUNGARY',
      quote: 'Fear no crown. Play for the win.',
      edgeTag: 'PEAK WORLD #8 · 11 WC WINS',
      meta: 'Peak World #8 · Defeated 11 World Champions',
    },
    ru: {
      name: 'Юдит Полгар',
      city: 'БУДАПЕШТ, ВЕНГРИЯ',
      quote: 'Не бойся корон. Играй на победу.',
      edgeTag: 'ТОП-8 МИРА · 11 ПОБЕД НАД ЧМ',
      meta: 'Топ-8 мира · Обыграла 11 чемпионов мира',
    },
  },
];
