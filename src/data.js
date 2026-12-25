export const UI_COPY = {
  en: {
    brand: 'EBONY & BRASS',
    hint: 'Tilt to catch brass light — swipe or use ← →',
    eloUnit: 'peak elo',
    histEloUnit: 'hist. elo',
    scrollBio: 'Biography',
    backToCard: 'Back to card',
    playingStyle: 'Playing style',
    milestonesHeading: 'Career milestones',
    signatureGameHeading: 'Signature game',
    openingLabel: 'Opening',
    cardCounter: (i, n) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`,
    prevAria: 'Previous grandmaster',
    nextAria: 'Next grandmaster',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    prevBio: 'Previous dossier',
    nextBio: 'Next dossier',
  },
  ru: {
    brand: 'ЭБЕН И ЛАТУНЬ',
    hint: 'Наклоняйте карту — свайп или ← →',
    eloUnit: 'пик эло',
    histEloUnit: 'ист. эло',
    scrollBio: 'Биография',
    backToCard: 'К карточке',
    playingStyle: 'Стиль игры',
    milestonesHeading: 'Ключевые вехи',
    signatureGameHeading: 'Знаковая партия',
    openingLabel: 'Дебют',
    cardCounter: (i, n) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`,
    prevAria: 'Предыдущий гроссмейстер',
    nextAria: 'Следующий гроссмейстер',
    soundOn: 'Звук вкл',
    soundOff: 'Звук выкл',
    prevBio: 'Предыдущее досье',
    nextBio: 'Следующее досье',
  },
};

/**
 * Precision engraved brass foil emblems (viewBox 0 0 48 48).
 * Editorial serif ('Cormorant Garamond') for algebraic marks and
 * tabular monospace ('JetBrains Mono') for match scorelines.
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
    <text x="30" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="31" letter-spacing="-0.5">1.e4</text>
  </svg>`,
  d4: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="31" letter-spacing="-0.5">1.d4</text>
  </svg>`,
  sicilian: `<svg viewBox="0 0 54 40" fill="currentColor" aria-hidden="true">
    <text x="27" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-style="italic" font-size="34" letter-spacing="-0.5">c5</text>
  </svg>`,
  nf3: `<svg viewBox="0 0 58 40" fill="currentColor" aria-hidden="true">
    <text x="29" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="30" letter-spacing="-0.5">Nf3</text>
  </svg>`,
  nf6: `<svg viewBox="0 0 58 40" fill="currentColor" aria-hidden="true">
    <text x="29" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="30" letter-spacing="-0.5">Nf6</text>
  </svg>`,
  brilliant: `<svg viewBox="0 0 52 44" fill="currentColor" aria-hidden="true">
    <text x="26" y="36" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="38" letter-spacing="-1">!!</text>
  </svg>`,
  checkmate: `<svg viewBox="0 0 48 44" fill="currentColor" aria-hidden="true">
    <text x="24" y="35" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="36">#</text>
  </svg>`,
  one_zero: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="28" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="700" font-size="22" letter-spacing="-1">1–0</text>
  </svg>`,
  six_zero: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="28" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="700" font-size="22" letter-spacing="-1">6–0</text>
  </svg>`,
  sacrifice: `<svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
    <text x="30" y="30" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700" font-size="30" letter-spacing="-0.5">Q×</text>
  </svg>`,
};

export const GRANDMASTERS = [
  {
    id: 'carlsen',
    portrait: 'assets/portraits/carlsen.webp',
    elo: '2882',
    eloType: 'eloUnit',
    seed: 1.13,
    brassTone: 0.0,
    glyphsLeft: ['endgame_grid', 'one_zero'],
    glyphsRight: ['king', 'crown', 'clock'],
    en: {
      name: 'Magnus Carlsen',
      city: 'TØNSBERG, NORWAY',
      quote: 'Grind the edge. Never blink.',
      edgeTag: 'CHAMPION 2013–2023',
      meta: '16th World Champion — All-time Elo record',
      bio: {
        years: '1990 — present',
        title: '16th World Chess Champion',
        archetype: 'Universal Endgame Architect',
        lead: 'Carlsen transformed modern chess by stripping away dogma and turning imperceptible imbalances into decisive victories across seven-hour games.',
        paragraphs: [
          'Trained briefly by Garry Kasparov in 2009 after becoming a grandmaster at thirteen, Magnus Carlsen rose to World #1 in 2010 and held the top spot uninterrupted from July 2011 onward. He won the classical crown in Chennai in 2013 against Viswanathan Anand and defended it four times before stepping aside voluntarily in 2023.',
          'Rather than memorizing forced opening refutations, he steers opponents into fresh, playable middlegames where precision, stamina, and intuition dominate. In equal rook and minor-piece endings, his relentless pressure has won dozens of positions engines initially dismiss as dead draws.',
        ],
        milestones: [
          { year: '2004', text: 'Earned the Grandmaster title at age 13 years and 148 days.' },
          { year: '2013', text: 'Defeated Viswanathan Anand in Chennai (6.5–3.5) to become the 16th World Champion.' },
          { year: '2014', text: 'Set the all-time FIDE rating record of 2882 in May and held all three world titles (classical, rapid, blitz).' },
          { year: '2023', text: 'Declined to defend the classical crown after ten years on the throne; remained undisputed World #1.' },
        ],
        signatureGame: {
          title: 'Carlsen vs. Karjakin (Tiebreak Game 4)',
          event: 'World Championship, New York 2016',
          opening: 'Sicilian Defense, Prins Variation',
          moves: '47. Qxf4 Ra2+ 48. Kh1 Qf2 49. Rc8+ Kh7 50. Qh6+!',
          note: 'On his 26th birthday, Carlsen crowned a tense rapid tiebreak with a forced queen sacrifice: 50... Kxh6 51. Rh8# or 50... gxh6 51. Rxf7#.',
        },
      },
    },
    ru: {
      name: 'Магнус Карлсен',
      city: 'ТЁНСБЕРГ, НОРВЕГИЯ',
      quote: 'Выжми перевес. Не моргай.',
      edgeTag: 'ЧЕМПИОН 2013–2023',
      meta: '16-й чемпион мира — рекорд Эло',
      bio: {
        years: '1990 — н.в.',
        title: '16-й чемпион мира по шахматам',
        archetype: 'Архитектор эндшпиля',
        lead: 'Карлсен изменил современные шахматы, отказавшись от догм и научившись превращать неуловимые оттенки позиции в победы в семичасовых партиях.',
        paragraphs: [
          'Став гроссмейстером в тринадцать лет и недолго позанимавшись с Гарри Каспаровым в 2009 году, Магнус возглавил рейтинг-лист в 2010-м и удерживает первую строчку с июля 2011 года без перерывов. В 2013 году в Ченнаи он отобрал корону у Вишванатана Ананда и четырежды её отстоял, прежде чем добровольно отказаться от защиты в 2023-м.',
          'Вместо заучивания форсированных дебютных опровержений он уводит соперников в живой миттельшпиль, где решают точность, выносливость и чувство гармонии. В равных ладейных и легкофигурных окончаниях его давление приносило победы там, где движки изначально показывали ничью.',
        ],
        milestones: [
          { year: '2004', text: 'Получил звание гроссмейстера в возрасте 13 лет и 148 дней.' },
          { year: '2013', text: 'Обыграл Вишванатана Ананда в Ченнаи (6,5–3,5) и стал 16-м чемпионом мира.' },
          { year: '2014', text: 'Установил абсолютный рекорд Эло — 2882 (май) и владел всеми тремя титулами (классика, рапид, блиц).' },
          { year: '2023', text: 'После десяти лет на троне отказался защищать классический титул, оставшись бесспорным №1 в мире.' },
        ],
        signatureGame: {
          title: 'Карлсен — Карякин (4-я партия тай-брейка)',
          event: 'Матч на первенство мира, Нью-Йорк 2016',
          opening: 'Сицилианская защита, вариант Принса',
          moves: '47. Qxf4 Ra2+ 48. Kh1 Qf2 49. Rc8+ Kh7 50. Qh6+!',
          note: 'В свой 26-й день рождения Карлсен завершил матч жертвой ферзя с неизбежным матом: 50... Kxh6 51. Rh8# или 50... gxh6 51. Rxf7#.',
        },
      },
    },
  },
  {
    id: 'kasparov',
    portrait: 'assets/portraits/kasparov.webp',
    elo: '2851',
    eloType: 'eloUnit',
    seed: 2.41,
    brassTone: -0.65,
    glyphsLeft: ['sicilian', 'flame'],
    glyphsRight: ['queen', 'brilliant', 'rook'],
    en: {
      name: 'Garry Kasparov',
      city: 'BAKU, AZERBAIJAN',
      quote: 'Attack first. Let them calculate.',
      edgeTag: 'CHAMPION 1985–2000',
      meta: '13th World Champion — 255 months at #1',
      bio: {
        years: '1963 — present',
        title: '13th World Chess Champion',
        archetype: 'High-Voltage Dynamicist',
        lead: 'No player before or since married ruthless home preparation with volcanic over-the-board energy quite like Garry Kasparov.',
        paragraphs: [
          'A prodigy of the Botvinnik school, Kasparov toppled Anatoly Karpov in 1985 at twenty-two to become the youngest undisputed world champion of his era. Across five marathon title matches totaling 144 games, the Karpov–Kasparov rivalry pushed opening theory and psychological endurance to new extremes.',
          'Kasparov spent 255 months atop the world rankings and shattered the 2800 barrier in 1990, peaking at 2851 in 1999. His 1996–1997 matches against IBM’s Deep Blue also made him the human face of the computer revolution in chess before he retired from classical competition in 2005.',
        ],
        milestones: [
          { year: '1985', text: 'Defeated Anatoly Karpov (13–11) to become the 13th World Champion at age 22.' },
          { year: '1990', text: 'Became the first player in history to cross 2800 FIDE Elo.' },
          { year: '1997', text: 'Faced IBM’s Deep Blue in the landmark man-versus-machine rematch in New York.' },
          { year: '2005', text: 'Retired after winning Linares for the ninth time, holding 255 cumulative months at World #1.' },
        ],
        signatureGame: {
          title: 'Kasparov vs. Topalov',
          event: 'Wijk aan Zee 1999',
          opening: 'Pirc Defense',
          moves: '24. Rxd4! cxd4 25. Re7+ Kb6 26. Qxd4+ Kxa5 27. b4+ Ka4',
          note: 'Kasparov sacrificed a rook and a piece to drag the black king across the entire board from b8 to the first rank.',
        },
      },
    },
    ru: {
      name: 'Гарри Каспаров',
      city: 'БАКУ, АЗЕРБАЙДЖАН',
      quote: 'Атакуй первым. Пусть считают.',
      edgeTag: 'ЧЕМПИОН 1985–2000',
      meta: '13-й чемпион мира — 255 месяцев на №1',
      bio: {
        years: '1963 — н.в.',
        title: '13-й чемпион мира по шахматам',
        archetype: 'Гений тотальной инициативы',
        lead: 'Никто ни до, ни после Каспарова не соединял столь беспощадную дебютную подготовку с вулканическим напором за доской.',
        paragraphs: [
          'Воспитанник школы Ботвинника, Каспаров в 1985 году в двадцать два года превзошёл Анатолия Карпова и стал самым молодым абсолютным чемпионом мира своей эпохи. Пять марафонских матчей — 144 партии противостояния «К–К» — перевернули дебютную теорию и представление о выносливости.',
          'Он возглавлял мировой рейтинг 255 месяцев, первым преодолел рубеж 2800 в 1990 году и достиг пика 2851 в 1999-м. Матчи 1996–1997 годов против Deep Blue сделали его главным символом эпохи встречи человека и компьютера, а в 2005 году он завершил классическую карьеру.',
        ],
        milestones: [
          { year: '1985', text: 'Победил Анатолия Карпова (13–11) и стал 13-м чемпионом мира в 22 года.' },
          { year: '1990', text: 'Первым в истории преодолел отметку 2800 по рейтингу ФИДЕ.' },
          { year: '1997', text: 'Провёл исторический матч-реванш против суперкомпьютера IBM Deep Blue в Нью-Йорке.' },
          { year: '2005', text: 'Ушёл из больших шахмат после девятой победы в Линаресе (255 месяцев на №1 в мире).' },
        ],
        signatureGame: {
          title: 'Каспаров — Топалов',
          event: 'Вейк-ан-Зее 1999',
          opening: 'Защита Пирца — Уфимцева',
          moves: '24. Rxd4! cxd4 25. Re7+ Kb6 26. Qxd4+ Kxa5 27. b4+ Ka4',
          note: 'Жертвой ладьи и фигуры Каспаров выманил чёрного короля с b8 и прогнал его через всю доску до первой горизонтали.',
        },
      },
    },
  },
  {
    id: 'fischer',
    portrait: 'assets/portraits/fischer.webp',
    elo: '2785',
    eloType: 'eloUnit',
    seed: 3.77,
    brassTone: 0.45,
    glyphsLeft: ['e4', 'six_zero'],
    glyphsRight: ['bishop_pair', 'knight', 'checkmate'],
    en: {
      name: 'Bobby Fischer',
      city: 'BROOKLYN, NY',
      quote: 'Find the truth. Play the board.',
      edgeTag: 'CHAMPION 1972–1975',
      meta: '11th World Champion — 20 wins in a row',
      bio: {
        years: '1943 — 2008',
        title: '11th World Chess Champion',
        archetype: 'Purist of Objective Truth',
        lead: 'Driven by an obsession with clarity and self-reliance, Bobby Fischer broke the Soviet monopoly single-handedly in the summer of 1972.',
        paragraphs: [
          'Self-taught from Brooklyn clubs, Fischer won the U.S. Championship at fourteen and stunned the world with a perfect 11–0 sweep in the 1963–64 edition. His ascent peaked during the 1970–71 cycle, where he recorded twenty consecutive victories against elite grandmasters, including 6–0 shutouts of Mark Taimanov and Bent Larsen.',
          'At Reykjavik in 1972, after spotting Boris Spassky two games through a forfeit and a blunder, Fischer roared back with sharp preparation and endgame precision to win the title. He never played another official match in defense of the crown, forfeiting it in 1975, yet his games remain the gold standard for lucidity.',
        ],
        milestones: [
          { year: '1958', text: 'Won the U.S. Championship at age 14 and became the youngest grandmaster of his time.' },
          { year: '1964', text: 'Scored an unmatched 11–0 clean sweep to win the 1963–64 U.S. Championship.' },
          { year: '1971', text: 'Strung together 20 straight wins, crushing Taimanov (6–0) and Larsen (6–0) in the Candidates.' },
          { year: '1972', text: 'Defeated Boris Spassky in Reykjavik (12.5–8.5) to become the 11th World Champion.' },
        ],
        signatureGame: {
          title: 'Donald Byrne vs. Bobby Fischer',
          event: 'Rosenwald Memorial, New York 1956',
          opening: 'Grünfeld Defense',
          moves: '17... Be6! 18. Bxb6 Bxc4+ 19. Kg1 Ne2+ 20. Kf1 Nxd4+',
          note: 'At thirteen, Fischer left his queen en prise to unleash a devastating windmill and capture nearly everything in sight.',
        },
      },
    },
    ru: {
      name: 'Бобби Фишер',
      city: 'БРУКЛИН, США',
      quote: 'Ищи истину. Играй с доской.',
      edgeTag: 'ЧЕМПИОН 1972–1975',
      meta: '11-й чемпион мира — 20 побед подряд',
      bio: {
        years: '1943 — 2008',
        title: '11-й чемпион мира по шахматам',
        archetype: 'Пурист объективной истины',
        lead: 'Одержимый чистотой игры и абсолютной самостоятельностью, Бобби Фишер летом 1972 года в одиночку прервал советскую гегемонию.',
        paragraphs: [
          'Самоучка из бруклинских клубов, Фишер выиграл чемпионат США в четырнадцать лет, а в турнире 1963–1964 годов победил со счётом 11–0. Кульминацией его восхождения стал цикл 1970–1971 годов: двадцать побед подряд над элитой, включая сухие разгромы Марка Тайманова и Бента Ларсена (оба 6–0).',
          'В Рейкьявике 1972 года, уступив Борису Спасскому две стартовые партии, Фишер переломил матч глубокой подготовкой и кристальным эндшпилем. В 1975-м он не вышел на защиту титула, но ясность его партий и сегодня остаётся учебником шахматной логики.',
        ],
        milestones: [
          { year: '1958', text: 'Выиграл чемпионат США в 14 лет и стал самым юным гроссмейстером своего времени.' },
          { year: '1964', text: 'Одержал уникальную победу со счётом 11–0 в чемпионате США сезона 1963–1964.' },
          { year: '1971', text: 'Выиграл 20 партий подряд, разгромив Тайманова (6–0) и Ларсена (6–0) в матчах претендентов.' },
          { year: '1972', text: 'Победил Бориса Спасского в Рейкьявике (12,5–8,5) и стал 11-м чемпионом мира.' },
        ],
        signatureGame: {
          title: 'Дональд Бирн — Бобби Фишер',
          event: 'Мемориал Розенвальда, Нью-Йорк 1956',
          opening: 'Защита Грюнфельда',
          moves: '17... Be6! 18. Bxb6 Bxc4+ 19. Kg1 Ne2+ 20. Kf1 Nxd4+',
          note: 'Тринадцатилетний Фишер пожертвовал ферзя ради сокрушительной «мельницы» и вошёл в историю «Партией века».',
        },
      },
    },
  },
  {
    id: 'tal',
    portrait: 'assets/portraits/tal.webp',
    elo: '2705',
    eloType: 'eloUnit',
    seed: 4.92,
    brassTone: -0.9,
    glyphsLeft: ['brilliant', 'sacrifice'],
    glyphsRight: ['knight', 'spark', 'checkmate'],
    en: {
      name: 'Mikhail Tal',
      city: 'RIGA, LATVIA',
      quote: 'Lead them into a dark forest.',
      edgeTag: '8TH CHAMPION 1960',
      meta: 'The Magician from Riga — Master of sacrifice',
      bio: {
        years: '1936 — 1992',
        title: '8th World Chess Champion',
        archetype: 'Poet of the Speculative Sacrifice',
        lead: 'Mikhail Tal understood chess as a living contest of nerves where an intuitive storm could overpower cold positional equilibrium.',
        paragraphs: [
          'Rising from Riga with electric speed, Tal won back-to-back Soviet Championships (1957, 1958), tore through the 1959 Candidates Tournament, and dethroned Mikhail Botvinnik in 1960 at twenty-three — then the youngest world champion in history. His reign lasted one year before Botvinnik reclaimed the title in the 1961 rematch.',
          'Even as chronic illness followed him for decades, Tal never lost his spark. He recorded an astonishing 95-game unbeaten streak between October 1973 and October 1974 and remained a terrifying calculator and beloved storyteller until his death in 1992.',
        ],
        milestones: [
          { year: '1957', text: 'Won the first of his six Soviet Chess Championships at age 20.' },
          { year: '1960', text: 'Defeated Mikhail Botvinnik (12.5–8.5) to become the 8th World Champion.' },
          { year: '1974', text: 'Completed a legendary 95-game unbeaten streak in classical tournament play.' },
          { year: '1988', text: 'Won the inaugural World Blitz Championship ahead of Kasparov and Karpov.' },
        ],
        signatureGame: {
          title: 'Botvinnik vs. Tal (Game 6)',
          event: 'World Championship, Moscow 1960',
          opening: 'King’s Indian Defense',
          moves: '21... Nf4! 22. gxf4 exf4 23. Bd2 Qxb2 24. Rab1 f3',
          note: 'Tal hurled his knight directly onto a guarded square, fracturing Botvinnik’s king shelter and seizing the initiative for good.',
        },
      },
    },
    ru: {
      name: 'Михаил Таль',
      city: 'РИГА, ЛАТВИЯ',
      quote: 'Уведи соперника в тёмный лес.',
      edgeTag: '8-Й ЧЕМПИОН 1960',
      meta: 'Рижский волшебник — гений жертвы',
      bio: {
        years: '1936 — 1992',
        title: '8-й чемпион мира по шахматам',
        archetype: 'Поэт интуитивной жертвы',
        lead: 'Михаил Таль видел в шахматах живой поединок нервов, где буря воображения способна смести самое холодное равновесие.',
        paragraphs: [
          'Ворвавшись в элиту из Риги, Таль выиграл два подряд чемпионата СССР (1957, 1958), блестяще прошёл турнир претендентов 1959 года и в 1960-м в двадцать три года обыграл Михаила Ботвинника, став самым молодым чемпионом мира своего времени. Спустя год Ботвинник взял реванш.',
          'Несмотря на тяжёлую болезнь, преследовавшую его всю жизнь, Таль сохранял остроту до конца. С октября 1973 по октябрь 1974 года он выдал феноменальную серию из 95 классических партий без поражений и остался любимейшим гроссмейстером эпохи.',
        ],
        milestones: [
          { year: '1957', text: 'Выиграл первый из своих шести чемпионатов СССР в возрасте 20 лет.' },
          { year: '1960', text: 'Победил Михаила Ботвинника (12,5–8,5) и стал 8-м чемпионом мира.' },
          { year: '1974', text: 'Завершил легендарную серию из 95 классических партий без единого поражения.' },
          { year: '1988', text: 'Победил в первом чемпионате мира по блицу, опередив Каспарова и Карпова.' },
        ],
        signatureGame: {
          title: 'Ботвинник — Таль (6-я партия)',
          event: 'Матч на первенство мира, Москва 1960',
          opening: 'Староиндийская защита',
          moves: '21... Nf4! 22. gxf4 exf4 23. Bd2 Qxb2 24. Rab1 f3',
          note: 'Таль бросил коня под бой на защищённое поле, вскрыл позицию короля и поверг чемпиона мира в хаос расчётов.',
        },
      },
    },
  },
  {
    id: 'karpov',
    portrait: 'assets/portraits/karpov.webp',
    elo: '2780',
    eloType: 'eloUnit',
    seed: 5.38,
    brassTone: 0.25,
    glyphsLeft: ['d4', 'boa'],
    glyphsRight: ['rook', 'pawn_chain', 'endgame_grid'],
    en: {
      name: 'Anatoly Karpov',
      city: 'ZLATOUST, RUSSIA',
      quote: 'Squeeze the board. Leave no air.',
      edgeTag: 'CHAMPION 1975–1985',
      meta: '12th World Champion — 160+ tournament titles',
      bio: {
        years: '1951 — present',
        title: '12th World Chess Champion',
        archetype: 'Master of Prophylaxis',
        lead: 'Anatoly Karpov proved that a quiet retreat can be deadlier than a queen sacrifice, suffocating counterplay before an opponent senses danger.',
        paragraphs: [
          'Crowned by default in 1975 when Bobby Fischer declined to defend, Karpov answered every critic by becoming the most active and dominant tournament champion chess had ever seen. Over a ten-year classical reign he amassed over 160 first-place finishes, sweeping Linares 1994 at 2.5 points ahead of Kasparov.',
          'His style—often likened to a boa constrictor—relied on immaculate piece harmony, anticipation of rival plans, and clinical endgame execution. Even after losing the classical title in 1985, he remained a permanent fixture in the world elite and won the FIDE knockout title in 1993 and 1998.',
        ],
        milestones: [
          { year: '1975', text: 'Became the 12th World Champion and immediately set a record streak of super-tournament wins.' },
          { year: '1981', text: 'Retained the crown decisively against Viktor Korchnoi (6–2) in Merano.' },
          { year: '1993', text: 'Reclaimed the FIDE World Championship title by defeating Jan Timman.' },
          { year: '1994', text: 'Produced one of history’s greatest tournament performances at Linares (11/13, undefeated).' },
        ],
        signatureGame: {
          title: 'Karpov vs. Unzicker',
          event: 'Nice Chess Olympiad 1974',
          opening: 'Ruy Lopez, Closed Variation',
          moves: '22. Ra2 c4 23. Bb1 Qd8 24. Ba7! Ne8 25. Bc2 Nc7',
          note: 'By plugging the a-file with his bishop on a7, Karpov permanently cut Black’s army in two before winning at leisure.',
        },
      },
    },
    ru: {
      name: 'Анатолий Карпов',
      city: 'ЗЛАТОУСТ, РОССИЯ',
      quote: 'Сожми доску. Не дай воздуха.',
      edgeTag: 'ЧЕМПИОН 1975–1985',
      meta: '12-й чемпион мира — более 160 титулов',
      bio: {
        years: '1951 — н.в.',
        title: '12-й чемпион мира по шахматам',
        archetype: 'Мастер профилактики и зажима',
        lead: 'Анатолий Карпов доказал, что тихий отход фигуры бывает опаснее жертвы ферзя, гася контригру раньше, чем соперник её задумает.',
        paragraphs: [
          'Получив корону в 1975 году после отказа Бобби Фишера, Карпов ответил скептикам беспрецедентной турнирной активностью. За карьеру он выиграл свыше 160 соревнований, а его победа в Линаресе 1994 года с результатом 11 из 13 стала вершиной позиционной игры.',
          'Его почерк, прозванный стилем «удава», строился на безупречной координации, тонкой профилактике и безжалостной реализации в эндшпиле. Уступив классическую корону в 1985 году, он ещё полтора десятилетия оставался в мировой элите и завоевал титул чемпиона мира ФИДЕ (1993, 1998).',
        ],
        milestones: [
          { year: '1975', text: 'Стал 12-м чемпионом мира и доказал статус самой длинной серией побед на супертурнирах.' },
          { year: '1981', text: 'Уверенно отстоял титул в матче против Виктора Корчного в Мерано (6–2).' },
          { year: '1993', text: 'Вернул звание чемпиона мира по версии ФИДЕ, обыграв Яна Тиммана.' },
          { year: '1994', text: 'Выдал исторический триумф в Линаресе — 11 из 13 без поражений, опередив Каспарова на 2,5 очка.' },
        ],
        signatureGame: {
          title: 'Карпов — Унцикер',
          event: 'Шахматная олимпиада, Ницца 1974',
          opening: 'Испанская партия',
          moves: '22. Ra2 c4 23. Bb1 Qd8 24. Ba7! Ne8 25. Bc2 Nc7',
          note: 'Перекрыв линию «a» слоном на a7, Карпов навсегда разрезал армию чёрных пополам и методично довёл партию до победы.',
        },
      },
    },
  },
  {
    id: 'capablanca',
    portrait: 'assets/portraits/capablanca.webp',
    elo: '2725',
    eloType: 'histEloUnit',
    seed: 6.19,
    brassTone: 0.85,
    glyphsLeft: ['balance', 'endgame_grid'],
    glyphsRight: ['king', 'rook', 'crown'],
    en: {
      name: 'José Raúl Capablanca',
      city: 'HAVANA, CUBA',
      quote: 'One move ahead. The right one.',
      edgeTag: '3RD CHAMP 1921–1927',
      meta: 'The Chess Machine — 8 years undefeated',
      bio: {
        years: '1888 — 1942',
        title: '3rd World Chess Champion',
        archetype: 'Apostle of Effortless Simplicity',
        lead: 'Capablanca played with an economy so uncanny that complex positions seemed to untangle themselves at his fingertips.',
        paragraphs: [
          'A Cuban diplomat who learned the rules at four by watching his father, Capablanca crushed Frank Marshall in 1909 and won San Sebastián 1911 on his European debut. In 1921 in Havana he ended Emanuel Lasker’s 27-year reign without losing a single game (4 wins, 10 draws).',
          'Between 1916 and 1924 he went eight full years—63 serious games—without a single defeat, earning the nickname “The Chess Machine.” Though Alexander Alekhine dethroned him in the grueling 1927 Buenos Aires match, Capablanca’s lucid endgame technique laid the foundation for every positional master who followed.',
        ],
        milestones: [
          { year: '1911', text: 'Won the elite San Sebastián tournament in his first major European appearance.' },
          { year: '1921', text: 'Defeated Emanuel Lasker in Havana (4–0, 10 draws) to become the 3rd World Champion.' },
          { year: '1924', text: 'Concluded an astonishing eight-year unbeaten streak spanning 63 classical games.' },
          { year: '1927', text: 'Won New York in commanding fashion before falling to Alexander Alekhine in Buenos Aires.' },
        ],
        signatureGame: {
          title: 'Capablanca vs. Tartakower',
          event: 'New York International 1924',
          opening: 'Dutch Defense',
          moves: '27. h5! Rf6 28. hxg6 hxg6 29. Rh1 Kf8 30. Rh7 Rc6 31. g4',
          note: 'Capablanca sacrificed his pawn structure for pure king and rook activity, turning a simplified ending into a textbook win.',
        },
      },
    },
    ru: {
      name: 'Хосе Рауль Капабланка',
      city: 'ГАВАНА, КУБА',
      quote: 'Один ход вперёд. Но верный.',
      edgeTag: '3-Й ЧЕМП. 1921–1927',
      meta: 'Шахматный автомат — 8 лет без поражений',
      bio: {
        years: '1888 — 1942',
        title: '3-й чемпион мира по шахматам',
        archetype: 'Гений прозрачной простоты',
        lead: 'Капабланка играл с пугающей лёгкостью: под его рукой самые запутанные позиции словно сами раскладывались по полочкам.',
        paragraphs: [
          'Кубинский дипломат, выучивший правила в четыре года, в 1909-м разгромил Фрэнка Маршалла, а в 1911-м сходу выиграл супертурнир в Сан-Себастьяне. В 1921 году в Гаване он завершил 27-летнее правление Эмануэля Ласкера, не проиграв ни одной партии (+4, =10).',
          'С 1916 по 1924 год он оставался непобеждённым восемь лет — 63 турнирные партии подряд, за что получил прозвище «Шахматный автомат». Даже после поражения от Александра Алехина в Буэнос-Айресе (1927) кристальный эндшпиль кубинца остался эталоном шахматной культуры.',
        ],
        milestones: [
          { year: '1911', text: 'Выиграл элитный турнир в Сан-Себастьяне при своём первом выступлении в Европе.' },
          { year: '1921', text: 'Победил Эмануэля Ласкера в Гаване (+4, =10) и стал 3-м чемпионом мира.' },
          { year: '1924', text: 'Завершил феноменальную восьмилетнюю серию из 63 партий без поражений.' },
          { year: '1927', text: 'Блестяще выиграл супертурнир в Нью-Йорке накануне матча с Александром Алехиным.' },
        ],
        signatureGame: {
          title: 'Капабланка — Тартаковер',
          event: 'Международный турнир, Нью-Йорк 1924',
          opening: 'Голландская защита',
          moves: '27. h5! Rf6 28. hxg6 hxg6 29. Rh1 Kf8 30. Rh7 Rc6 31. g4',
          note: 'Кубинец отдал пешки ради абсолютной активности короля и ладьи, создав классический учебный образец эндшпиля.',
        },
      },
    },
  },
  {
    id: 'alekhine',
    portrait: 'assets/portraits/alekhine.webp',
    elo: '2690',
    eloType: 'histEloUnit',
    seed: 7.55,
    brassTone: -0.5,
    glyphsLeft: ['nf6', 'gun'],
    glyphsRight: ['queen', 'bishop_pair', 'checkmate'],
    en: {
      name: 'Alexander Alekhine',
      city: 'MOSCOW, RUSSIA',
      quote: 'Calculate deeper. Strike the king.',
      edgeTag: '4TH CHAMP 1927–1946',
      meta: '4th World Champion — Died undefeated champion',
      bio: {
        years: '1892 — 1946',
        title: '4th World Chess Champion',
        archetype: 'Baroque Tactical Visionary',
        lead: 'Alekhine fused deep positional strategy with dazzling, multi-move combinations that caught even the safest defenders off guard.',
        paragraphs: [
          'Born in Moscow and later representing France, Alexander Alekhine studied Capablanca’s games obsessively before upsetting him in Buenos Aires in 1927 (6–3, 25 draws) through superior stamina and home analysis. He went on to dominate San Remo 1930 (14/15) and Bled 1931 (20.5/26) by record margins.',
          'After briefly losing the title to Max Euwe in 1935, Alekhine disciplined his lifestyle and crushed the 1937 rematch. He remains the only world champion in chess history to die while still holding the crown.',
        ],
        milestones: [
          { year: '1927', text: 'Overcame Capablanca in Buenos Aires (6–3, 25 draws) to claim the 4th world crown.' },
          { year: '1930', text: 'Scored an extraordinary 14/15 at San Remo, finishing 3.5 points clear of the field.' },
          { year: '1931', text: 'Swept the elite Bled tournament (20.5/26) by 5.5 full points ahead of Bogoljubow.' },
          { year: '1937', text: 'Regained the World Championship from Max Euwe with a commanding 15.5–9.5 victory.' },
        ],
        signatureGame: {
          title: 'Réti vs. Alekhine',
          event: 'Baden-Baden 1925',
          opening: 'Hungarian Opening',
          moves: '26... Re3! 27. Nf3 cxb5 28. Qxb5 Nc3 29. Qxb7 Qxb7 30. Nxb7 Nxe2+',
          note: 'Alekhine unleashed a dazzling tactical sequence starting with a rook lift to e3 that leaves White tied in fatal pins.',
        },
      },
    },
    ru: {
      name: 'Александр Алехин',
      city: 'МОСКВА, РОССИЯ',
      quote: 'Считай глубже. Бей по королю.',
      edgeTag: '4-Й ЧЕМП. 1927–1946',
      meta: '4-й чемпион мира — ушёл непобеждённым',
      bio: {
        years: '1892 — 1946',
        title: '4-й чемпион мира по шахматам',
        archetype: 'Маэстро сложных комбинаций',
        lead: 'Алехин соединил глубокую стратегию с многоходовыми комбинациями такой сложности, что не выдерживали самые крепкие защитники.',
        paragraphs: [
          'Уроженец Москвы, позднее выступавший за Францию, Александр Алехин досконально изучил стиль Капабланки и в 1927 году победил его в Буэнос-Айресе (+6, −3, =25). Затем он одержал рекордные победы в Сан-Ремо 1930 года (14 из 15) и Бледе 1931-го (20,5 из 26).',
          'Уступив титул Максу Эйве в 1935 году, Алехин собрал волю в кулак и убедительно выиграл матч-реванш 1937 года. Он остаётся единственным в истории чемпионом мира, скончавшимся непобеждённым обладателем короны.',
        ],
        milestones: [
          { year: '1927', text: 'Обыграл Капабланку в Буэнос-Айресе (+6, −3, =25) и стал 4-м чемпионом мира.' },
          { year: '1930', text: 'Набрал феноменальные 14 из 15 в Сан-Ремо с отрывом 3,5 очка от ближайшего преследователя.' },
          { year: '1931', text: 'Выиграл супертурнир в Бледе (20,5 из 26), опередив Боголюбова на 5,5 очка.' },
          { year: '1937', text: 'Вернул корону в матче-реванше против Макса Эйве со счётом 15,5–9,5.' },
        ],
        signatureGame: {
          title: 'Рети — Алехин',
          event: 'Баден-Баден 1925',
          opening: 'Венгерское начало',
          moves: '26... Re3! 27. Nf3 cxb5 28. Qxb5 Nc3 29. Qxb7 Qxb7 30. Nxb7 Nxe2+',
          note: 'С парадоксального выпада ладьи на e3 начинается комбинация длиной в полтора десятка ходов, связавшая фигуры белых.',
        },
      },
    },
  },
  {
    id: 'anand',
    portrait: 'assets/portraits/anand.webp',
    elo: '2817',
    eloType: 'eloUnit',
    seed: 8.27,
    brassTone: 0.6,
    glyphsLeft: ['e4', 'bolt'],
    glyphsRight: ['knight', 'clock', 'crown'],
    en: {
      name: 'Viswanathan Anand',
      city: 'CHENNAI, INDIA',
      quote: 'Think fast. Strike like lightning.',
      edgeTag: 'CHAMPION 2007–2013',
      meta: '15th World Champion — Five-time world title',
      bio: {
        years: '1969 — present',
        title: '15th World Chess Champion',
        archetype: 'Lightning-Fast Polymath',
        lead: 'Known as the “Lightning Kid” for his blistering speed, Anand bridged the gap between the analog Soviet era and the engine age.',
        paragraphs: [
          'In 1988 Viswanathan Anand became India’s first grandmaster, igniting a national boom that reshaped world chess over the next three decades. After capturing the 2000 FIDE knockout crown, he claimed the undisputed championship at Mexico City 2007 and successfully defended it against Kramnik (2008), Topalov (2010), and Gelfand (2012).',
          'Anand’s longevity is matched only by his adaptability. Switching seamlessly from tactical intuition in his youth to surgical opening preparation against the world’s best, he peaked at 2817 Elo in 2011 and remained a feared competitor deep into his fifties.',
        ],
        milestones: [
          { year: '1988', text: 'Became India’s first grandmaster, catalyzing a generational chess revolution.' },
          { year: '2000', text: 'Won the FIDE World Chess Championship knockout tournament in Tehran.' },
          { year: '2007', text: 'Crowned undisputed 15th World Champion by winning the Mexico City tournament unbeaten.' },
          { year: '2012', text: 'Captured a fifth world title by defeating Boris Gelfand in the Moscow tiebreaks.' },
        ],
        signatureGame: {
          title: 'Aronian vs. Anand',
          event: 'Tata Steel, Wijk aan Zee 2013',
          opening: 'Semi-Slav Defense',
          moves: '15... Bc5! 16. Be2 Nde5 17. Bxg4 Bxd4+ 18. Kh1 Nxg4 23. Qd3 Be3!',
          note: 'Anand sacrificed piece after piece on the open diagonals, finishing with the quiet interference 23... Be3! that leaves mate unstoppable.',
        },
      },
    },
    ru: {
      name: 'Вишванатан Ананд',
      city: 'ЧЕННАИ, ИНДИЯ',
      quote: 'Думай быстро. Бей молнией.',
      edgeTag: 'ЧЕМПИОН 2007–2013',
      meta: '15-й чемпион мира — пятикратный чемпион',
      bio: {
        years: '1969 — н.в.',
        title: '15-й чемпион мира по шахматам',
        archetype: 'Молниеносный универсал',
        lead: 'Прозванный «Тигром из Мадраса» за феноменальную скорость расчёта, Ананд соединил классическую эпоху с эрой компьютерной точности.',
        paragraphs: [
          'В 1988 году Вишванатан Ананд стал первым гроссмейстером Индии, положив начало шахматному буму, изменившему мировую сцену. После победы в нокаут-чемпионате ФИДЕ 2000 года он взял абсолютную корону в Мехико в 2007-м и трижды её защитил — против Крамника (2008), Топалова (2010) и Гельфанда (2012).',
          'Уникальность Ананда — в его редкой гибкости: от юной тактической скорости он перешёл к хирургической дебютной подготовке, достиг пика Эло 2817 в 2011 году и сохранил грозную форму даже после пятидесяти лет.',
        ],
        milestones: [
          { year: '1988', text: 'Стал первым гроссмейстером Индии и символом нового поколения шахматистов.' },
          { year: '2000', text: 'Выиграл нокаут-чемпионат мира ФИДЕ в Тегеране.' },
          { year: '2007', text: 'Стал абсолютным 15-м чемпионом мира, пройдя турнир в Мехико без поражений.' },
          { year: '2012', text: 'Завоевал пятый мировой титул, одолев Бориса Гельфанда на тай-брейке в Москве.' },
        ],
        signatureGame: {
          title: 'Аронян — Ананд',
          event: 'Tata Steel, Вейк-ан-Зее 2013',
          opening: 'Полуславянская защита',
          moves: '15... Bc5! 16. Be2 Nde5 17. Bxg4 Bxd4+ 18. Kh1 Nxg4 23. Qd3 Be3!',
          note: 'Серия жертв по открытым диагоналям завершилась тихим перекрытием 23... Be3!, после которого мат неизбежен.',
        },
      },
    },
  },
  {
    id: 'nakamura',
    portrait: 'assets/portraits/nakamura.webp',
    elo: '2816',
    eloType: 'eloUnit',
    seed: 9.04,
    brassTone: 0.35,
    glyphsLeft: ['nf3', 'bolt'],
    glyphsRight: ['clock', 'knight', 'one_zero'],
    en: {
      name: 'Hikaru Nakamura',
      city: 'SUNRISE, FL',
      quote: 'Play the clock. Force the guess.',
      edgeTag: '5× US CHAMP / BLITZ',
      meta: '5× US Champion — Fischer Random World Champ',
      bio: {
        years: '1987 — present',
        title: 'Five-Time U.S. Champion',
        archetype: 'Practical Speed Tactician',
        lead: 'Nakamura thrives in turbulent, time-starved battlegrounds where psychological pressure and instantaneous pattern recognition decide the point.',
        paragraphs: [
          'Born in Japan and raised in the United States, Hikaru Nakamura became the youngest American grandmaster of his day in 2003 and captured five U.S. Championships across fifteen years (2005, 2009, 2012, 2015, 2019). At his classical peak in October 2015 he reached 2816 Elo and World #2.',
          'Beyond classical tournaments, he redefined the modern game’s relationship with speed chess and live broadcasting. In 2022 he crowned that versatility by winning the official FIDE World Fischer Random Chess Championship in Reykjavik.',
        ],
        milestones: [
          { year: '2003', text: 'Earned the Grandmaster title at age 15 years and 79 days.' },
          { year: '2005', text: 'Claimed his first of five U.S. Championships (followed by 2009, 2012, 2015, and 2019).' },
          { year: '2015', text: 'Reached his peak classical FIDE rating of 2816 and World #2 in October.' },
          { year: '2022', text: 'Won the official FIDE World Fischer Random Chess Championship in Reykjavik.' },
        ],
        signatureGame: {
          title: 'Gelfand vs. Nakamura',
          event: 'World Team Championship, Bursa 2010',
          opening: 'King’s Indian Defense',
          moves: '22. Bg1 Nh4 23. Re1 Nxg2 24. dxc7 Nxe1 25. Qxe1 g2+',
          note: 'Nakamura tore open the kingside against elite defense, swarming White’s cornered king with relentless tactical blows.',
        },
      },
    },
    ru: {
      name: 'Хикару Накамура',
      city: 'САНРАЙЗ, США',
      quote: 'Играй на время. Ломай ритм.',
      edgeTag: '5× США / КОРОЛЬ БЛИЦА',
      meta: '5× чемпион США — чемпион по шахматам Фишера',
      bio: {
        years: '1987 — н.в.',
        title: 'Пятикратный чемпион США',
        archetype: 'Практичный тактик скорости',
        lead: 'Накамура расцветает в хаосе цейтнота, где психологическое давление и мгновенное узнавание схем решают исход партии.',
        paragraphs: [
          'Родившись в Японии и выросший в США, Хикару Накамура стал гроссмейстером в пятнадцать лет и завоевал пять титулов чемпиона США (2005, 2009, 2012, 2015, 2019). На пике классической карьеры в октябре 2015 года он поднялся до Эло 2816 и второй строчки мирового рейтинга.',
          'Он превратил быстрые шахматы и прямые трансляции в полноценную арену большого спорта, оставаясь при этом претендентом топ-уровня. В 2022 году в Рейкьявике Накамура подтвердил свой класс победой на официальном чемпионате мира по шахматам Фишера.',
        ],
        milestones: [
          { year: '2003', text: 'Получил звание гроссмейстера в 15 лет и 79 дней.' },
          { year: '2005', text: 'Выиграл первый из пяти чемпионатов США (затем в 2009, 2012, 2015 и 2019 годах).' },
          { year: '2015', text: 'Достиг пикового классического рейтинга 2816 и статуса №2 в мире.' },
          { year: '2022', text: 'Победил в официальном чемпионате мира ФИДЕ по шахматам Фишера в Рейкьявике.' },
        ],
        signatureGame: {
          title: 'Гельфанд — Накамура',
          event: 'Командный чемпионат мира, Бурса 2010',
          opening: 'Староиндийская защита',
          moves: '22. Bg1 Nh4 23. Re1 Nxg2 24. dxc7 Nxe1 25. Qxe1 g2+',
          note: 'Хикару вскрыл королевский фланг против элитной защиты и сокрушил белых серией неберущихся тактических ударов.',
        },
      },
    },
  },
  {
    id: 'polgar',
    portrait: 'assets/portraits/polgar.webp',
    elo: '2735',
    eloType: 'eloUnit',
    seed: 10.61,
    brassTone: -0.35,
    glyphsLeft: ['sicilian', 'flame'],
    glyphsRight: ['queen', 'brilliant', 'crown'],
    en: {
      name: 'Judit Polgár',
      city: 'BUDAPEST, HUNGARY',
      quote: 'Fear no crown. Play for the win.',
      edgeTag: 'WORLD #8  11 WC WINS',
      meta: 'Peak World #8 — Defeated 11 World Champions',
      bio: {
        years: '1976 — present',
        title: 'Greatest Female Player in History',
        archetype: 'Fearless Attacking Tactician',
        lead: 'Refusing to compete in women-only events, Judit Polgár fought the strongest open field on earth and defeated eleven world champions.',
        paragraphs: [
          'Raised in Budapest inside her father László’s celebrated educational experiment, Polgár became a grandmaster in December 1991 at fifteen years and four months—breaking Bobby Fischer’s record. From her earliest tournaments she aimed straight at the open elite, wielding sharp Sicilian lines and fearless sacrifices.',
          'She remains the only woman ever to cross 2700 Elo and enter the overall top ten, peaking at 2735 (July 2005) and World #8. Along the way she beat Garry Kasparov, Anatoly Karpov, Viswanathan Anand, and Magnus Carlsen before retiring in 2014.',
        ],
        milestones: [
          { year: '1991', text: 'Became a grandmaster at 15 years and 4 months, eclipsing Bobby Fischer’s age record.' },
          { year: '2002', text: 'Defeated Garry Kasparov in Moscow during the Russia vs. Rest of the World match.' },
          { year: '2004', text: 'Broke into the overall World Top 10, peaking at World #8 and later 2735 Elo (July 2005).' },
          { year: '2014', text: 'Retired after collecting victories over 11 current or former world champions.' },
        ],
        signatureGame: {
          title: 'Polgár vs. Kasparov',
          event: 'Russia vs. Rest of the World, Moscow 2002',
          opening: 'Ruy Lopez, Berlin Defense',
          moves: '27. Bxe5 Kd7 28. c4 c5 30. Re6 Rah8 31. Rexd6+ Kc8 36. Rc6+',
          note: 'Playing the Berlin endgame with surgical ferocity, Polgár outplayed the reigning #1 and drove his king onto the open files.',
        },
      },
    },
    ru: {
      name: 'Юдит Полгар',
      city: 'БУДАПЕШТ, ВЕНГРИЯ',
      quote: 'Не бойся корон. Играй на мат.',
      edgeTag: 'ТОП-8 МИРА  11 ЧМ',
      meta: 'Топ-8 мира — обыграла 11 чемпионов мира',
      bio: {
        years: '1976 — н.в.',
        title: 'Величайшая шахматистка в истории',
        archetype: 'Бесстрашный атакующий тактик',
        lead: 'Отказавшись от женских турниров, Юдит Полгар сражалась исключительно с мировой элитой и обыграла одиннадцать чемпионов мира.',
        paragraphs: [
          'Воспитанная в Будапеште в семье педагога Ласло Полгара, Юдит стала гроссмейстером в декабре 1991 года в 15 лет и 4 месяца, побив возрастной рекорд Бобби Фишера. С первых лет она играла в общих супертурнирах, делая ставку на острые сицилианские схемы и смелую атаку.',
          'Она остаётся единственной женщиной, преодолевшей планку 2700 Эло и вошедшей в первую мировую десятку (пик 2735 в июле 2005-го, 8-е место в мире). Среди поверженных ею соперников — Каспаров, Карпов, Ананд и Карлсен.',
        ],
        milestones: [
          { year: '1991', text: 'Стала гроссмейстером в 15 лет и 4 месяца, превзойдя рекорд Бобби Фишера.' },
          { year: '2002', text: 'Победила Гарри Каспарова в Москве в матче «Россия против остального мира».' },
          { year: '2004', text: 'Вошла в общую первую десятку (пик — №8 в мире и рейтинг 2735 в июле 2005 года).' },
          { year: '2014', text: 'Завершила карьеру, имея в активе победы над 11 чемпионами мира.' },
        ],
        signatureGame: {
          title: 'Полгар — Каспаров',
          event: 'Россия — Остальной мир, Москва 2002',
          opening: 'Испанская партия, берлинский вариант',
          moves: '27. Bxe5 Kd7 28. c4 c5 30. Re6 Rah8 31. Rexd6+ Kc8 36. Rc6+',
          note: 'В сухом берлинском эндшпиле Юдит переиграла первого номера мира с хирургической точностью и загнала его короля в угол.',
        },
      },
    },
  },
];
