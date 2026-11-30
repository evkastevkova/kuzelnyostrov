import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { SLOVAK_NUMBERS } from '../../data/curriculum';
import { GameTask } from '../../utils/taskGenerator';
import { playPopSound, speakSlovak } from '../../utils/audio';
import { ItemArtwork } from '../ItemArtwork';

interface CountingProps {
  task: Extract<
    GameTask,
    { kind: 'count_objects' | 'feed_animal_count' | 'compare_quantity' | 'order_numbers' }
  >;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (targetNumber?: number) => void;
  onWrong: (targetNumber?: number) => void;
}

export const CountingAndFeedingTasks: React.FC<CountingProps> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [givenCount, setGivenCount] = useState(0);
  const [sequenceProgress, setSequenceProgress] = useState<number[]>([]);
  const [wiggleKey, setWiggleKey] = useState<string | null>(null);

  const shuffledSequenceStones = useMemo(() => {
    if (task.kind !== 'order_numbers') return [];
    const copy = [...task.sequence];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + 1) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [task]);

  if (task.kind === 'count_objects') {
    const items = Array.from({ length: task.count }, (_, i) => i);

    const handleItemTap = (idx: number) => {
      playPopSound(soundEnabled);
      if (!countedIndices.includes(idx)) {
        const next = [...countedIndices, idx];
        setCountedIndices(next);
        speakSlovak(SLOVAK_NUMBERS[next.length - 1].label, speechEnabled, 0.95);
      }
    };

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <p className="text-center text-base font-medium text-slate-600">
          Ťukni postupne na každý obrázok, aby sme ich spočítali, a potom vyber správne číslo.
        </p>

        <div className="bg-sky-50/70 border-2 border-sky-200 rounded-3xl p-6 flex flex-wrap items-center justify-center gap-4 min-h-[150px]">
          {items.map((idx) => {
            const orderPos = countedIndices.indexOf(idx);
            const isCounted = orderPos >= 0;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleItemTap(idx)}
                className={`relative p-2.5 rounded-2xl border-2 transition-transform active:scale-95 cursor-pointer ${
                  isCounted
                    ? 'bg-white border-emerald-400 scale-105 shadow-sm'
                    : 'bg-white/90 border-sky-200 hover:border-sky-400'
                }`}
              >
                <ItemArtwork id={task.artworkId} className="w-16 h-16 sm:w-20 sm:h-20" />
                {isCounted && (
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-emerald-600 text-white font-display font-bold text-sm flex items-center justify-center shadow">
                    {orderPos + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {task.options.map((num) => {
            const isTarget = num === task.count;
            return (
              <button
                key={num}
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  if (isTarget) {
                    onCorrect(task.count);
                  } else {
                    setWiggleKey(`num_${num}`);
                    setTimeout(() => setWiggleKey(null), 450);
                    onWrong(task.count);
                  }
                }}
                className={`min-w-[88px] min-h-[88px] rounded-3xl border-2 bg-white hover:bg-sky-50 font-display text-4xl font-bold text-slate-900 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                  hintLevel >= 1 && isTarget ? 'border-amber-500 ring-4 ring-amber-200' : 'border-sky-300'
                } ${wiggleKey === `num_${num}` ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (task.kind === 'feed_animal_count') {
    const addOne = () => {
      if (givenCount >= 6) return;
      const next = givenCount + 1;
      setGivenCount(next);
      playPopSound(soundEnabled);
      speakSlovak(SLOVAK_NUMBERS[next - 1].label, speechEnabled, 0.95);
    };

    const removeOne = () => {
      if (givenCount <= 0) return;
      playPopSound(soundEnabled);
      setGivenCount((c) => c - 1);
    };

    const handleCheck = () => {
      playPopSound(soundEnabled);
      if (givenCount === task.count) {
        onCorrect(task.count);
      } else {
        setWiggleKey('feed_check');
        setTimeout(() => setWiggleKey(null), 450);
        onWrong(task.count);
      }
    };

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
          {/* Supply Basket (drag or tap to feed) */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 p-5 flex flex-col items-center justify-between gap-4">
            <span className="font-display text-lg font-bold text-slate-800">
              Ťukni alebo potiahni do misky
            </span>
            <button
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', 'add_item')}
              onClick={addOne}
              className="p-4 rounded-3xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 flex flex-col items-center gap-2 transition-transform active:scale-95 cursor-grab active:cursor-grabbing"
            >
              <ItemArtwork id={task.artworkId} className="w-20 h-20" />
              <span className="flex items-center gap-1 font-display font-bold text-amber-900">
                <Plus className="w-4 h-4" /> Pridať 1
              </span>
            </button>

            <button
              type="button"
              onClick={removeOne}
              disabled={givenCount === 0}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
              <span>Odobrať 1</span>
            </button>
          </div>

          {/* Companion Drop Bowl */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.getData('text/plain') === 'add_item') {
                addOne();
              }
            }}
            className="bg-emerald-50/70 rounded-3xl border-2 border-emerald-200 p-5 flex flex-col items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <ItemArtwork id={task.companionArtwork} className="w-16 h-16" />
              <div>
                <p className="font-display text-lg font-bold text-slate-900">{task.companionName}</p>
                <p className="text-sm font-semibold text-emerald-800 tabular-nums">
                  V miske: {givenCount} / {task.count}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 min-h-[76px] w-full bg-white/80 rounded-2xl p-3 border border-emerald-200">
              {givenCount === 0 ? (
                <span className="text-sm text-slate-400 font-medium">Miska je zatiaľ prázdna</span>
              ) : (
                Array.from({ length: givenCount }, (_, i) => (
                  <div key={i} className="animate-gentle-pop">
                    <ItemArtwork id={task.artworkId} className="w-11 h-11" />
                  </div>
                ))
              )}
            </div>

            {hintLevel >= 1 && (
              <p className="text-sm font-semibold text-amber-800">
                {givenCount < task.count
                  ? `Pridaj ešte ${task.count - givenCount}.`
                  : givenCount > task.count
                    ? `Odober ${givenCount - task.count}.`
                    : 'Výborne! Teraz stlač Hotovo!'}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleCheck}
            className={`min-h-[56px] px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xl flex items-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-pointer ${
              wiggleKey === 'feed_check' ? 'animate-wiggle-soft bg-amber-600' : ''
            }`}
          >
            <Check className="w-6 h-6" />
            <span>Hotovo ({givenCount})</span>
          </button>
        </div>
      </div>
    );
  }

  if (task.kind === 'compare_quantity') {
    const leftIsCorrect =
      task.goal === 'more' ? task.leftCount > task.rightCount : task.leftCount < task.rightCount;

    const handlePick = (side: 'left' | 'right') => {
      playPopSound(soundEnabled);
      const isRightPick = (side === 'left' && leftIsCorrect) || (side === 'right' && !leftIsCorrect);
      if (isRightPick) {
        onCorrect(task.goal === 'more' ? Math.max(task.leftCount, task.rightCount) : Math.min(task.leftCount, task.rightCount));
      } else {
        setWiggleKey(side);
        setTimeout(() => setWiggleKey(null), 450);
        onWrong();
      }
    };

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {[
          { side: 'left' as const, count: task.leftCount, isWin: leftIsCorrect },
          { side: 'right' as const, count: task.rightCount, isWin: !leftIsCorrect },
        ].map((basket) => (
          <button
            key={basket.side}
            type="button"
            onClick={() => handlePick(basket.side)}
            className={`min-h-[200px] rounded-3xl border-2 bg-white hover:bg-sky-50 p-6 flex flex-col items-center justify-center gap-4 shadow-sm transition-transform active:scale-95 cursor-pointer ${
              hintLevel >= 1 && basket.isWin ? 'border-amber-500 ring-4 ring-amber-200' : 'border-sky-200'
            } ${wiggleKey === basket.side ? 'animate-wiggle-soft bg-amber-50' : ''}`}
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {Array.from({ length: basket.count }, (_, idx) => (
                <ItemArtwork key={idx} id={task.artworkId} className="w-14 h-14" />
              ))}
            </div>
            {hintLevel >= 1 && (
              <span className="font-display text-2xl font-bold text-slate-700 tabular-nums">
                Počet: {basket.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  // order_numbers
  if (task.subMode === 'missing') {
    const missingVal = task.sequence[task.missingIndex];
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 py-4">
          {task.sequence.map((num, idx) => {
            const isBlank = idx === task.missingIndex;
            return (
              <div
                key={idx}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 font-display text-3xl sm:text-4xl font-bold flex items-center justify-center ${
                  isBlank
                    ? 'bg-amber-100 border-amber-400 border-dashed text-amber-800'
                    : 'bg-white border-sky-200 text-slate-900 shadow-sm'
                }`}
              >
                {isBlank ? '?' : num}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {task.options.map((opt) => {
            const isTarget = opt === missingVal;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  if (isTarget) {
                    onCorrect(missingVal);
                  } else {
                    setWiggleKey(`miss_${opt}`);
                    setTimeout(() => setWiggleKey(null), 450);
                    onWrong(missingVal);
                  }
                }}
                className={`min-w-[84px] min-h-[84px] rounded-2xl border-2 bg-white hover:bg-sky-50 font-display text-4xl font-bold text-slate-900 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                  hintLevel >= 1 && isTarget ? 'border-amber-500 ring-4 ring-amber-200' : 'border-sky-300'
                } ${wiggleKey === `miss_${opt}` ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // subMode === 'sequence': tap stepping stones 1 -> 6 in order
  const nextExpected = task.sequence[sequenceProgress.length];

  const handleStoneTap = (num: number) => {
    if (sequenceProgress.includes(num)) return;
    playPopSound(soundEnabled);
    if (num === nextExpected) {
      const next = [...sequenceProgress, num];
      setSequenceProgress(next);
      speakSlovak(SLOVAK_NUMBERS[num - 1].label, speechEnabled, 0.95);
      if (next.length === task.sequence.length) {
        setTimeout(() => onCorrect(num), 380);
      }
    } else {
      setWiggleKey(`stone_${num}`);
      setTimeout(() => setWiggleKey(null), 450);
      onWrong(nextExpected);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {task.sequence.map((num, idx) => {
          const placed = sequenceProgress[idx];
          return (
            <div
              key={num}
              className={`w-16 h-16 rounded-2xl border-2 font-display text-3xl font-bold flex items-center justify-center ${
                placed
                  ? 'bg-emerald-500 border-emerald-600 text-white'
                  : 'bg-sky-50 border-sky-200 border-dashed text-sky-400'
              }`}
            >
              {placed || idx + 1}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {shuffledSequenceStones.map((num) => {
          const used = sequenceProgress.includes(num);
          const isNextHint = hintLevel >= 1 && num === nextExpected;
          return (
            <button
              key={num}
              type="button"
              disabled={used}
              onClick={() => handleStoneTap(num)}
              className={`w-20 h-20 rounded-full border-2 font-display text-3xl font-bold flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer ${
                used
                  ? 'opacity-30 bg-slate-100 border-slate-200 cursor-default'
                  : isNextHint
                    ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-200 text-slate-900'
                    : 'bg-white border-sky-300 hover:bg-sky-50 text-slate-900'
              } ${wiggleKey === `stone_${num}` ? 'animate-wiggle-soft bg-amber-50' : ''}`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
};
