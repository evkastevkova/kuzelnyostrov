import React, { useMemo, useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';
import { SlovakLetterEntry } from '../../../types/game';
import { playPopSound, speakSlovak } from '../../../utils/audio';

export interface ForestGame2Task {
  gameId: 'twins';
  pairs: SlovakLetterEntry[];
}

interface Props {
  task: ForestGame2Task;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onHintUsed: () => void;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

export const ForestGame2Twins: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onHintUsed,
  onCorrect,
  onWrong,
}) => {
  const [selectedUpper, setSelectedUpper] = useState<string | null>(null);
  const [matchedUppers, setMatchedUppers] = useState<string[]>([]);
  const [justJoinedUpper, setJustJoinedUpper] = useState<string | null>(null);
  const [wiggleKey, setWiggleKey] = useState<string | null>(null);

  const rightOrder = useMemo(() => {
    const copy = [...task.pairs];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + 1) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.length > 1 && copy.every((item, i) => item.upper === task.pairs[i].upper)) {
      [copy[0], copy[1]] = [copy[1], copy[0]];
    }
    return copy;
  }, [task.pairs]);

  const tryMatch = (upper: string, target: SlovakLetterEntry) => {
    if (matchedUppers.includes(target.upper)) return;
    playPopSound(soundEnabled);

    if (upper === target.upper) {
      const next = [...matchedUppers, target.upper];
      setMatchedUppers(next);
      setSelectedUpper(null);
      setJustJoinedUpper(target.upper);
      speakSlovak(`${target.letterName} a malé ${target.letterName}`, speechEnabled);
      window.setTimeout(() => setJustJoinedUpper(null), 650);

      if (next.length === task.pairs.length) {
        window.setTimeout(() => onCorrect(target.upper), 450);
      }
    } else {
      setWiggleKey(target.lower);
      window.setTimeout(() => setWiggleKey(null), 450);
      onWrong(upper);
    }
  };

  const rowHeight = 88;

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-medium text-slate-700">
          Presuň veľké písmeno na malé, alebo na obe postupne ťukni.
        </p>
        <button
          type="button"
          onClick={() => {
            onHintUsed();
            const remaining = task.pairs.find((p) => !matchedUppers.includes(p.upper));
            if (remaining) {
              setSelectedUpper(remaining.upper);
              speakSlovak(
                `Skús nájsť malé písmenko pre ${remaining.letterName}.`,
                speechEnabled
              );
            }
          }}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Nápoveda</span>
        </button>
      </div>

      {/* Just joined celebratory pair banner */}
      {justJoinedUpper && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl py-2.5 px-5 text-center font-display text-2xl font-bold text-emerald-900 animate-gentle-pop">
          Dvojčatá spojené: {justJoinedUpper} – {justJoinedUpper.toLowerCase()}
        </div>
      )}

      <div className="relative flex items-center justify-between gap-4 sm:gap-10 px-2 sm:px-6">
        {/* Left: Uppercase cards (draggable + clickable) */}
        <div className="flex flex-col gap-4 z-10 w-32 sm:w-40">
          {task.pairs.map((entry) => {
            const isMatched = matchedUppers.includes(entry.upper);
            const isSelected = selectedUpper === entry.upper;
            return (
              <button
                key={entry.upper}
                type="button"
                draggable={!isMatched}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', entry.upper);
                  setSelectedUpper(entry.upper);
                }}
                onClick={() => {
                  if (isMatched) return;
                  playPopSound(soundEnabled);
                  setSelectedUpper(entry.upper);
                  speakSlovak(entry.letterName, speechEnabled);
                }}
                className={`h-[72px] rounded-2xl border-2 font-display text-3xl sm:text-4xl font-bold flex items-center justify-center transition-transform cursor-grab active:cursor-grabbing ${
                  isMatched
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : isSelected
                      ? 'bg-amber-400 border-amber-600 text-slate-900 scale-105 shadow-md'
                      : 'bg-white border-amber-300 hover:border-amber-500 text-slate-900 shadow-xs'
                }`}
              >
                {entry.upper}
              </button>
            );
          })}
        </div>

        {/* Center SVG Vine Connectors */}
        <svg
          viewBox={`0 0 200 ${task.pairs.length * rowHeight}`}
          className="flex-1 h-full pointer-events-none"
          style={{ minHeight: `${task.pairs.length * rowHeight}px` }}
          aria-hidden="true"
        >
          {matchedUppers.map((upper) => {
            const leftIdx = task.pairs.findIndex((p) => p.upper === upper);
            const rightIdx = rightOrder.findIndex((p) => p.upper === upper);
            const y1 = leftIdx * (72 + 16) + 36;
            const y2 = rightIdx * (72 + 16) + 36;
            return (
              <path
                key={upper}
                d={`M 0 ${y1} C 75 ${y1}, 125 ${y2}, 200 ${y2}`}
                fill="none"
                stroke="#10B981"
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* Right: Lowercase cards (drop targets + clickable) */}
        <div className="flex flex-col gap-4 z-10 w-32 sm:w-40">
          {rightOrder.map((entry) => {
            const isMatched = matchedUppers.includes(entry.upper);
            const isHintTarget = hintLevel >= 1 && selectedUpper === entry.upper && !isMatched;
            return (
              <button
                key={entry.lower}
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const draggedUpper = e.dataTransfer.getData('text/plain');
                  if (draggedUpper) {
                    tryMatch(draggedUpper, entry);
                  }
                }}
                onClick={() => {
                  if (isMatched) return;
                  if (!selectedUpper) {
                    speakSlovak('Najprv vyber veľké písmenko vľavo.', speechEnabled);
                    return;
                  }
                  tryMatch(selectedUpper, entry);
                }}
                className={`h-[72px] rounded-2xl border-2 font-display text-3xl sm:text-4xl font-bold flex items-center justify-center relative transition-transform active:scale-95 cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : isHintTarget
                      ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-200 text-slate-900'
                      : 'bg-white border-emerald-300 hover:border-emerald-500 text-slate-900 shadow-xs'
                } ${wiggleKey === entry.lower ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                <span>{entry.lower}</span>
                {isMatched && <Check className="w-5 h-5 absolute top-2 right-2" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
