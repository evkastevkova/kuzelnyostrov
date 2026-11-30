import React, { useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { GameTask } from '../../utils/taskGenerator';
import { playPopSound, speakSlovak } from '../../utils/audio';

interface ChoiceProps {
  task: Extract<GameTask, { kind: 'find_letter' | 'spot_same_letters' | 'monster_sound_choice' }>;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (targetLetter?: string) => void;
  onWrong: (targetLetter?: string) => void;
}

export const ChoiceAndSoundTasks: React.FC<ChoiceProps> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [wigglingId, setWigglingId] = useState<string | null>(null);

  if (task.kind === 'find_letter') {
    const visibleOptions =
      hintLevel >= 2 && task.options.length > 2
        ? task.options.filter((o, idx) => o.upper === task.target.upper || idx === 0 || idx === 1).slice(0, 2)
        : task.options;

    return (
      <div className="space-y-6">
        <div className="flex flex-col items-center gap-3">
          {task.mode !== 'sound_only' ? (
            <div className="w-24 h-24 rounded-3xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center shadow-sm">
              <span className="font-display text-5xl font-bold text-emerald-900">
                {task.target.upper}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => speakSlovak(`Hláska ${task.target.hlaska}`, speechEnabled)}
              className="min-h-[64px] px-6 py-4 rounded-3xl bg-emerald-100 hover:bg-emerald-200 border-2 border-emerald-300 text-emerald-900 font-display font-bold text-xl flex items-center gap-3 transition-transform active:scale-95 cursor-pointer"
            >
              <Volume2 className="w-7 h-7" />
              <span>Počúvaj hlásku znova</span>
            </button>
          )}
          {hintLevel >= 1 && (
            <p className="text-base font-semibold text-amber-800 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200">
              Nápoveda: Písmenko sa začína v slove „{task.target.word}“
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {visibleOptions.map((opt) => {
            const isTarget = opt.upper === task.target.upper;
            const showHintGlow = hintLevel >= 1 && isTarget;
            return (
              <button
                key={opt.upper}
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  if (isTarget) {
                    onCorrect(task.target.upper);
                  } else {
                    setWigglingId(opt.upper);
                    setTimeout(() => setWigglingId(null), 450);
                    onWrong(task.target.upper);
                  }
                }}
                className={`min-h-[112px] rounded-3xl border-2 bg-white hover:bg-emerald-50 flex flex-col items-center justify-center gap-1 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                  showHintGlow ? 'border-amber-400 ring-4 ring-amber-200' : 'border-emerald-200'
                } ${wigglingId === opt.upper ? 'animate-wiggle-soft bg-amber-50' : ''}`}
              >
                <span className="font-display text-5xl font-bold text-slate-900">
                  {task.mode === 'lower' ? opt.lower : opt.upper}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  {opt.lower}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (task.kind === 'monster_sound_choice') {
    const visibleOptions =
      hintLevel >= 2 && task.options.length > 2
        ? task.options.filter((o, idx) => o.upper === task.target.upper || idx === 0).slice(0, 2)
        : task.options;

    return (
      <div className="space-y-6">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => speakSlovak(`Bubko spieva hlásku ${task.target.hlaska}`, speechEnabled)}
            className="min-h-[60px] px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-lg flex items-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-6 h-6" />
            <span>Prehrať hlásku znova</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 py-2">
          {visibleOptions.map((opt, idx) => {
            const isTarget = opt.upper === task.target.upper;
            const bubbleColors = [
              'bg-sky-100 border-sky-300 text-sky-950',
              'bg-teal-100 border-teal-300 text-teal-950',
              'bg-amber-100 border-amber-300 text-amber-950',
              'bg-rose-100 border-rose-300 text-rose-950',
            ];
            return (
              <button
                key={opt.upper}
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  if (isTarget) {
                    onCorrect(task.target.upper);
                  } else {
                    setWigglingId(opt.upper);
                    setTimeout(() => setWigglingId(null), 450);
                    onWrong(task.target.upper);
                  }
                }}
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 flex flex-col items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer animate-float-slow ${
                  bubbleColors[idx % bubbleColors.length]
                } ${hintLevel >= 1 && isTarget ? 'ring-4 ring-amber-400' : ''} ${
                  wigglingId === opt.upper ? 'animate-wiggle-soft' : ''
                }`}
                style={{ animationDelay: `${idx * 0.25}s` }}
              >
                <span className="font-display text-4xl sm:text-5xl font-bold">{opt.upper}</span>
                <span className="text-sm font-bold opacity-75">{opt.lower}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // spot_same_letters
  const targetTileIds = task.tiles.filter((t) => t.isTarget).map((t) => t.id);

  const handleTileTap = (tile: { id: string; char: string; isTarget: boolean }) => {
    if (selectedIds.includes(tile.id)) return;
    playPopSound(soundEnabled);

    if (tile.isTarget) {
      const next = [...selectedIds, tile.id];
      setSelectedIds(next);
      if (next.length === targetTileIds.length) {
        setTimeout(() => onCorrect(task.target.upper), 320);
      }
    } else {
      setWigglingId(tile.id);
      setTimeout(() => setWigglingId(null), 450);
      onWrong(task.target.upper);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center gap-4">
        <div className="px-6 py-3 rounded-2xl bg-emerald-100 border-2 border-emerald-300 font-display text-3xl font-bold text-emerald-950">
          Hľadáme: {task.target.upper} / {task.target.lower}
        </div>
        <span className="text-base font-bold text-slate-600 tabular-nums">
          Nájdené: {selectedIds.length} z {targetTileIds.length}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
        {task.tiles.map((tile) => {
          const found = selectedIds.includes(tile.id);
          const hintHighlight = hintLevel >= 1 && tile.isTarget && !found;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileTap(tile)}
              className={`min-h-[88px] rounded-2xl border-2 font-display text-4xl font-bold flex items-center justify-center relative transition-transform active:scale-95 cursor-pointer ${
                found
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-sm'
                  : hintHighlight
                    ? 'bg-amber-50 border-amber-400 text-slate-900 ring-2 ring-amber-300'
                    : 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900'
              } ${wigglingId === tile.id ? 'animate-wiggle-soft bg-amber-50' : ''}`}
            >
              <span>{tile.char}</span>
              {found && <Check className="w-5 h-5 absolute top-2 right-2 text-white" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
