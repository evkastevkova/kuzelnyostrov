import { SLOVAK_LETTERS, SLOVAK_NUMBERS } from '../data/curriculum';
import { tokenizeSlovakWord } from '../data/slovakAlphabet';
import { ArtworkId, DifficultyLevel, LetterEntry, TeacherSettings, WorldId } from '../types/game';

export type GameTask =
  | {
      id: string;
      world: WorldId;
      kind: 'find_letter';
      prompt: string;
      speech: string;
      target: LetterEntry;
      options: LetterEntry[];
      mode: 'upper' | 'lower' | 'sound_only';
    }
  | {
      id: string;
      world: WorldId;
      kind: 'spot_same_letters';
      prompt: string;
      speech: string;
      target: LetterEntry;
      tiles: Array<{ id: string; char: string; isTarget: boolean }>;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'case_match_lines';
      prompt: string;
      speech: string;
      pairs: LetterEntry[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'catch_moving_letter';
      prompt: string;
      speech: string;
      target: LetterEntry;
      butterflies: Array<{ id: string; char: string; isTarget: boolean; color: string }>;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'sort_baskets';
      prompt: string;
      speech: string;
      baskets: [LetterEntry, LetterEntry];
      cards: Array<{ id: string; letter: LetterEntry }>;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'count_objects';
      prompt: string;
      speech: string;
      count: number;
      artworkId: ArtworkId;
      itemLabel: string;
      options: number[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'feed_animal_count';
      prompt: string;
      speech: string;
      count: number;
      artworkId: ArtworkId;
      companionArtwork: ArtworkId;
      companionName: string;
      actionVerb: string;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'compare_quantity';
      prompt: string;
      speech: string;
      goal: 'more' | 'less';
      leftCount: number;
      rightCount: number;
      artworkId: ArtworkId;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'order_numbers';
      prompt: string;
      speech: string;
      subMode: 'missing' | 'sequence';
      sequence: number[];
      missingIndex: number;
      options: number[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'pirate_chest_key';
      prompt: string;
      speech: string;
      target: LetterEntry;
      keys: LetterEntry[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'memory_pexeso';
      prompt: string;
      speech: string;
      pairs: LetterEntry[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'spot_difference';
      prompt: string;
      speech: string;
      diffCount: number;
      slots: Array<{
        id: string;
        leftArtwork: ArtworkId;
        rightArtwork: ArtworkId;
        isDifferent: boolean;
        label: string;
      }>;
    }
  | {
      id: string;
      world: WorldId;
      kind: 'word_puzzle';
      prompt: string;
      speech: string;
      target: LetterEntry;
      options: string[];
    }
  | {
      id: string;
      world: WorldId;
      kind: 'monster_sound_choice';
      prompt: string;
      speech: string;
      target: LetterEntry;
      options: LetterEntry[];
    };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPoolLetters(settings: TeacherSettings): LetterEntry[] {
  const filtered = SLOVAK_LETTERS.filter((l) => settings.enabledLetters.includes(l.upper));
  return filtered.length >= 4 ? filtered : SLOVAK_LETTERS.slice(0, 12);
}

function getPoolNumbers(settings: TeacherSettings): number[] {
  const filtered = settings.enabledNumbers.filter((n) => n >= 1 && n <= 6);
  return filtered.length >= 2 ? filtered.sort((a, b) => a - b) : [1, 2, 3, 4, 5, 6];
}

function pickDistinct<T>(pool: T[], count: number): T[] {
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

function makeUid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function generateRoundTasks(world: WorldId, settings: TeacherSettings): GameTask[] {
  const diff: DifficultyLevel = settings.difficulty;
  const letters = getPoolLetters(settings);
  const numbers = getPoolNumbers(settings);
  const choiceCount = diff === 1 ? 2 : diff === 2 ? 3 : 4;

  if (world === 'forest') {
    const t1 = pickDistinct(letters, choiceCount);
    const target1 = t1[0];

    const t2Pool = pickDistinct(letters, diff === 1 ? 2 : 3);
    const t3Target = pickDistinct(letters, 1)[0];
    const t3Distractors = shuffle(letters.filter((l) => l.upper !== t3Target.upper)).slice(0, 3);

    const t4Baskets = pickDistinct(letters, 2) as [LetterEntry, LetterEntry];
    const t4Cards = shuffle([
      { id: makeUid('c'), letter: t4Baskets[0] },
      { id: makeUid('c'), letter: t4Baskets[1] },
      ...(diff >= 2 ? [{ id: makeUid('c'), letter: t4Baskets[0] }, { id: makeUid('c'), letter: t4Baskets[1] }] : []),
    ]);

    const t5Target = pickDistinct(letters, 1)[0];
    const t5Others = shuffle(letters.filter((l) => l.upper !== t5Target.upper)).slice(0, 4);
    const t5Tiles = shuffle([
      { id: makeUid('t'), char: t5Target.upper, isTarget: true },
      { id: makeUid('t'), char: t5Target.lower, isTarget: true },
      ...(diff >= 2 ? [{ id: makeUid('t'), char: t5Target.upper, isTarget: true }] : []),
      ...t5Others.slice(0, diff === 1 ? 3 : 4).map((o, idx) => ({
        id: makeUid('t'),
        char: idx % 2 === 0 ? o.upper : o.lower,
        isTarget: false,
      })),
    ]);

    const tasks: GameTask[] = [
      {
        id: makeUid('find'),
        world: 'forest',
        kind: 'find_letter',
        prompt: `Nájdi písmenko ${target1.upper}`,
        speech: `Líška Eliška hľadá písmenko ${target1.hlaska}, ako ${target1.word}. Ťukni naň!`,
        target: target1,
        options: shuffle(t1),
        mode: diff === 1 ? 'upper' : 'sound_only',
      },
      {
        id: makeUid('lines'),
        world: 'forest',
        kind: 'case_match_lines',
        prompt: 'Spoj veľké a malé písmenká',
        speech: 'Spoj čiarou veľké písmenko na žaluďoch s malým písmenkom na lístkoch.',
        pairs: t2Pool,
      },
      {
        id: makeUid('catch'),
        world: 'forest',
        kind: 'catch_moving_letter',
        prompt: `Chyť motýle s písmenkom ${t3Target.upper}`,
        speech: `Chyť všetky motýliky, ktoré nesú písmenko ${t3Target.hlaska}.`,
        target: t3Target,
        butterflies: shuffle([
          { id: makeUid('b'), char: t3Target.upper, isTarget: true, color: '#F59E0B' },
          { id: makeUid('b'), char: diff >= 2 ? t3Target.lower : t3Target.upper, isTarget: true, color: '#10B981' },
          { id: makeUid('b'), char: t3Distractors[0].upper, isTarget: false, color: '#3B82F6' },
          { id: makeUid('b'), char: t3Distractors[1].upper, isTarget: false, color: '#EC4899' },
          ...(diff === 3 ? [{ id: makeUid('b'), char: t3Distractors[2].lower, isTarget: false, color: '#8B5CF6' }] : []),
        ]),
      },
      {
        id: makeUid('sort'),
        world: 'forest',
        kind: 'sort_baskets',
        prompt: 'Roztrieď obrázky do košíkov podľa prvého písmena',
        speech: `Daj každý obrázok do košíka podľa toho, na aké písmenko sa začína.`,
        baskets: t4Baskets,
        cards: t4Cards,
      },
      {
        id: makeUid('same'),
        world: 'forest',
        kind: 'spot_same_letters',
        prompt: `Označ všetky písmenká ${t5Target.upper} / ${t5Target.lower}`,
        speech: `Nájdi a označ všetky tabuľky, na ktorých je písmenko ${t5Target.hlaska}.`,
        target: t5Target,
        tiles: t5Tiles,
      },
    ];
    return tasks;
  }

  if (world === 'meadow') {
    const n1 = pickDistinct(numbers, 1)[0];
    const n1Opts = shuffle([
      n1,
      ...shuffle([1, 2, 3, 4, 5, 6].filter((x) => x !== n1)).slice(0, choiceCount - 1),
    ]);

    const n2 = pickDistinct(numbers, 1)[0];

    const pairNums = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2);
    const leftCount = pairNums[0];
    const rightCount = pairNums[1];
    const goal: 'more' | 'less' = Math.random() > 0.5 ? 'more' : 'less';

    const seqMax = diff === 1 ? 4 : diff === 2 ? 5 : 6;
    const seq = Array.from({ length: seqMax }, (_, i) => i + 1);
    const missingIdx = Math.floor(Math.random() * (seq.length - 1)) + 1;
    const missingVal = seq[missingIdx];
    const missingOpts = shuffle([
      missingVal,
      ...shuffle([1, 2, 3, 4, 5, 6].filter((x) => x !== missingVal)).slice(0, choiceCount - 1),
    ]);

    const meadowItems: Array<{ art: ArtworkId; label: string }> = [
      { art: 'kvet', label: 'kvietkov' },
      { art: 'mrkva', label: 'mrkvičiek' },
      { art: 'jablko', label: 'jabĺčok' },
    ];
    const chosenItem = meadowItems[Math.floor(Math.random() * meadowItems.length)];

    return [
      {
        id: makeUid('count'),
        world: 'meadow',
        kind: 'count_objects',
        prompt: `Spočítaj obrázky a vyber správne číslo`,
        speech: `Ťukni na každý obrázok, spočítaj ich a potom vyber správne číslo.`,
        count: n1,
        artworkId: chosenItem.art,
        itemLabel: chosenItem.label,
        options: n1Opts,
      },
      {
        id: makeUid('feed_rabbit'),
        world: 'meadow',
        kind: 'feed_animal_count',
        prompt: `Daj zajačikovi Hopkovi presne ${n2} ${n2 === 1 ? 'mrkvičku' : n2 <= 4 ? 'mrkvičky' : 'mrkvičiek'}`,
        speech: `Zajačik Hopko je hladný. Daj mu do misky presne ${SLOVAK_NUMBERS[n2 - 1].label} mrkvičky!`,
        count: n2,
        artworkId: 'mrkva',
        companionArtwork: 'zajac',
        companionName: 'Zajačik Hopko',
        actionVerb: 'Nakŕmiť zajačika',
      },
      {
        id: makeUid('compare'),
        world: 'meadow',
        kind: 'compare_quantity',
        prompt: goal === 'more' ? 'V ktorom košíku je VIAC jabĺk?' : 'V ktorom košíku je MENEJ jabĺk?',
        speech: goal === 'more' ? 'Vyber košík, v ktorom je viac jabĺk.' : 'Vyber košík, v ktorom je menej jabĺk.',
        goal,
        leftCount,
        rightCount,
        artworkId: 'jablko',
      },
      {
        id: makeUid('order_missing'),
        world: 'meadow',
        kind: 'order_numbers',
        prompt: diff === 3 ? 'Usporiadaj kamene od 1 do 6' : 'Doplň chýbajúce číslo na kameni',
        speech:
          diff === 3
            ? 'Pomôž žabke preskákať potok! Ťukaj na čísla pekne po poradí od jedna do šesť.'
            : 'Pozri sa na číselný rad a doplň chýbajúce číslo na kameni.',
        subMode: diff === 3 ? 'sequence' : 'missing',
        sequence: seq,
        missingIndex: missingIdx,
        options: missingOpts,
      },
    ];
  }

  if (world === 'pirate') {
    const keyOpts = pickDistinct(letters, choiceCount);
    const chestTarget = keyOpts[0];

    const pexesoCount = diff === 1 ? 2 : diff === 2 ? 3 : 4;
    const pexesoPairs = pickDistinct(letters, pexesoCount);

    const pirateNum = pickDistinct(numbers, 1)[0];

    const baseSlots: Array<{ id: string; art: ArtworkId; altArt: ArtworkId; label: string }> = [
      { id: 's1', art: 'slnko', altArt: 'kvet', label: 'Slnko' },
      { id: 's2', art: 'lod', altArt: 'auto', label: 'Loď' },
      { id: 's3', art: 'rak', altArt: 'zaba', label: 'Rak' },
      { id: 's4', art: 'musla', altArt: 'hrib', label: 'Mušľa' },
      { id: 's5', art: 'minca', altArt: 'gombik', label: 'Minca' },
      { id: 's6', art: 'papagaj', altArt: 'sova', label: 'Papagáj' },
    ];
    const diffCount = diff === 1 ? 2 : diff === 2 ? 2 : 3;
    const diffIds = new Set(shuffle(baseSlots).slice(0, diffCount).map((s) => s.id));
    const slots = baseSlots.map((s) => ({
      id: s.id,
      leftArtwork: s.art,
      rightArtwork: diffIds.has(s.id) ? s.altArt : s.art,
      isDifferent: diffIds.has(s.id),
      label: s.label,
    }));

    return [
      {
        id: makeUid('chest'),
        world: 'pirate',
        kind: 'pirate_chest_key',
        prompt: `Odomkni truhlicu kľúčom pre obrázok ${chestTarget.word}`,
        speech: `Na truhlici je ${chestTarget.word}. Otvor ju kľúčom so správnym prvým písmenkom!`,
        target: chestTarget,
        keys: shuffle(keyOpts),
      },
      {
        id: makeUid('pexeso'),
        world: 'pirate',
        kind: 'memory_pexeso',
        prompt: 'Pirátske pexeso: Nájdi dvojicu písmeno a obrázok',
        speech: 'Otáčaj mušličky a nájdi dvojice, ktoré patria k sebe: písmenko a obrázok.',
        pairs: pexesoPairs,
      },
      {
        id: makeUid('diff'),
        world: 'pirate',
        kind: 'spot_difference',
        prompt: `Nájdi ${diffCount} rozdiely na pravej pirátskej mape`,
        speech: `Pozorne si prezri obe mapy a ťukni na pravej mape na to, čo je inak.`,
        diffCount,
        slots,
      },
      {
        id: makeUid('coins'),
        world: 'pirate',
        kind: 'feed_animal_count',
        prompt: `Pozbieraj do truhlice presne ${pirateNum} ${pirateNum === 1 ? 'mincu' : pirateNum <= 4 ? 'mince' : 'mincí'}`,
        speech: `Papagáj Kiko potrebuje do pokladu presne ${SLOVAK_NUMBERS[pirateNum - 1].label} zlaté mince.`,
        count: pirateNum,
        artworkId: 'minca',
        companionArtwork: 'papagaj',
        companionName: 'Papagáj Kiko',
        actionVerb: 'Vložiť do truhlice',
      },
    ];
  }

  // World: 'monsters'
  const monsterNum = pickDistinct(numbers, 1)[0];
  const monsterFruits: ArtworkId[] = ['jahoda', 'cucoriedka', 'banan', 'hruska'];
  const fruit = monsterFruits[Math.floor(Math.random() * monsterFruits.length)];

  const soundOpts = pickDistinct(letters, choiceCount);
  const soundTarget = soundOpts[0];

  const sortBaskets = pickDistinct(letters, 2) as [LetterEntry, LetterEntry];
  const sortCards = shuffle([
    { id: makeUid('mc'), letter: sortBaskets[0] },
    { id: makeUid('mc'), letter: sortBaskets[1] },
    { id: makeUid('mc'), letter: sortBaskets[0] },
    ...(diff >= 2 ? [{ id: makeUid('mc'), letter: sortBaskets[1] }] : []),
  ]);

  const puzzleTarget = pickDistinct(letters, 1)[0];
  const missingChar = puzzleTarget.puzzleWord[puzzleTarget.puzzleMissingIndex];
  const puzzleDistractors = shuffle(
    SLOVAK_LETTERS.map((l) => l.upper).filter((ch) => ch !== missingChar)
  ).slice(0, choiceCount - 1);

  return [
    {
      id: makeUid('feed_monster'),
      world: 'monsters',
      kind: 'feed_animal_count',
      prompt: `Nakŕm príšerku Bubka: daj mu ${monsterNum} ${monsterNum === 1 ? 'ovocie' : monsterNum <= 4 ? 'kusy ovocia' : 'kusov ovocia'}`,
      speech: `Príšerka Bubko má chuť na sladké ovocie! Daj mu presne ${SLOVAK_NUMBERS[monsterNum - 1].label}.`,
      count: monsterNum,
      artworkId: fruit,
      companionArtwork: 'bubko',
      companionName: 'Príšerka Bubko',
      actionVerb: 'Nakŕmiť Bubka',
    },
    {
      id: makeUid('monster_sound'),
      world: 'monsters',
      kind: 'monster_sound_choice',
      prompt: `Praskni bublinu s hláskou ${soundTarget.hlaska}`,
      speech: `Bubko spieva hlásku ${soundTarget.hlaska}. Ktorá bublina má toto písmenko?`,
      target: soundTarget,
      options: shuffle(soundOpts),
    },
    {
      id: makeUid('monster_sort'),
      world: 'monsters',
      kind: 'sort_baskets',
      prompt: 'Roztrieď obrázky do príšerkových košíkov',
      speech: 'Ktorý obrázok patrí do ktorého košíka? Pozri sa na prvé písmenko.',
      baskets: sortBaskets,
      cards: sortCards,
    },
    {
      id: makeUid('word_puzzle'),
      world: 'monsters',
      kind: 'word_puzzle',
      prompt: 'Doplň chýbajúce písmenko do slova',
      speech: `Poskladaj slovo ${puzzleTarget.puzzleWord.toLowerCase()}. Ktoré písmenko chýba v okienku?`,
      target: puzzleTarget,
      options: shuffle([missingChar, ...puzzleDistractors]),
    },
  ];
}
