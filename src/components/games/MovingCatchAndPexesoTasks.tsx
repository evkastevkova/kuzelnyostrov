import React, { useEffect, useMemo, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { GameTask } from '../../utils/taskGenerator';
import { playPopSound, playSuccessSound, speakSlovak } from '../../utils/audio';
import { ItemArtwork } from '../ItemArtwork';
import { LetterEntry } from '../../types/game';

interface MovingAndPexesoProps {
  task: Extract<GameTask, { kind: 'catch_moving_letter' | 'memory_pexeso' }>;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (targetLetter?: string) => void;
  onWrong: (targetLetter?: string) => void;
}

export const MovingCatchAndPexesoTasks: React.FC<MovingAndPexesoProps> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  // Catch moving butterflies state
  const [caughtIds, setCaughtIds] = useState<string[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (task.kind !== 'catch_moving_letter') return;
    const timer = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 1100);
    return () => window.clearInterval(timer);
  }, [task.kind]);

  // Pexeso state
  interface PexesoCard {
    uid: string;
    pairKey: string;
    type: 'letter' | 'picture';
    entry: LetterEntry;
  }

  const pexesoCards = useMemo<PexesoCard[]>(() => {
    if (task.kind !== 'memory_pexeso') return [];
    const list: PexesoCard[] = [];
    task.pairs.forEach((entry) => {
      list.push({ uid: `${entry.upper}_L`, pairKey: entry.upper, type: 'letter', entry });
      list.push({ uid: `${entry.upper}_P`, pairKey: entry.upper, type: 'picture', entry });
    });
    for (let i = list.length - 1; i > 0; i--) {
      const j = (i * 5 + 2) % (i + 1);
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [task]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairKeys, setMatchedPairKeys] = useState<string[]>([]);
  const [lockedBoard, setLockedBoard] = useState(false);

  if (task.kind === 'catch_moving_letter') {
    const totalTargets = task.butterflies.filter((b) => b.isTarget).length;

    const handleCatch = (b: { id: string; char: string; isTarget: boolean }) => {
      if (caughtIds.includes(b.id)) return;
      playPopSound(soundEnabled);
      if (b.isTarget) {
        const next = [...caughtIds, b.id];
        setCaughtIds(next);
        if (next.length === totalTargets) {
          setTimeout(() => onCorrect(task.target.upper), 360);
        }
      } else {
        onWrong(task.target.upper);
      }
    };

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="px-5 py-2.5 rounded-2xl bg-emerald-100 border-2 border-emerald-300 font-display text-2xl font-bold text-emerald-950">
            Chyť motýle: {task.target.upper}
          </div>
          <span className="text-base font-bold text-slate-600 tabular-nums">
            Chytené: {caughtIds.length} z {totalTargets}
          </span>
        </div>

        <div className="relative h-72 sm:h-80 rounded-3xl bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-100 border-2 border-emerald-200 overflow-hidden p-4">
          {task.butterflies.map((b, idx) => {
            const isCaught = caughtIds.includes(b.id);
            // Smooth gentle floating coordinates (unhurried for easy touch)
            const xBase = 12 + ((idx * 22 + ((tick + idx) % 3) * 10) % 72);
            const yBase = 16 + (((idx * 27 + (tick % 2) * 18) % 58));

            return (
              <button
                key={b.id}
                type="button"
                onClick={() => handleCatch(b)}
                disabled={isCaught}
                style={{
                  left: `${xBase}%`,
                  top: `${yBase}%`,
                  transition: 'left 1.1s ease-in-out, top 1.1s ease-in-out, transform 0.2s',
                }}
                className={`absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border-3 flex flex-col items-center justify-center shadow-md cursor-pointer ${
                  isCaught
                    ? 'opacity-0 scale-50 pointer-events-none'
                    : hintLevel >= 1 && b.isTarget
                      ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-300'
                      : 'bg-white/95 border-emerald-300 hover:scale-110 active:scale-95'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wide" style={{ color: b.color }}>
                  Motýľ
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                  {b.char}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // memory_pexeso
  const handleFlip = (card: PexesoCard) => {
    if (lockedBoard) return;
    if (flippedUids.includes(card.uid) || matchedPairKeys.includes(card.pairKey)) return;

    playPopSound(soundEnabled);
    if (card.type === 'picture') {
      speakSlovak(card.entry.word, speechEnabled);
    } else {
      speakSlovak(card.entry.hlaska, speechEnabled);
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setLockedBoard(true);
      const first = pexesoCards.find((c) => c.uid === nextFlipped[0])!;
      const second = card;

      if (first.pairKey === second.pairKey) {
        playSuccessSound(soundEnabled);
        const nextMatched = [...matchedPairKeys, first.pairKey];
        setMatchedPairKeys(nextMatched);
        setFlippedUids([]);
        setLockedBoard(false);

        if (nextMatched.length === task.pairs.length) {
          setTimeout(() => onCorrect(first.pairKey), 450);
        }
      } else {
        setTimeout(() => {
          setFlippedUids([]);
          setLockedBoard(false);
          onWrong(first.pairKey);
        }, 950);
      }
    }
  };

  const colsClass =
    pexesoCards.length <= 4
      ? 'grid-cols-2 max-w-md'
      : pexesoCards.length <= 6
        ? 'grid-cols-3 max-w-xl'
        : 'grid-cols-4 max-w-2xl';

  return (
    <div className="space-y-4">
      <p className="text-center text-base font-semibold text-slate-600 tabular-nums">
        Nájdené dvojice: {matchedPairKeys.length} z {task.pairs.length}
      </p>

      <div className={`grid ${colsClass} gap-4 mx-auto`}>
        {pexesoCards.map((card) => {
          const isMatched = matchedPairKeys.includes(card.pairKey);
          const isOpen = isMatched || flippedUids.includes(card.uid) || hintLevel >= 2;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className={`min-h-[110px] sm:min-h-[126px] rounded-2xl border-2 p-3 flex flex-col items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer relative ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-400'
                  : isOpen
                    ? 'bg-white border-amber-400'
                    : 'bg-amber-100 hover:bg-amber-200 border-amber-300'
              }`}
            >
              {isOpen ? (
                card.type === 'letter' ? (
                  <div className="flex flex-col items-center">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-slate-900">
                      {card.entry.upper}
                    </span>
                    <span className="text-sm font-bold text-slate-500">{card.entry.lower}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <ItemArtwork id={card.entry.artworkId} className="w-16 h-16" />
                    <span className="text-xs font-bold text-slate-700">{card.entry.word}</span>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center gap-1 text-amber-800">
                  <Sparkles className="w-7 h-7" />
                  <span className="font-display text-sm font-bold">Mušľa</span>
                </div>
              )}

              {isMatched && <Check className="w-5 h-5 text-emerald-600 absolute top-2 right-2" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
