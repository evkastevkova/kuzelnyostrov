import {
  INITIAL_WORD_BANK,
  SLOVAK_ALPHABET_46,
  findSlovakLetter,
  normalizeSlovakToken,
} from '../data/slovakAlphabet';
import { DifficultyLevel, ForestGameId, SlovakLetterEntry, TeacherSettings } from '../types/game';
import { ForestGame1Task } from '../components/forest/games/ForestGame1HideSeek';
import { ForestGame2Task } from '../components/forest/games/ForestGame2Twins';
import { ForestGame3Task } from '../components/forest/games/ForestGame3InitialSound';
import { ForestGame4Task } from '../components/forest/games/ForestGame4Balloons';
import { ForestGame5Task } from '../components/forest/games/ForestGame5BuildLetter';
import { ForestGame6Task, PexesoMode } from '../components/forest/games/ForestGame6Pexeso';

export type ForestRoundTask = {
  id: string;
  prompt: string;
  speech: string;
  targetUpper: string;
} & (
  | ForestGame1Task
  | ForestGame2Task
  | ForestGame3Task
  | ForestGame4Task
  | ForestGame5Task
  | ForestGame6Task
);

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeUid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function getTargetPool(settings: TeacherSettings, focusLetter?: string): SlovakLetterEntry[] {
  if (focusLetter) {
    const found = findSlovakLetter(focusLetter);
    if (found) return [found];
  }
  const enabledSet = new Set(settings.enabledLetters.map(normalizeSlovakToken));
  const pool = SLOVAK_ALPHABET_46.filter((l) => enabledSet.has(l.upper));
  return pool.length > 0 ? pool : SLOVAK_ALPHABET_46.slice(0, 8);
}

function pickDistractors(
  target: SlovakLetterEntry,
  preferredPool: SlovakLetterEntry[],
  count: number,
  useSimilarLookalikes: boolean
): SlovakLetterEntry[] {
  const result: SlovakLetterEntry[] = [];
  const used = new Set([target.upper]);

  if (useSimilarLookalikes) {
    for (const sim of target.similarLookalikes) {
      if (result.length >= count) break;
      const entry = findSlovakLetter(sim);
      if (entry && !used.has(entry.upper)) {
        result.push(entry);
        used.add(entry.upper);
      }
    }
  }

  for (const item of shuffle(preferredPool)) {
    if (result.length >= count) break;
    if (!used.has(item.upper)) {
      result.push(item);
      used.add(item.upper);
    }
  }

  for (const item of shuffle(SLOVAK_ALPHABET_46)) {
    if (result.length >= count) break;
    if (!used.has(item.upper)) {
      result.push(item);
      used.add(item.upper);
    }
  }

  return result;
}

function buildHideSeekTask(
  target: SlovakLetterEntry,
  pool: SlovakLetterEntry[],
  diff: DifficultyLevel
): ForestRoundTask {
  const totalOptions = diff === 1 ? 2 : diff === 2 ? 4 : 6;
  const distractors = pickDistractors(target, pool, totalOptions - 1, diff === 3);

  return {
    id: makeUid('g1'),
    gameId: 'hide_seek',
    target,
    targetUpper: target.upper,
    options: shuffle([target, ...distractors]),
    showLowercaseAlso: diff >= 2,
    prompt: `Nájdi písmeno ${target.upper}`,
    speech: `Nájdi písmeno ${target.letterName}. Hláska ${target.hlaska}.`,
  };
}

function buildTwinsTask(
  primaryTarget: SlovakLetterEntry,
  pool: SlovakLetterEntry[],
  diff: DifficultyLevel
): ForestRoundTask {
  const pairCount = diff === 1 ? 2 : diff === 2 ? 3 : 4;
  const distractors = pickDistractors(primaryTarget, pool, pairCount - 1, diff === 3);
  const pairs = shuffle([primaryTarget, ...distractors]);

  return {
    id: makeUid('g2'),
    gameId: 'twins',
    pairs,
    targetUpper: primaryTarget.upper,
    prompt: 'Spoj veľké a malé písmenká (Písmenkové dvojčatá)',
    speech: 'Spoj veľké písmeno s jeho malým dvojčaťom.',
  };
}

function buildInitialSoundTask(
  preferredTarget: SlovakLetterEntry,
  pool: SlovakLetterEntry[],
  diff: DifficultyLevel
): ForestRoundTask {
  const enabledUppers = new Set(pool.map((p) => p.upper));
  const poolWithInitials = INITIAL_WORD_BANK.filter((item) => enabledUppers.has(item.letterUpper));
  const validBank = poolWithInitials.length > 0 ? poolWithInitials : INITIAL_WORD_BANK;

  const matchingForPreferred = validBank.filter((i) => i.letterUpper === preferredTarget.upper);
  const targetItem =
    matchingForPreferred.length > 0
      ? matchingForPreferred[Math.floor(Math.random() * matchingForPreferred.length)]
      : validBank[Math.floor(Math.random() * validBank.length)];

  const actualLetter = findSlovakLetter(targetItem.letterUpper) || preferredTarget;
  const choiceCount = diff === 1 ? 2 : diff === 2 ? 3 : 4;

  const distractors: typeof INITIAL_WORD_BANK = [];
  const usedLetters = new Set([targetItem.letterUpper]);
  for (const item of shuffle(INITIAL_WORD_BANK)) {
    if (distractors.length >= choiceCount - 1) break;
    if (!usedLetters.has(item.letterUpper)) {
      distractors.push(item);
      usedLetters.add(item.letterUpper);
    }
  }

  return {
    id: makeUid('g3'),
    gameId: 'initial_sound',
    targetLetter: actualLetter,
    targetItem,
    targetUpper: actualLetter.upper,
    options: shuffle([targetItem, ...distractors]),
    prompt: `Čo sa začína na ${actualLetter.upper}?`,
    speech: `Nájdi obrázok, ktorý sa začína na hlásku ${actualLetter.hlaska}.`,
  };
}

function buildBalloonsTask(
  target: SlovakLetterEntry,
  pool: SlovakLetterEntry[],
  diff: DifficultyLevel
): ForestRoundTask {
  const colors = ['#EF4444', '#F59E0B', '#10B981', '#0EA5E9', '#EC4899', '#8B5CF6', '#14B8A6'];
  const totalBalloons = diff === 1 ? 3 : diff === 2 ? 5 : 7;
  const targetCount = diff === 1 ? 1 : 2;
  const distractors = pickDistractors(target, pool, totalBalloons - targetCount, diff === 3);

  const balloons = shuffle([
    ...Array.from({ length: targetCount }, (_, idx) => ({
      id: makeUid('bal_t'),
      char: diff >= 2 && idx % 2 === 1 ? target.lower : target.upper,
      isTarget: true,
      color: colors[idx % colors.length],
    })),
    ...distractors.map((d, idx) => ({
      id: makeUid('bal_d'),
      char: diff >= 2 && idx % 2 === 1 ? d.lower : d.upper,
      isTarget: false,
      color: colors[(idx + targetCount) % colors.length],
    })),
  ]);

  return {
    id: makeUid('g4'),
    gameId: 'balloons',
    target,
    targetUpper: target.upper,
    balloons,
    prompt: `Praskni balónik s hláskou ${target.hlaska}`,
    speech: `Klikni na balónik s hláskou ${target.hlaska}, písmeno ${target.letterName}.`,
  };
}

function buildBuildLetterTask(target: SlovakLetterEntry, diff: DifficultyLevel): ForestRoundTask {
  const partsCount: 2 | 3 | 4 = diff === 1 ? 2 : diff === 2 ? 3 : 4;
  return {
    id: makeUid('g5'),
    gameId: 'build_letter',
    target,
    targetUpper: target.upper,
    partsCount,
    prompt: `Poskladaj písmeno ${target.upper}`,
    speech: `Poskladaj veľké písmeno ${target.letterName} z jeho častí.`,
  };
}

function buildPexesoTask(
  primaryTarget: SlovakLetterEntry,
  pool: SlovakLetterEntry[],
  diff: DifficultyLevel
): ForestRoundTask {
  // Počet kariet: ľahká úroveň 4 karty (2 páry), stredná 8 kariet (4 páry), náročnejšia 12 kariet (6 párov)
  const pairCount = diff === 1 ? 2 : diff === 2 ? 4 : 6;
  const distractors = pickDistractors(primaryTarget, pool, pairCount - 1, false);
  const pairs = shuffle([primaryTarget, ...distractors]);
  const mode: PexesoMode = diff === 1 ? 'identical' : diff === 2 ? 'upper_lower' : 'letter_picture';

  return {
    id: makeUid('g6'),
    gameId: 'pexeso',
    pairs,
    mode,
    targetUpper: primaryTarget.upper,
    prompt: 'Písmenkové pexeso: Nájdi všetky dvojice',
    speech: 'Otáčaj kartičky a nájdi dvojice, ktoré patria k sebe.',
  };
}

export function generateForestSessionTasks(
  settings: TeacherSettings,
  specificGame?: ForestGameId,
  focusLetter?: string
): ForestRoundTask[] {
  const diff = settings.difficulty;
  const pool = getTargetPool(settings, focusLetter);
  const pickTarget = (index: number) => pool[index % pool.length];

  const chosenGame =
    specificGame || (settings.preferredForestGame !== 'all' ? settings.preferredForestGame : undefined);

  if (chosenGame) {
    // 4 kolá vybranej minihry s rôznymi písmenkami z učiteľského výberu
    const shuffledTargets = shuffle(pool);
    return Array.from({ length: chosenGame === 'pexeso' ? 2 : 4 }, (_, idx) => {
      const target = shuffledTargets[idx % shuffledTargets.length];
      switch (chosenGame) {
        case 'hide_seek':
          return buildHideSeekTask(target, pool, diff);
        case 'twins':
          return buildTwinsTask(target, pool, diff);
        case 'initial_sound':
          return buildInitialSoundTask(target, pool, diff);
        case 'balloons':
          return buildBalloonsTask(target, pool, diff);
        case 'build_letter':
          return buildBuildLetterTask(target, diff);
        case 'pexeso':
          return buildPexesoTask(target, pool, diff);
      }
    });
  }

  // Mix všetkých 6 minihier v dobrodružstve Lesa písmeniek
  const shuffledTargets = shuffle(pool);
  return [
    buildHideSeekTask(shuffledTargets[0] || pickTarget(0), pool, diff),
    buildTwinsTask(shuffledTargets[1 % shuffledTargets.length] || pickTarget(1), pool, diff),
    buildInitialSoundTask(shuffledTargets[2 % shuffledTargets.length] || pickTarget(2), pool, diff),
    buildBalloonsTask(shuffledTargets[3 % shuffledTargets.length] || pickTarget(3), pool, diff),
    buildBuildLetterTask(shuffledTargets[4 % shuffledTargets.length] || pickTarget(4), diff),
    buildPexesoTask(shuffledTargets[5 % shuffledTargets.length] || pickTarget(5), pool, diff),
  ];
}
