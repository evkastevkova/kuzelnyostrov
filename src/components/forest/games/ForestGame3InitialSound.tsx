import React, { useState } from 'react';
import { HelpCircle, Volume2 } from 'lucide-react';
import { InitialWordIllustration } from '../../../data/slovakAlphabet';
import { SlovakLetterEntry } from '../../../types/game';
import { playPopSound, speakSlovak } from '../../../utils/audio';
import { ItemArtwork } from '../../ItemArtwork';

export interface ForestGame3Task {
  gameId: 'initial_sound';
  targetLetter: SlovakLetterEntry;
  targetItem: InitialWordIllustration;
  options: InitialWordIllustration[];
}

interface Props {
  task: ForestGame3Task;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onHintUsed: () => void;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

export const ForestGame3InitialSound: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onHintUsed,
  onCorrect,
  onWrong,
}) => {
  const [wiggleWord, setWiggleWord] = useState<string | null>(null);
  const [showWordLabels, setShowWordLabels] = useState(false);

  const visibleOptions =
    hintLevel >= 2 && task.options.length > 2
      ? task.options
          .filter((o, idx) => o.word === task.targetItem.word || idx === 0)
          .slice(0, 2)
      : task.options;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="px-6 py-3 rounded-3xl bg-sky-100 border-2 border-sky-300 font-display text-4xl font-bold text-sky-950">
          {task.targetLetter.upper} / {task.targetLetter.lower}
        </div>

        <button
          type="button"
          onClick={() =>
            speakSlovak(
              `Nájdi obrázok, ktorý sa začína na hlásku ${task.targetLetter.hlaska}.`,
              true
            )
          }
          className="min-h-[56px] px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-lg flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Vypočuť hlásku</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onHintUsed();
            setShowWordLabels(true);
            speakSlovak(
              `Hláska ${task.targetLetter.hlaska}, ako ${task.targetItem.word}.`,
              speechEnabled
            );
          }}
          className="min-h-[56px] px-4 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-semibold text-base flex items-center gap-2 cursor-pointer"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Nápoveda</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {visibleOptions.map((item) => {
          const isTarget = item.letterUpper === task.targetLetter.upper;
          return (
            <button
              key={item.word}
              type="button"
              onClick={() => {
                playPopSound(soundEnabled);
                if (isTarget) {
                  speakSlovak(item.word, speechEnabled);
                  onCorrect(task.targetLetter.upper);
                } else {
                  setWiggleWord(item.word);
                  window.setTimeout(() => setWiggleWord(null), 450);
                  speakSlovak(item.word, speechEnabled);
                  onWrong(task.targetLetter.upper);
                }
              }}
              className={`min-h-[156px] rounded-3xl border-2 bg-white hover:bg-sky-50 p-4 flex flex-col items-center justify-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                hintLevel >= 1 && isTarget
                  ? 'border-amber-500 ring-4 ring-amber-200'
                  : 'border-sky-200'
              } ${wiggleWord === item.word ? 'animate-wiggle-soft bg-amber-50' : ''}`}
            >
              <ItemArtwork id={item.artworkId} className="w-24 h-24" />
              {(showWordLabels || hintLevel >= 1) && (
                <span className="font-display text-lg font-bold text-slate-800">
                  {item.word}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
