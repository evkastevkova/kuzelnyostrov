import React, { useMemo, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { SlovakLetterEntry } from '../../../types/game';
import { playPopSound, playSuccessSound, speakSlovak } from '../../../utils/audio';
import { ItemArtwork } from '../../ItemArtwork';

export type PexesoMode = 'upper_lower' | 'identical' | 'letter_picture';

export interface ForestGame6Task {
  gameId: 'pexeso';
  pairs: SlovakLetterEntry[];
  mode: PexesoMode;
}

interface Props {
  task: ForestGame6Task;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

interface CardNode {
  uid: string;
  pairKey: string;
  side: 'upper' | 'lower' | 'picture';
  entry: SlovakLetterEntry;
}

export const ForestGame6Pexeso: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  const [selectedMode, setSelectedMode] = useState<PexesoMode>(task.mode);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);

  const cards = useMemo<CardNode[]>(() => {
    const list: CardNode[] = [];
    task.pairs.forEach((entry) => {
      if (selectedMode === 'upper_lower') {
        list.push({ uid: `${entry.upper}_U`, pairKey: entry.upper, side: 'upper', entry });
        list.push({ uid: `${entry.upper}_L`, pairKey: entry.upper, side: 'lower', entry });
      } else if (selectedMode === 'identical') {
        list.push({ uid: `${entry.upper}_A`, pairKey: entry.upper, side: 'upper', entry });
        list.push({ uid: `${entry.upper}_B`, pairKey: entry.upper, side: 'upper', entry });
      } else {
        list.push({ uid: `${entry.upper}_L`, pairKey: entry.upper, side: 'upper', entry });
        list.push({ uid: `${entry.upper}_P`, pairKey: entry.upper, side: 'picture', entry });
      }
    });
    for (let i = list.length - 1; i > 0; i--) {
      const j = (i * 5 + 3) % (i + 1);
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [task.pairs, selectedMode]);

  const handleModeSwitch = (nextMode: PexesoMode) => {
    setSelectedMode(nextMode);
    setFlippedUids([]);
    setMatchedKeys([]);
    setLocked(false);
  };

  const handleFlip = (card: CardNode) => {
    if (locked) return;
    if (flippedUids.includes(card.uid) || matchedKeys.includes(card.pairKey)) return;

    playPopSound(soundEnabled);
    if (card.side === 'picture') {
      speakSlovak(card.entry.word, speechEnabled);
    } else {
      speakSlovak(card.entry.letterName, speechEnabled);
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = card;

      if (first.pairKey === second.pairKey) {
        playSuccessSound(soundEnabled);
        const nextMatched = [...matchedKeys, first.pairKey];
        setMatchedKeys(nextMatched);
        setFlippedUids([]);
        setLocked(false);
        if (nextMatched.length === task.pairs.length) {
          window.setTimeout(() => onCorrect(first.pairKey), 450);
        }
      } else {
        window.setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
          onWrong(first.pairKey);
        }, 900);
      }
    }
  };

  const gridClass =
    cards.length <= 4
      ? 'grid-cols-2 max-w-md'
      : cards.length <= 8
        ? 'grid-cols-4 max-w-2xl'
        : 'grid-cols-3 sm:grid-cols-4 max-w-3xl';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-base font-bold text-slate-700 tabular-nums">
          Dvojice: {matchedKeys.length} z {task.pairs.length} ({cards.length} kariet)
        </span>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {(
            [
              { id: 'upper_lower', label: 'Veľké a malé' },
              { id: 'identical', label: 'Rovnaké písmená' },
              { id: 'letter_picture', label: 'Písmeno a obrázok' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeSwitch(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                selectedMode === m.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid ${gridClass} gap-3 sm:gap-4 mx-auto`}>
        {cards.map((card) => {
          const isMatched = matchedKeys.includes(card.pairKey);
          const isOpen = isMatched || flippedUids.includes(card.uid) || hintLevel >= 2;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className={`min-h-[104px] sm:min-h-[118px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center shadow-xs transition-transform active:scale-95 cursor-pointer relative ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-400'
                  : isOpen
                    ? 'bg-white border-lime-500'
                    : 'bg-lime-100 hover:bg-lime-200 border-lime-300'
              }`}
            >
              {isOpen ? (
                card.side === 'picture' ? (
                  <div className="flex flex-col items-center gap-1">
                    <ItemArtwork id={card.entry.artworkId} className="w-14 h-14 sm:w-16 sm:h-16" />
                    <span className="text-xs font-bold text-slate-700">{card.entry.word}</span>
                  </div>
                ) : (
                  <span className="font-display text-4xl sm:text-5xl font-bold text-slate-900">
                    {card.side === 'lower' ? card.entry.lower : card.entry.upper}
                  </span>
                )
              ) : (
                <div className="flex flex-col items-center gap-1 text-lime-800">
                  <Sparkles className="w-6 h-6" />
                  <span className="font-display text-sm font-bold">Kartička</span>
                </div>
              )}

              {isMatched && <Check className="w-5 h-5 text-emerald-600 absolute top-1.5 right-1.5" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
