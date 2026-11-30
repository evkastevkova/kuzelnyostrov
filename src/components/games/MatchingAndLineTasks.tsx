import React, { useMemo, useState } from 'react';
import { Check, KeyRound, LockOpen } from 'lucide-react';
import { GameTask } from '../../utils/taskGenerator';
import { playCoinSound, playPopSound, speakSlovak } from '../../utils/audio';
import { ItemArtwork } from '../ItemArtwork';

interface MatchingProps {
  task: Extract<GameTask, { kind: 'case_match_lines' | 'pirate_chest_key' }>;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (targetLetter?: string) => void;
  onWrong: (targetLetter?: string) => void;
}

export const MatchingAndLineTasks: React.FC<MatchingProps> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  // State for case_match_lines
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [matchedUppers, setMatchedUppers] = useState<string[]>([]);
  const [wiggleChar, setWiggleChar] = useState<string | null>(null);

  // State for pirate_chest_key (supports drag OR tap)
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [chestOpened, setChestOpened] = useState(false);

  const shuffledRight = useMemo(() => {
    if (task.kind !== 'case_match_lines') return [];
    const copy = [...task.pairs];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.every((item, idx) => item.upper === task.pairs[idx].upper) && copy.length > 1) {
      [copy[0], copy[1]] = [copy[1], copy[0]];
    }
    return copy;
  }, [task]);

  if (task.kind === 'case_match_lines') {
    const leftCount = task.pairs.length;
    const rowHeight = 84;

    const handleLeftClick = (upper: string) => {
      if (matchedUppers.includes(upper)) return;
      playPopSound(soundEnabled);
      setActiveLeft(upper);
    };

    const handleRightClick = (lowerLetter: { upper: string; lower: string; hlaska: string }) => {
      if (matchedUppers.includes(lowerLetter.upper)) return;
      if (!activeLeft) {
        speakSlovak(`Najprv vyber veľké písmenko vľavo.`, speechEnabled);
        return;
      }
      playPopSound(soundEnabled);
      if (activeLeft === lowerLetter.upper) {
        const next = [...matchedUppers, lowerLetter.upper];
        setMatchedUppers(next);
        setActiveLeft(null);
        if (next.length === task.pairs.length) {
          setTimeout(() => onCorrect(lowerLetter.upper), 380);
        }
      } else {
        setWiggleChar(lowerLetter.lower);
        setTimeout(() => setWiggleChar(null), 450);
        onWrong(activeLeft);
      }
    };

    return (
      <div className="space-y-4 max-w-2xl mx-auto">
        <p className="text-center text-base font-medium text-slate-600">
          Ťukni na veľké písmenko vľavo a spoj ho s malým písmenkom vpravo.
        </p>

        <div className="relative flex items-center justify-between gap-6 sm:gap-12 px-2 sm:px-6 py-2">
          {/* Left column: Uppercase */}
          <div className="flex flex-col gap-4 z-10 w-28 sm:w-32">
            {task.pairs.map((p) => {
              const isMatched = matchedUppers.includes(p.upper);
              const isSelected = activeLeft === p.upper;
              return (
                <button
                  key={p.upper}
                  type="button"
                  onClick={() => handleLeftClick(p.upper)}
                  className={`h-[72px] rounded-2xl border-2 font-display text-4xl font-bold flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : isSelected
                        ? 'bg-amber-400 border-amber-600 text-slate-900 scale-105 shadow-md'
                        : 'bg-white border-emerald-300 hover:border-emerald-500 text-slate-900 shadow-sm'
                  }`}
                >
                  {p.upper}
                </button>
              );
            })}
          </div>

          {/* Center SVG Vine Connectors */}
          <svg
            viewBox={`0 0 200 ${leftCount * rowHeight}`}
            className="flex-1 h-full pointer-events-none"
            style={{ minHeight: `${leftCount * rowHeight}px` }}
            aria-hidden="true"
          >
            {matchedUppers.map((upper) => {
              const leftIdx = task.pairs.findIndex((p) => p.upper === upper);
              const rightIdx = shuffledRight.findIndex((p) => p.upper === upper);
              const y1 = leftIdx * (72 + 16) + 36;
              const y2 = rightIdx * (72 + 16) + 36;
              return (
                <path
                  key={upper}
                  d={`M 0 ${y1} C 80 ${y1}, 120 ${y2}, 200 ${y2}`}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              );
            })}
            {hintLevel >= 1 && activeLeft && (() => {
              const leftIdx = task.pairs.findIndex((p) => p.upper === activeLeft);
              const rightIdx = shuffledRight.findIndex((p) => p.upper === activeLeft);
              const y1 = leftIdx * (72 + 16) + 36;
              const y2 = rightIdx * (72 + 16) + 36;
              return (
                <path
                  d={`M 0 ${y1} C 80 ${y1}, 120 ${y2}, 200 ${y2}`}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="4"
                  strokeDasharray="8 8"
                  strokeLinecap="round"
                />
              );
            })()}
          </svg>

          {/* Right column: Lowercase */}
          <div className="flex flex-col gap-4 z-10 w-28 sm:w-32">
            {shuffledRight.map((p) => {
              const isMatched = matchedUppers.includes(p.upper);
              const isHintTarget = hintLevel >= 1 && activeLeft === p.upper && !isMatched;
              return (
                <button
                  key={p.lower}
                  type="button"
                  onClick={() => handleRightClick(p)}
                  className={`h-[72px] rounded-2xl border-2 font-display text-4xl font-bold flex items-center justify-center transition-transform active:scale-95 cursor-pointer relative ${
                    isMatched
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : isHintTarget
                        ? 'bg-amber-50 border-amber-400 text-slate-900 ring-4 ring-amber-200'
                        : 'bg-white border-emerald-300 hover:border-emerald-500 text-slate-900 shadow-sm'
                  } ${wiggleChar === p.lower ? 'animate-wiggle-soft bg-amber-50' : ''}`}
                >
                  <span>{p.lower}</span>
                  {isMatched && <Check className="w-5 h-5 absolute top-1.5 right-1.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // pirate_chest_key
  const tryKeyOnChest = (keyUpper: string) => {
    if (chestOpened) return;
    playPopSound(soundEnabled);
    if (keyUpper === task.target.upper) {
      setChestOpened(true);
      playCoinSound(soundEnabled);
      setTimeout(() => onCorrect(task.target.upper), 550);
    } else {
      setWiggleChar(keyUpper);
      setTimeout(() => setWiggleChar(null), 450);
      onWrong(task.target.upper);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Treasure Chest Drop / Tap Zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const key = e.dataTransfer.getData('text/plain');
          if (key) tryKeyOnChest(key);
        }}
        onClick={() => {
          if (selectedKey) {
            tryKeyOnChest(selectedKey);
            setSelectedKey(null);
          }
        }}
        className={`rounded-3xl border-4 p-6 flex flex-col sm:flex-row items-center justify-center gap-6 transition-all cursor-pointer ${
          chestOpened
            ? 'bg-amber-100 border-amber-500 scale-105 shadow-md'
            : selectedKey
              ? 'bg-amber-50 border-amber-400 border-dashed shadow-sm'
              : 'bg-amber-50/70 border-amber-300'
        }`}
      >
        <div className="w-28 h-28 rounded-2xl bg-white border-2 border-amber-200 flex items-center justify-center p-2 shadow-sm">
          <ItemArtwork id={task.target.artworkId} className="w-24 h-24" />
        </div>

        <div className="text-center sm:text-left space-y-2">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-900 font-display text-2xl font-bold">
            {chestOpened ? <LockOpen className="w-7 h-7 text-emerald-600" /> : null}
            <span>{task.target.word}</span>
          </div>
          <p className="text-base text-slate-700 font-medium">
            {chestOpened
              ? 'Hurá! Truhlica je otvorená!'
              : selectedKey
                ? `Ťukni sem na truhlicu, aby si ju odomkol kľúčom ${selectedKey}!`
                : 'Potiahni správny zlatý kľúč na truhlicu (alebo ťukni na kľúč).'}
          </p>
        </div>
      </div>

      {/* Golden Keys */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {task.keys.map((k) => {
          const isTarget = k.upper === task.target.upper;
          return (
            <button
              key={k.upper}
              type="button"
              draggable={!chestOpened}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', k.upper);
              }}
              onClick={() => {
                if (selectedKey === k.upper) {
                  tryKeyOnChest(k.upper);
                } else {
                  playPopSound(soundEnabled);
                  setSelectedKey(k.upper);
                  tryKeyOnChest(k.upper);
                }
              }}
              className={`min-w-[110px] min-h-[84px] px-5 py-3 rounded-2xl border-2 bg-white hover:bg-amber-50 flex items-center justify-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-grab active:cursor-grabbing ${
                hintLevel >= 1 && isTarget ? 'border-amber-500 ring-4 ring-amber-200' : 'border-amber-300'
              } ${wiggleChar === k.upper ? 'animate-wiggle-soft bg-amber-50' : ''}`}
            >
              <KeyRound className="w-7 h-7 text-amber-500" />
              <span className="font-display text-4xl font-bold text-slate-900">{k.upper}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
