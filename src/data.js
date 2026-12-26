export const UI_COPY = {
  en: {
    brand: 'EBONY & BRASS',
    hint: 'Tilt to catch brass light — swipe or use ← →',
    desktopHint: 'Click or scroll to read biography · ← → to browse',
    openBioAria: 'Open biography',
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
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
    prevBio: 'Previous dossier',
    nextBio: 'Next dossier',
  },
  ru: {
    brand: 'ЭБЕН И ЛАТУНЬ',
    hint: 'Наклоняйте карту — свайп или ← →',
    desktopHint: 'Клик или скролл — биография · ← → — колода',
    openBioAria: 'Открыть биографию',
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
    themeLight: 'Светлая тема',
    themeDark: 'Тёмная тема',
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
    <path d="M34.2 36.2c1.4-8.8.8-18.4-3.1-25-2-3.5-4.9-5.7-8.1-6.5l-1-3.3c-1.5 1.2-2.7 2.6-3.4 4.2-1.2.7-2.2 1.8-3 3.3l-4.3 8.3c-.7 1.5-.5 3.2.8 3.9 1.1.6 2.6.4 3.8-.4l4.2-2.6c1.6-.9 3.3-.7 3.7.6.4 1.2-.7 2.9-2.3 4.5-3 3.1-5.1 7.5-5.6 13h18.3zM12 38.6h24v3.8H12v-3.8z"/>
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
    portrait: 'assets/portraits/carlsen.webp?v=2',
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
          'Born in Tønsberg in 1990 and guided early by Norwegian grandmaster Simen Agdestein, Magnus Carlsen became a grandmaster at thirteen years and 148 days in April 2004. After a year of private training sessions with Garry Kasparov in 2009 sharpened his opening sense, he climbed to World #1 in January 2010 at nineteen and has held the top spot without interruption since July 2011.',
          'Carlsen won the 2013 Candidates Tournament in London on tiebreaks and claimed the classical crown that November in Chennai, defeating Viswanathan Anand 6.5–3.5 to become the 16th World Champion. Over the next decade he defended the title four times against Anand (2014), Sergey Karjakin (2016), Fabiano Caruana (2018), and Ian Nepomniachtchi (2021), while setting the all-time FIDE rating record of 2882 in May 2014 and stringing together a 125-game classical unbeaten streak between 2018 and 2020.',
          'Rather than hunting forced refutations in twenty-five moves of computer theory, Carlsen steers opponents into fresh, slightly asymmetrical middlegames where practical judgment and endurance carry the day. His defining weapon is the late phase of the game: in equal rook, bishop, and knight endings, his unhurried precision turns microscopic structural edges into decisive wins across six- and seven-hour battles.',
          'In 2023 he chose not to defend the classical crown after ten years on the throne, yet immediately captured the FIDE World Cup and kept sweeping elite rapid, blitz, and Freestyle events. Having held the classical, rapid, and blitz world titles simultaneously three separate times, he reshaped modern chess around universal adaptability and relentless human calculation.',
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
          'Родившийся в Тёнсберге в 1990 году и занимавшийся в юности у норвежского гроссмейстера Симена Агдестейна, Магнус Карлсен стал гроссмейстером в апреле 2004 года в 13 лет и 148 дней. После совместных сборов с Гарри Каспаровым в 2009 году он возглавил мировой рейтинг в январе 2010-го, а с июля 2011 года удерживает первую строчку без единого перерыва.',
          'Выиграв по дополнительным показателям турнир претендентов 2013 года в Лондоне, Карлсен в ноябре победил Вишванатана Ананда в Ченнаи (6,5–3,5) и стал 16-м чемпионом мира. За десятилетие он четырежды защитил корону — против Ананда (2014), Сергея Карякина (2016), Фабиано Каруаны (2018) и Яна Непомнящего (2021), установил абсолютный рекорд рейтинга ФИДЕ 2882 в мае 2014 года и провёл серию из 125 классических партий без поражений в 2018–2020 годах.',
          'Вместо погони за форсированными компьютерными опровержениями он сознательно уводит соперников в живые, слегка несимметричные позиции, где решают практический расчёт, выносливость и чувство гармонии. Его фирменный приём — многочасовое давление в равных ладейных и легкофигурных эндшпилях, где крошечный изъян в структуре соперника постепенно превращается в проигрыш.',
          'В 2023 году Карлсен добровольно отказался от очередного матча за классическую корону, но в том же году выиграл Кубок мира ФИДЕ и продолжил доминировать в рапиде, блице и шахматах Фишера. Трижды одновременно владевший титулами в классике, рапиде и блице, он задал новый стандарт универсальности в эпоху нейросетей.',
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
    portrait: 'assets/portraits/kasparov.webp?v=2',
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
          'Born in Baku in 1963 and admitted to Mikhail Botvinnik’s chess school at age ten, Garry Kasparov rose through Soviet chess under coach Alexander Nikitin with startling force. He won the 1980 World Junior Championship in Dortmund, earned his grandmaster title the same year, and shared first place in the 1981 Soviet Championship at eighteen.',
          'His five world title matches against Anatoly Karpov between 1984 and 1990—144 games in total—remain the fiercest sustained duel in chess history. After the first marathon was halted at 48 games, Kasparov won the 1985 Moscow match 13–11 at twenty-two to become the youngest undisputed world champion of his era. He defended the crown in 1986, 1987, and 1990, split from FIDE in 1993 to defeat Nigel Short and Viswanathan Anand, and held the classical title until Vladimir Kramnik stopped him in London in 2000.',
          'Kasparov fused pioneering computer-assisted opening preparation with volcanic over-the-board aggression. He revived the Scotch Game, turned the Sicilian Najdorf and King’s Indian Defense into sharp counterattacking weapons, and traded material freely whenever open files and piece coordination promised direct pressure on the enemy king.',
          'Across two decades he spent 255 months at World #1, broke the 2800 Elo barrier first in 1990, peaked at 2851 in 1999, and won the elite Linares tournament nine times before retiring in 2005. His 1996 victory and narrow 1997 defeat against IBM’s Deep Blue made him the emblem of human chess meeting machine calculation, while his five-volume study My Great Predecessors reshaped historical chess literature.',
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
          'Родившийся в Баку в 1963 году и попавший в школу Михаила Ботвинника в десять лет, Гарри Каспаров стремительно вырос под руководством тренера Александра Никитина. В 1980 году он выиграл юношеский чемпионат мира в Дортмунде и получил звание гроссмейстера, а в восемнадцать лет разделил первое место в чемпионате СССР 1981 года.',
          'Пять матчей за мировую корону против Анатолия Карпова в 1984–1990 годах — 144 партии высшего напряжения — стали самым грандиозным противостоянием в истории шахмат. После прерванного 48-партийного марафона Каспаров победил в Москве в 1985 году (13–11) в двадцать два года, став самым молодым абсолютным чемпионом своей эпохи. Он отстоял титул в 1986, 1987 и 1990 годах, а после раскола с ФИДЕ в 1993-м обыграл Найджела Шорта и Вишванатана Ананда, уступив классическую корону лишь Владимиру Крамнику в 2000 году.',
          'Каспаров первым поставил домашнюю подготовку на системную компьютерную основу и соединил её с вулканическим напором за доской. Он вернул в большую практику шотландскую партию, отточил до бритвенной остроты сицилианский вариант Найдорфа и староиндийскую защиту, охотно жертвуя материал ради темпа, открытых линий и прямой атаки на короля.',
          'За карьеру он возглавлял мировой рейтинг 255 месяцев, в 1990 году первым преодолел отметку 2800, достиг пика 2851 в 1999-м и девять раз победил на супертурнире в Линаресе, завершив классические выступления в 2005 году. Поединки с суперкомпьютером IBM Deep Blue (победа 4–2 в 1996-м и поражение 2,5–3,5 в 1997-м) и пятитомник «Мои великие предшественники» навсегда вписали его имя в культуру игры.',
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
    portrait: 'assets/portraits/fischer.webp?v=2',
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
          'Born in Chicago in 1943 and raised in Brooklyn, Bobby Fischer taught himself the moves at six from a candy-store set and sharpened his craft at Manhattan clubs under mentor Jack Collins. At thirteen he stunned the chess world with his queen sacrifice against Donald Byrne, at fourteen he won the first of eight U.S. Championships, and at fifteen he became the youngest grandmaster of his era. In the 1963–64 U.S. Championship he posted an unprecedented 11–0 clean sweep.',
          'After stepping away from competition in the late 1960s, Fischer returned in 1970 with a run that shook the Soviet chess establishment to its core. Finishing the Palma de Mallorca Interzonal with seven straight wins, he crushed Mark Taimanov 6–0 in Vancouver, swept Bent Larsen 6–0 in Denver, and beat Tigran Petrosian 6.5–2.5 in Buenos Aires—recording twenty consecutive victories against grandmasters.',
          'In Reykjavik during the summer of 1972, Fischer stumbled to a 0–2 deficit against Boris Spassky through an endgame blunder and a forfeit, then unleashed a masterpiece of preparation and clarity. Switching unexpectedly to 1.c4 and 1.d4 in Game 6, he overwhelmed Spassky 12.5–8.5 to become the 11th World Champion. His play combined concrete opening accuracy, ferocious handling of the bishop pair, and an endgame technique stripped of every wasted move.',
          'Fischer never played an official title defense, forfeiting the crown in 1975 after FIDE rejected his match terms, and withdrew from public competition for two decades apart from an unofficial 1992 rematch with Spassky. Yet his insistence on professional playing conditions transformed prize funds worldwide, while his inventions—the increment chess clock and Chess960—remain embedded in modern tournaments.',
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
          'Родившийся в Чикаго в 1943 году и выросший в Бруклине, Бобби Фишер выучил правила в шесть лет и отточил мастерство в манхэттенских клубах под присмотром Джека Коллинза. В тринадцать лет он прославился жертвой ферзя против Дональда Бирна, в четырнадцать выиграл первый из восьми чемпионатов США, в пятнадцать стал самым молодым гроссмейстером своего времени, а турнир США 1963–1964 годов завершил со счётом 11–0.',
          'Вернувшись на сцену в 1970 году после паузы, Фишер провёл отборочный цикл, потрясший советскую шахматную школу. Выиграв семь последних партий межзонального турнира в Пальма-де-Мальорке, он всухую разгромил Марка Тайманова в Ванкувере (6–0) и Бента Ларсена в Денвере (6–0), а затем одолел Тиграна Петросяна в Буэнос-Айресе (6,5–2,5), доведя серию до двадцати побед подряд над гроссмейстерами.',
          'Летом 1972 года в Рейкьявике, уступив Борису Спасскому две стартовые партии из-за зевка и неявки, Фишер перехватил инициативу безупречной подготовкой. Неожиданно отказавшись от привычного 1.e4 в знаменитой шестой партии, он победил 12,5–8,5 и стал 11-м чемпионом мира. Его почерк отличали предельная ясность замыслов, тонкое владение двумя слонами и безошибочная техника окончаний без единого лишнего хода.',
          'В 1975 году Фишер не вышел на защиту титула из-за спора с ФИДЕ об условиях матча и почти на двадцать лет исчез из турниров, вернувшись лишь ради неофициального реванша со Спасским в 1992-м. Тем не менее его борьба за уважение к профессии резко подняла статус и гонорары игроков, а придуманные им часы с добавлением времени и шахматы Фишера (Chess960) стали частью современной игры.',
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
    portrait: 'assets/portraits/tal.webp?v=2',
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
          'Born in Riga in 1936 and mentored from boyhood by trainer Alexander Koblencs, Mikhail Tal possessed a lightning memory and a restless creative streak. He burst onto the international stage by winning back-to-back Soviet Championships in 1957 and 1958—the first two of his six national titles—and sweeping the 1959 Yugoslavia Candidates Tournament with 20 points from 28 games, including a 4–0 score against teenage Bobby Fischer.',
          'In Moscow in 1960, at twenty-three, Tal challenged the methodical patriarch Mikhail Botvinnik and pulled him into wild, asymmetrical skirmishes where cold evaluation broke down. Winning 12.5–8.5, Tal became the 8th World Champion and the youngest titleholder in history at the time. A year later, hampered by severe kidney illness and Botvinnik’s disciplined preparation for closed structures, he surrendered the crown 8–13 in the rematch.',
          'Tal’s early fame rested on daring, intuitive sacrifices—hurling knights and rooks into guarded squares to strip away king shelter and confront defenders with impossible practical choices over the clock. Yet as he matured, his game deepened into a remarkably complete positional style; between October 1973 and October 1974 he assembled a 95-game classical unbeaten streak, just months after an earlier 86-game run.',
          'Despite chronic ill health that cost him a kidney in 1969, Tal remained a terror at the board until his final year: he tied with Anatoly Karpov for first at the 1979 Montreal Tournament of Stars and won the inaugural 1988 World Blitz Championship in Saint John ahead of both Kasparov and Karpov. A witty writer, long-time editor of the Latvian journal Šahs, and author of The Life and Games of Mikhail Tal, he passed away in 1992 as one of the most beloved figures chess has ever known.',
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
          'Родившийся в Риге в 1936 году и выросший под крылом тренера Александра Кобленца, Михаил Таль обладал мгновенной памятью и неистощимой фантазией. Он ворвался в мировую элиту, выиграв два подряд чемпионата СССР в 1957 и 1958 годах (всего за карьеру он побеждал в стране шесть раз), а затем разгромил соперников на турнире претендентов 1959 года в Югославии (20 из 28, включая 4–0 против юного Бобби Фишера).',
          'Весной 1960 года в Москве двадцатитрёхлетний Таль втянул методичного Михаила Ботвинника в бурные, нестандартные схватки, где сухие оценки переставали работать. Победив 12,5–8,5, он стал 8-м чемпионом мира и самым юным обладателем короны на тот момент. Год спустя, измученный обострением почечной болезни и столкнувшись с безупречной подготовкой Ботвинника к закрытым позициям, Таль уступил в матче-реванше 8–13.',
          'Слава «Рижского волшебника» родилась из его смелых интуитивных жертв, ломавших прикрытие вражеского короля и ставивших защищающегося перед невыносимо трудными решениями в цейтноте. С годами к этому огню добавилась зрелая позиционная мощь: с октября 1973 по октябрь 1974 года он выдал легендарную серию из 95 классических партий без поражений — вскоре после более ранней серии из 86 партий.',
          'Даже после удаления почки в 1969 году и постоянных госпитализаций Таль оставался грозным бойцом: в 1979 году он разделил с Анатолием Карповым первое место на «Турнире звёзд» в Монреале, а в 1988-м выиграл первый чемпионат мира по блицу в Сент-Джоне, опередив Каспарова и Карпова. Остроумный рассказчик, многолетний редактор журнала «Шахматы» и автор классических мемуаров, он ушёл из жизни в 1992 году, оставшись символом живой творческой смелости.',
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
    portrait: 'assets/portraits/karpov.webp?v=2',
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
          'Born in Zlatoust in the Ural Mountains in 1951, Anatoly Karpov spent a brief spell at Mikhail Botvinnik’s school before forming a decisive lifelong partnership with coach Semyon Furman. He captured the 1969 World Junior Championship in Stockholm, earned the grandmaster title in 1970, and won the grueling 1974 Candidates cycle by eliminating Lev Polugaevsky, Boris Spassky, and Viktor Korchnoi.',
          'Crowned the 12th World Champion by default in April 1975 when Bobby Fischer declined to play, Karpov answered every skeptic through relentless tournament play. He won more than 160 first-place titles across his career and successfully defended his crown twice against Viktor Korchnoi—in the dramatic Baguio City marathon of 1978 (6–5) and decisively in Merano in 1981 (6–2). Even after losing the classical throne to Garry Kasparov in 1985, he fought him to razor-thin margins in 1986, 1987, and 1990.',
          'Karpov elevated prophylaxis—anticipating and extinguishing an opponent’s plans before they take shape—into a supreme weapon. Likened to a boa constrictor, he thrived on quiet retreats, subtle pawn-structure grips, and complete piece harmony in the Caro-Kann, Queen’s Indian, and closed Ruy Lopez, converting modest edges in the endgame with chilling economy.',
          'Far from fading after the 1980s, Karpov claimed the FIDE World Championship in 1993 by defeating Jan Timman and defended it against Gata Kamsky (1996) and Viswanathan Anand (1998). At Linares 1994 he produced one of the finest tournament performances ever recorded, scoring 11 out of 13 undefeated to finish 2.5 full points ahead of Kasparov and Alexei Shirov.',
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
          'Родившийся в уральском Златоусте в 1951 году, Анатолий Карпов недолго занимался в школе Михаила Ботвинника, а затем нашёл идеального наставника в лице Семёна Фурмана. В 1969 году он выиграл юношеский чемпионат мира в Стокгольме, в 1970-м стал гроссмейстером, а в претендентском цикле 1974 года последовательно прошёл Льва Полугаевского, Бориса Спасского и Виктора Корчного.',
          'Получив звание 12-го чемпиона мира в апреле 1975 года после отказа Бобби Фишера, Карпов доказал своё право на трон невиданной турнирной активностью. За карьеру он одержал свыше 160 побед на соревнованиях и дважды отстоял корону в острых матчах с Виктором Корчным — в драматичном Багио 1978 года (6–5) и уверенно в Мерано в 1981-м (6–2). Уступив классический титул Гарри Каспарову в 1985 году, он вплоть до 1990-го держал соперника в шаге от поражения в трёх следующих матчах.',
          'Карпов возвёл профилактику — упреждение чужих замыслов задолго до их созревания — в ранг высшего искусства. Его почерк, прозванный стилем «удава», опирался на тихие отступления фигур, тонкое чувство пешечной структуры и абсолютную координацию в защите Каро-Канн, новоиндийской защите и закрытой испанской партии, переходившую в безошибочный эндшпиль.',
          'Не сойдя с вершины и в 1990-е, он вернул звание чемпиона мира ФИДЕ в 1993 году в матче против Яна Тиммана и защитил его против Гаты Камского (1996) и Вишванатана Ананда (1998). В 1994 году в Линаресе Карпов показал один из величайших результатов в истории супертурниров — 11 из 13 без единого поражения, на 2,5 очка опередив Каспарова и Алексея Широва.',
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
    portrait: 'assets/portraits/capablanca.webp?v=2',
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
          'Born in Havana in 1888, José Raúl Capablanca famously learned how the pieces moved at age four by watching his father play and defeated Cuban champion Juan Corzo in a match at thirteen. After studying briefly at Columbia University in New York, he routed U.S. champion Frank Marshall 8–1 (with 14 draws) in 1909 and startled Europe by winning the elite San Sebastián tournament of 1911 on his very first appearance across the Atlantic.',
          'In Havana in 1921, Capablanca ended Emanuel Lasker’s 27-year reign without losing a single game (+4, =10) to become the 3rd World Champion. Between 1916 and 1924 he went eight full years and 63 serious tournament games without a defeat—earning the sobriquet “The Chess Machine”—until Richard Réti finally broke the streak at New York 1924. Three years later he dominated the six-player New York 1927 super-tournament undefeated by 2.5 points.',
          'Capablanca’s gift lay in stripping complexity down to its skeletal truth. Rather than memorizing dense opening trees, he relied on peerless positional intuition, trading swiftly toward endings where his mastery of king activity, rook placement, and pawn majorities made winning look effortless. His 1921 primer Chess Fundamentals remains one of the clearest instructional books ever written.',
          'In the grueling 34-game 1927 Buenos Aires match, Alexander Alekhine outlasted him 6–3 (with 25 draws) through relentless preparation, and a rematch never materialized. Serving as a Cuban diplomat, Capablanca nonetheless stayed near the summit throughout the 1930s—winning Moscow 1936, tying with Mikhail Botvinnik at Nottingham 1936, and capturing top-board gold at the 1939 Buenos Aires Olympiad before suffering a fatal stroke in New York in 1942.',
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
          'Родившийся в Гаване в 1888 году, Хосе Рауль Капабланка выучил ходы фигур в четыре года, наблюдая за партиями отца, а в тринадцать обыграл в матче чемпиона Кубы Хуана Корсо. После недолгой учёбы в Колумбийском университете в Нью-Йорке он разгромил чемпиона США Фрэнка Маршалла в 1909 году (+8, −1, =14) и потряс Европу, сходу выиграв супертурнир в Сан-Себастьяне 1911 года.',
          'В 1921 году в Гаване Капабланка прервал 27-летнее правление Эмануэля Ласкера, не проиграв ни одной партии (+4, =10), и стал 3-м чемпионом мира. С 1916 по 1924 год он оставался непобеждённым восемь лет — 63 турнирные партии подряд, пока серию не прервал Рихард Рети в Нью-Йорке 1924 года. За эту безошибочность его прозвали «Шахматным автоматом», а в 1927 году он без единого поражения выиграл нью-йоркский супертурнир с отрывом в 2,5 очка.',
          'Дар Капабланки заключался в умении очищать позицию от всего лишнего. Не перегружая память дебютными вариантами, он полагался на безупречную интуицию и охотно переводил борьбу в окончания, где его чувство активности короля, ладейных линий и пешечных перевесов делало реализацию обманчиво простой. Его учебник «Основы шахматной игры» (1921) и спустя век остаётся эталоном ясности.',
          'В изнурительном 34-партийном матче 1927 года в Буэнос-Айресе Александр Алехин взял верх (+6, −3, =25), а матч-реванш так и не состоялся. Совмещая шахматы с дипломатической службой, Капабланка продолжал побеждать и в 1930-е — выиграл Москву-1936, разделил первое место с Ботвинником в Ноттингеме-1936 и взял золото на первой доске Олимпиады 1939 года, прежде чем скоропостижно скончался в Нью-Йорке в 1942-м.',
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
    portrait: 'assets/portraits/alekhine.webp?v=2',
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
          'Born into a Moscow noble family in 1892, Alexander Alekhine sharpened his fierce calculating eye through correspondence games before breaking into the world elite at St. Petersburg 1914 behind only Emanuel Lasker and José Raúl Capablanca. Emigrating from Soviet Russia in 1921 to settle in France, he won Baden-Baden 1925 and devoted himself with monastic intensity to solving the puzzle of Capablanca’s seemingly invincible style.',
          'In Buenos Aires in 1927, Alekhine shocked the world by outlasting Capablanca 6–3 (with 25 draws) across thirty-four marathon games to claim the 4th world crown. Over the next several years he stood far above his peers: he scored 14 out of 15 at San Remo 1930, swept Bled 1931 with 20.5 out of 26 (5.5 points ahead of the field), and comfortably turned back title challenges from Efim Bogoljubow in 1929 and 1934.',
          'Alekhine’s genius lay in building baroque tactical explosions atop patient strategic groundwork. He introduced the hypermodern Alekhine’s Defense (1.e4 Nf6), perfected heavy-piece batteries known as “Alekhine’s Gun,” and astonished spectators with world-record blindfold simultaneous exhibitions, including thirty-two boards in Chicago in 1933. Even his deepest attacks grew out of concrete, carefully analyzed weaknesses.',
          'After losing the crown to Dutch grandmaster Max Euwe in 1935 (14.5–15.5) amid personal struggles, Alekhine restored his discipline and crushed the 1937 rematch 15.5–9.5. World War II froze championship play, and while arrangements for a long-awaited match with Mikhail Botvinnik were finally advancing, Alekhine died in Estoril, Portugal in March 1946—the only world champion ever to die undefeated with the crown still in his hands.',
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
          'Родившийся в московской дворянской семье в 1892 году, Александр Алехин отточил глубину расчёта в партиях по переписке и вошёл в мировую элиту на турнире в Петербурге 1914 года, уступив лишь Ласкеру и Капабланке. Покинув Советскую Россию в 1921 году и приняв французское гражданство, он выиграл Баден-Баден 1925 года и с одержимой тщательностью взялся за поиск ключей к непобедимому стилю Капабланки.',
          'Осенью 1927 года в Буэнос-Айресе Алехин сотворил сенсацию, переиграв кубинца в тридцати четырёх изнурительных партиях (+6, −3, =25) и став 4-м чемпионом мира. Последующие годы прошли под знаком его безоговорочного превосходства: 14 из 15 в Сан-Ремо 1930 года, 20,5 из 26 в Бледе 1931-го с отрывом в 5,5 очка и две уверенные защиты титула против Ефима Боголюбова (1929, 1934).',
          'Сила Алехина крылась в сочетании тонкой стратегической подготовки и головокружительных многоходовых комбинаций. Он ввёл в практику острую защиту 1.e4 Nf6, прославил батарею тяжёлых фигур («пушка Алехина») и поражал современников рекордными сеансами вслепую, включая игру на тридцати двух досках в Чикаго в 1933 году. За внешним блеском его атак всегда стоял строгий позиционный фундамент.',
          'Неожиданно уступив корону голландцу Максу Эйве в 1935 году (14,5–15,5), Алехин жёстко перестроил режим и разгромил соперника в матче-реванше 1937 года со счётом 15,5–9,5. Вторая мировая война остановила розыгрыш титула; в марте 1946 года, когда переговоры о матче с Михаилом Ботвинником уже вышли на финишную прямую, Алехин скончался в португальском Эшториле, оставшись единственным чемпионом мира, ушедшим непобеждённым.',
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
    portrait: 'assets/portraits/anand.webp?v=2',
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
          'Born in Tamil Nadu in 1969 and taught chess at age six by his mother Susheela, Viswanathan Anand honed his dazzling speed at the Tal Chess Club in Madras. He won the 1987 World Junior Championship in Baguio and became India’s first grandmaster in 1988, igniting a grassroots boom that would turn India into a modern chess superpower over the next three decades.',
          'After challenging Garry Kasparov in New York in 1995 and capturing the 2000 FIDE knockout championship in Tehran against Alexei Shirov, Anand claimed the undisputed 15th World Championship at Mexico City 2007 without a single loss. He then defended the crown three times against three contrasting challengers: dismantling Vladimir Kramnik in Bonn 2008 (6.5–4.5), outlasting Veselin Topalov in Sofia 2010 with a final-round victory as Black, and overcoming Boris Gelfand on tiebreaks in Moscow 2012 before losing the title to Magnus Carlsen in 2013.',
          'Nicknamed the “Lightning Kid” for playing classical games at rapid speed in his youth, Anand proved equally formidable as a chameleon of match preparation. Against Kramnik he famously abandoned his lifelong 1.e4 to strike with razor-sharp 1.d4 novelties, blending intuitive calculation with deep engine-backed opening theory as he climbed to a peak FIDE rating of 2817 in March 2011.',
          'Anand’s longevity spans eras few players ever bridge: he won the World Rapid Championship in 2003 and repeated the feat fourteen years later in Riyadh at age forty-eight. Still rated among the world’s top players well into his fifties, he now mentors India’s new generation of prodigies through the WestBridge Anand Chess Academy in Chennai, passing the torch directly to the next era of champions.',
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
          'Родившийся в Тамилнаде в 1969 году и выучивший правила в шесть лет от матери Сушилы, Вишванатан Ананд оттачивал молниеносную игру в мадрасском клубе имени Таля. В 1987 году он выиграл юношеский чемпионат мира в Багио, а в 1988-м стал первым гроссмейстером в истории Индии, запустив национальный бум, превративший страну в одну из главных шахматных держав мира.',
          'Пройдя через матч с Гарри Каспаровым в Нью-Йорке (1995) и выиграв нокаут-чемпионат ФИДЕ 2000 года в Тегеране против Алексея Широва, Ананд стал абсолютным 15-м чемпионом мира в Мехико в 2007 году без единого поражения. Он трижды отстоял корону против совершенно разных претендентов — уверенно переиграл Владимира Крамника в Бонне (2008, 6,5–4,5), вырвал победу чёрными в решающей партии против Веселина Топалова в Софии (2010) и одолел Бориса Гельфанда на тай-брейке в Москве (2012), уступив титул лишь Магнусу Карлсену в 2013-м.',
          'В юности его прозвали «Молниеносным мальчиком» за привычку тратить минуты там, где соперники думали часами, но в зрелости он прославился как мастер матчевой перестройки. В поединке с Крамником Ананд неожиданно отказался от любимого 1.e4 и сокрушил чемпиона острыми новинками после 1.d4, соединив природную интуицию с глубокой компьютерной подготовкой и достигнув пика Эло 2817 в марте 2011 года.',
          'Спортивное долголетие Ананда соединило целые эпохи: выиграв чемпионат мира по рапиду в 2003 году, он повторил успех четырнадцать лет спустя в Эр-Рияде в возрасте сорока восьми лет. Сохранив элитный уровень и после пятидесяти, он возглавил собственную академию в Ченнаи, вырастив новое поколение индийских супергроссмейстеров и чемпионов.',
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
    portrait: 'assets/portraits/nakamura.webp?v=2',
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
          'Born in Hirakata, Japan in 1987 and raised in the United States, Hikaru Nakamura learned the game under his stepfather, FIDE Master Sunil Weeramantry. He broke Bobby Fischer’s American age marks for both National Master at ten and Grandmaster at fifteen years and 79 days in February 2003, announcing himself as the fiercest American attacking talent in decades.',
          'Nakamura captured five U.S. Championships across fifteen years (2005, 2009, 2012, 2015, and 2019) and broke through on the global super-tournament circuit by winning Tata Steel Wijk aan Zee 2011 ahead of Anand, Carlsen, Aronian, and Kramnik. He first peaked at 2816 Elo and World #2 in October 2015, then mounted a striking classical resurgence in the 2020s—returning to World #2, qualifying for the 2022 and 2024 Candidates Tournaments, and finishing tied second in Toronto 2024.',
          'At the board, Nakamura thrives in turbulent, practical battles where concrete calculation and nerve trump dry dogma. Famous for his stubborn resourcefulness in tangled middlegames and razor-sharp instincts under time pressure, he forces rivals to solve messy tactical problems move after move until the clock or the position snaps.',
          'Beyond classical chess, he dominated online speed chess with five consecutive Speed Chess Championship titles (2018–2022) and claimed the official 2022 FIDE World Fischer Random Chess Championship in Reykjavik by defeating Ian Nepomniachtchi in Armageddon. As the world’s most-watched chess broadcaster, he also opened top-level calculation to millions of new players across the globe.',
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
          'Родившийся в японской Хиракате в 1987 году и выросший в США, Хикару Накамура прошёл школу своего отчима, мастера ФИДЕ Сунила Вирамантри. Он превзошёл американские возрастные рекорды Бобби Фишера, став национальным мастером в десять лет и гроссмейстером в феврале 2003 года в 15 лет и 79 дней.',
          'Накамура пять раз выигрывал чемпионат США (2005, 2009, 2012, 2015, 2019) и громко заявил о себе на мировой сцене победой на супертурнире в Вейк-ан-Зее 2011 года, опередив Ананда, Карлсена, Ароняна и Крамника. В октябре 2015 года он поднялся до пикового Эло 2816 и второй строчки рейтинга, а в 2020-е пережил яркое классическое возрождение — вновь вернулся на №2 в мире и дважды подряд боролся в турнирах претендентов (2022, 2024), разделив второе место в Торонто.',
          'За доской Хикару чувствует себя свободнее всего в острой практической борьбе, где конкретный расчёт и выдержка перевешивают сухие схемы. Его отличают цепкая защита в хаотичных позициях и молниеносная реакция в обоюдном цейтноте: он ставит перед соперником неудобные задачи ход за ходом, пока не дрогнут либо позиция, либо часы.',
          'В быстрых шахматах он стал главным гегемоном эпохи онлайн-турниров, выиграв пять подряд титулов Speed Chess Championship (2018–2022) и завоевав официальное звание чемпиона мира ФИДЕ по шахматам Фишера в Рейкьявике в 2022 году в армагеддоне против Яна Непомнящего. Став самым популярным шахматным стримером планеты, он открыл живую логику супергроссмейстеров для миллионов зрителей.',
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
    portrait: 'assets/portraits/polgar.webp?v=2',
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
          'Born in Budapest in 1976, Judit Polgár grew up alongside her sisters Susan and Sofia inside her father László’s famed educational experiment, designed to prove that world-class mastery is cultivated rather than inherited. After winning the World Under-12 Boys’ Championship in 1988 and anchoring Hungary to two Women’s Olympiad gold medals, she earned the grandmaster title in December 1991 at fifteen years and four months—surpassing Bobby Fischer’s 33-year-old age record.',
          'From adolescence onward, Polgár refused women-only events and tested herself exclusively against the strongest open field on earth. She won Hastings 1992–93 and Madrid 1994, finished clear second undefeated behind Viswanathan Anand at Wijk aan Zee 2003, and earned a place in the eight-player 2005 FIDE World Championship tournament in San Luis—becoming the only woman ever to compete directly for the overall world crown.',
          'Her chess was direct, sharp, and relentlessly ambitious. Armed with dangerous Sicilian and King’s Indian setups, she welcomed tactical complications and sacrificed pawns or exchanges readily to pry open lines against the opposing king. Across classical and rapid play she defeated eleven current or former world champions, highlighted by her famous victory over Garry Kasparov in the 2002 Russia vs. Rest of the World match in Moscow.',
          'Polgár remains the only woman in history to cross 2700 Elo and break into the overall World Top 10, peaking at World #8 and a rating of 2735 in July 2005. After retiring from tournament competition in 2014 as Hungary’s Olympic silver medalist in Tromsø, she has continued shaping global chess through educational initiatives, youth festivals, and sharp live commentary.',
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
          'Родившаяся в Будапеште в 1976 году, Юдит Полгар вместе со старшими сёстрами Жужей и Софией выросла в знаменитом педагогическом эксперименте отца Ласло Полгара, доказывавшего, что гениальность воспитывается трудом. Выиграв чемпионат мира среди мальчиков до 12 лет в 1988 году и дважды приведя сборную Венгрии к золоту женских Олимпиад, она стала гроссмейстером в декабре 1991 года в 15 лет и 4 месяца — побив возрастной рекорд Бобби Фишера, державшийся тридцать три года.',
          'С юных лет Юдит принципиально отказалась от женских турниров и выступала исключительно в общих супертурнирах. Она выиграла Гастингс (1992–1993) и Мадрид (1994), заняла чистое второе место без поражений позади Вишванатана Ананда в Вейк-ан-Зее 2003 года и отобралась в финальную восьмёрку чемпионата мира ФИДЕ 2005 года в Сан-Луисе, став единственной женщиной, боровшейся за абсолютную корону.',
          'Её стиль отличался прямой, бескомпромиссной атакующей энергией. Вооружённая острыми сицилианскими и староиндийскими схемами, Полгар смело шла на осложнения и жертвовала пешки или качество ради вскрытия линий к вражескому королю. В классике и рапиде она обыграла одиннадцать чемпионов мира, включая историческую победу над Гарри Каспаровым на московском матче «Россия против остального мира» в 2002 году.',
          'Юдит Полгар остаётся единственной шахматисткой в истории, преодолевшей рубеж 2700 Эло и вошедшей в общую мировую десятку: её пик составил 8-е место в мире и рейтинг 2735 в июле 2005 года. Завершив игровую карьеру в 2014 году после командного серебра на Олимпиаде в Тромсё, она продолжает развивать мировые шахматы как педагог, организатор детских фестивалей и яркий комментатор.',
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
