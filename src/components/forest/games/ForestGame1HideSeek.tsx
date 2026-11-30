import React, { useState } from 'react';
import { HelpCircle, Volume2 } from 'lucide-react';
import { SlovakLetterEntry } from '../../../types/game';
import { playPopSound, speakLetterSound, speakSlovak } from '../../../utils/audio';
import { ItemArtwork } from '../../ItemArtwork';

export interface ForestGame1Task {
  gameId: 'hide_seek';
  target: SlovakLetterEntry;
  options: SlovakLetterEntry[];
  showLowercaseAlso: boolean;
}

interface Props {
  task: ForestGame1Task;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onHintUsed: () => void;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

export const ForestGame1HideSeek: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onHintUsed,
  onCorrect,
  onWrong,
}) => {
  const [wiggleUpper, setWiggleUpper] = useState<string | null>(null);
  const [found, setFound] = useState(false);

  const visibleOptions =
    hintLevel >= 2 && task.options.length > 2
      ? task.options.filter((o, idx) => o.upper === task.target.upper || idx === 0).slice(0, 2)
      : task.options;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() =>
            speakSlovak(
              `Nájdi písmeno ${task.target.letterName}. Hláska ${task.target.hlaska}.`,
              true
            )
          }
          className="min-h-[52px] px-5 py-2.5 rounded-2xl bg-emerald-100 hover:bg-emerald-200 border-2 border-emerald-300 text-emerald-950 font-display font-bold text-lg flex items-center gap-2 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Zopakovať zadanie</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onHintUsed();
            speakLetterSound(
              `Hláska ${task.target.hlaska}, ako ${task.target.word}.`,
              speechEnabled
            );
          }}
          className="min-h-[52px] px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-semibold text-base flex items-center gap-2 cursor-pointer"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Nápoveda</span>
        </button>
      </div>

      {hintLevel >= 1 && (
        <p className="text-center text-base font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2 max-w-md mx-auto">
          Nápoveda: Písmeno {task.target.upper} je v slove „{task.target.word}“.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
        {visibleOptions.map((opt, idx) => {
          const isTarget = opt.upper === task.target.upper;
          const cardBg =
            idx % 3 === 0
              ? 'bg-rose-50 border-rose-300 hover:bg-rose-100'
              : idx % 3 === 1
                ? 'bg-amber-50 border-amber-300 hover:bg-amber-100'
                : 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100';

          return (
            <button
              key={opt.upper}
              type="button"
              disabled={found}
              onClick={() => {
                playPopSound(soundEnabled);
                if (isTarget) {
                  setFound(true);
                  onCorrect(task.target.upper);
                } else {
                  setWiggleUpper(opt.upper);
                  window.setTimeout(() => setWiggleUpper(null), 450);
                  onWrong(task.target.upper);
                }
              }}
              className={`min-h-[156px] sm:min-h-[172px] rounded-3xl border-3 p-4 flex flex-col items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                found && isTarget
                  ? 'bg-emerald-500 border-emerald-600 text-white scale-105'
                  : hintLevel >= 1 && isTarget
                    ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-200 text-slate-900'
                    : `${cardBg} text-slate-900`
              } ${wiggleUpper === opt.upper ? 'animate-wiggle-soft' : ''}`}
            >
              {opt.canStartWord && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/95 border border-black/10 flex items-center justify-center p-1 shadow-xs">
                  <ItemArtwork id={opt.artworkId} className="w-14 h-14 sm:w-16 sm:h-16" />
                </div>
              )}

              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl sm:text-6xl font-bold leading-none">
                  {opt.upper}
                </span>
                {task.showLowercaseAlso && (
                  <span className="font-display text-3xl font-bold opacity-80 leading-none">
                    {opt.lower}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
