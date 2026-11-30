import React, { useState } from 'react';
import { Check, Puzzle } from 'lucide-react';
import { tokenizeSlovakWord } from '../../data/slovakAlphabet';
import { GameTask } from '../../utils/taskGenerator';
import { playPopSound, speakSlovak } from '../../utils/audio';
import { ItemArtwork } from '../ItemArtwork';

interface SortPuzzleDiffProps {
  task: Extract<GameTask, { kind: 'sort_baskets' | 'word_puzzle' | 'spot_difference' }>;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (targetLetter?: string) => void;
  onWrong: (targetLetter?: string) => void;
}

export const SortingPuzzleAndDiffTasks: React.FC<SortPuzzleDiffProps> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  // Sorting into baskets state
  const [sortedCardIds, setSortedCardIds] = useState<string[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [wiggleId, setWiggleId] = useState<string | null>(null);

  // Word puzzle state
  const [solvedWord, setSolvedWord] = useState(false);

  // Spot difference state
  const [foundDiffIds, setFoundDiffIds] = useState<string[]>([]);

  if (task.kind === 'sort_baskets') {
    const remainingCards = task.cards.filter((c) => !sortedCardIds.includes(c.id));

    const tryPlaceCard = (cardId: string, basketUpper: string) => {
      const card = task.cards.find((c) => c.id === cardId);
      if (!card) return;
      playPopSound(soundEnabled);
      if (card.letter.upper === basketUpper) {
        const next = [...sortedCardIds, cardId];
        setSortedCardIds(next);
        setSelectedCardId(null);
        if (next.length === task.cards.length) {
          setTimeout(() => onCorrect(basketUpper), 380);
        }
      } else {
        setWiggleId(basketUpper);
        setTimeout(() => setWiggleId(null), 450);
        onWrong(card.letter.upper);
      }
    };

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <p className="text-center text-base font-medium text-slate-600">
          Potiahni obrázok do správneho košíka (alebo ťukni na obrázok a potom na košík).
        </p>

        {/* Cards tray */}
        <div className="flex flex-wrap items-center justify-center gap-4 min-h-[120px] bg-white/80 rounded-3xl border-2 border-amber-200 p-4">
          {remainingCards.length === 0 ? (
            <span className="font-display text-xl font-bold text-emerald-700">
              Všetky obrázky sú v košíkoch!
            </span>
          ) : (
            remainingCards.map((card) => {
              const isSelected = selectedCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', card.id)}
                  onClick={() => {
                    playPopSound(soundEnabled);
                    setSelectedCardId(card.id);
                    speakSlovak(card.letter.word, speechEnabled);
                  }}
                  className={`p-3 rounded-2xl border-2 bg-white flex flex-col items-center gap-1 shadow-sm transition-transform cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'border-amber-500 ring-4 ring-amber-200 scale-105'
                      : 'border-slate-200 hover:border-amber-400'
                  }`}
                >
                  <ItemArtwork id={card.letter.artworkId} className="w-16 h-16" />
                  <span className="text-xs font-bold text-slate-700">{card.letter.word}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Two Baskets */}
        <div className="grid grid-cols-2 gap-6">
          {task.baskets.map((basket) => {
            const countInBasket = sortedCardIds.filter((id) => {
              const c = task.cards.find((x) => x.id === id);
              return c?.letter.upper === basket.upper;
            }).length;

            const activeCard = remainingCards.find((c) => c.id === selectedCardId);
            const hintMatch = hintLevel >= 1 && activeCard?.letter.upper === basket.upper;

            return (
              <button
                key={basket.upper}
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const cid = e.dataTransfer.getData('text/plain');
                  if (cid) tryPlaceCard(cid, basket.upper);
                }}
                onClick={() => {
                  const targetCardId = selectedCardId || remainingCards[0]?.id;
                  if (targetCardId) {
                    tryPlaceCard(targetCardId, basket.upper);
                  }
                }}
                className={`min-h-[140px] rounded-3xl border-4 border-dashed p-5 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer ${
                  hintMatch
                    ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-200'
                    : 'bg-teal-50/70 border-teal-300 hover:bg-teal-50'
                } ${wiggleId === basket.upper ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                <span className="font-display text-4xl font-bold text-teal-950">
                  Košík {basket.upper}
                </span>
                <span className="text-sm font-semibold text-teal-700 tabular-nums">
                  V košíku: {countInBasket}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (task.kind === 'word_puzzle') {
    const chars = tokenizeSlovakWord(task.target.puzzleWord);
    const missingChar = chars[task.target.puzzleMissingIndex] || chars[0];

    const handlePickPiece = (ch: string) => {
      if (solvedWord) return;
      playPopSound(soundEnabled);
      if (ch === missingChar) {
        setSolvedWord(true);
        speakSlovak(task.target.puzzleWord.toLowerCase(), speechEnabled);
        setTimeout(() => onCorrect(task.target.upper), 550);
      } else {
        setWiggleId(ch);
        setTimeout(() => setWiggleId(null), 450);
        onWrong(task.target.upper);
      }
    };

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <div className="w-28 h-28 rounded-3xl bg-white border-2 border-teal-200 flex items-center justify-center p-3 shadow-sm">
            <ItemArtwork id={task.target.artworkId} className="w-24 h-24" />
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const ch = e.dataTransfer.getData('text/plain');
              if (ch) handlePickPiece(ch);
            }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {chars.map((ch, idx) => {
              const isSlot = idx === task.target.puzzleMissingIndex;
              return (
                <div
                  key={idx}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 font-display text-4xl font-bold flex items-center justify-center ${
                    isSlot && !solvedWord
                      ? 'bg-amber-100 border-amber-400 border-dashed text-amber-800'
                      : isSlot && solvedWord
                        ? 'bg-emerald-500 border-emerald-600 text-white'
                        : 'bg-white border-teal-200 text-slate-900 shadow-sm'
                  }`}
                >
                  {isSlot && !solvedWord ? '?' : ch}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {task.options.map((ch) => {
            const isTarget = ch === missingChar;
            return (
              <button
                key={ch}
                type="button"
                draggable={!solvedWord}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', ch)}
                onClick={() => handlePickPiece(ch)}
                className={`min-w-[88px] min-h-[84px] px-5 py-3 rounded-2xl border-2 bg-white hover:bg-teal-50 font-display text-4xl font-bold text-slate-900 flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-grab active:cursor-grabbing ${
                  hintLevel >= 1 && isTarget ? 'border-amber-500 ring-4 ring-amber-200' : 'border-teal-300'
                } ${wiggleId === ch ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                <Puzzle className="w-5 h-5 text-teal-600" />
                <span>{ch}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // spot_difference
  const handleSlotTap = (slotId: string, isDifferent: boolean) => {
    if (foundDiffIds.includes(slotId)) return;
    playPopSound(soundEnabled);
    if (isDifferent) {
      const next = [...foundDiffIds, slotId];
      setFoundDiffIds(next);
      if (next.length === task.diffCount) {
        setTimeout(() => onCorrect(), 400);
      }
    } else {
      setWiggleId(slotId);
      setTimeout(() => setWiggleId(null), 450);
      onWrong();
    }
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <p className="text-center text-base font-bold text-slate-700 tabular-nums">
        Nájdené rozdiely: {foundDiffIds.length} z {task.diffCount}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Reference Map */}
        <div className="bg-amber-50/70 rounded-3xl border-2 border-amber-200 p-4 space-y-3">
          <h4 className="font-display text-lg font-bold text-center text-amber-950">
            Pôvodná mapa
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {task.slots.map((slot) => (
              <div
                key={slot.id}
                className="h-24 rounded-2xl bg-white border border-amber-200 flex items-center justify-center p-2"
              >
                <ItemArtwork id={slot.leftArtwork} className="w-16 h-16" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive Map */}
        <div className="bg-sky-50/70 rounded-3xl border-2 border-sky-200 p-4 space-y-3">
          <h4 className="font-display text-lg font-bold text-center text-sky-950">
            Ťukni na rozdiely tu
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {task.slots.map((slot) => {
              const found = foundDiffIds.includes(slot.id);
              const showHint = hintLevel >= 1 && slot.isDifferent && !found;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleSlotTap(slot.id, slot.isDifferent)}
                  className={`h-24 rounded-2xl border-2 flex items-center justify-center p-2 relative transition-transform active:scale-95 cursor-pointer ${
                    found
                      ? 'bg-emerald-50 border-emerald-500'
                      : showHint
                        ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-200'
                        : 'bg-white border-sky-200 hover:border-sky-400'
                  } ${wiggleId === slot.id ? 'animate-wiggle-soft bg-amber-50' : ''}`}
                >
                  <ItemArtwork id={slot.rightArtwork} className="w-16 h-16" />
                  {found && (
                    <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
