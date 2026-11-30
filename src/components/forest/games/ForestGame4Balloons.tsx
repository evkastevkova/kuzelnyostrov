import React, { useEffect, useState } from 'react';
import { Pause, Play, Sparkles, Volume2 } from 'lucide-react';
import { SlovakLetterEntry } from '../../../types/game';
import { playBalloonPopSound, playPopSound, speakLetterSound } from '../../../utils/audio';

export interface BalloonItem {
  id: string;
  char: string;
  isTarget: boolean;
  color: string;
}

export interface ForestGame4Task {
  gameId: 'balloons';
  target: SlovakLetterEntry;
  balloons: BalloonItem[];
}

interface Props {
  task: ForestGame4Task;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

export const ForestGame4Balloons: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [burstingId, setBurstingId] = useState<string | null>(null);
  const [speedMode, setSpeedMode] = useState<'slow' | 'very_slow' | 'paused'>('slow');
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (speedMode === 'paused') return;
    const intervalMs = speedMode === 'very_slow' ? 2200 : 1300;
    const timer = window.setInterval(() => {
      setPhase((p) => p + 1);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [speedMode]);

  const totalTargets = task.balloons.filter((b) => b.isTarget).length;
  const poppedTargets = poppedIds.length;

  const handlePopBalloon = (b: BalloonItem) => {
    if (poppedIds.includes(b.id) || burstingId === b.id) return;

    if (b.isTarget) {
      playBalloonPopSound(soundEnabled);
      setBurstingId(b.id);
      const next = [...poppedIds, b.id];
      window.setTimeout(() => {
        setPoppedIds(next);
        setBurstingId(null);
        if (next.length === totalTargets) {
          onCorrect(task.target.upper);
        }
      }, 280);
    } else {
      playPopSound(soundEnabled);
      onWrong(task.target.upper);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => speakLetterSound(`Praskni balónik s hláskou ${task.target.hlaska}.`, true)}
            className="min-h-[48px] px-4 py-2 rounded-2xl bg-rose-100 hover:bg-rose-200 border border-rose-300 text-rose-950 font-display font-bold text-base flex items-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            <span>Hláska {task.target.upper}</span>
          </button>
          <span className="text-base font-bold text-slate-700 tabular-nums">
            Prasknuté: {poppedTargets} / {totalTargets}
          </span>
        </div>

        {/* Rýchlosť pohybu alebo vypnutie pohybu (bez stresu) */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {(
            [
              { id: 'slow', label: 'Pomaly' },
              { id: 'very_slow', label: 'Veľmi pomaly' },
              { id: 'paused', label: 'Zastaviť pohyb' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSpeedMode(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1 cursor-pointer ${
                speedMode === opt.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.id === 'paused' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Forest Sky Canvas */}
      <div className="relative h-80 sm:h-96 rounded-3xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 border-2 border-sky-300 overflow-hidden p-4">
        {task.balloons.map((b, idx) => {
          const isPopped = poppedIds.includes(b.id);
          const isBursting = burstingId === b.id;
          if (isPopped) return null;

          const colCount = Math.min(task.balloons.length, 4);
          const xBase = 10 + ((idx % colCount) * 22 + ((phase + idx) % 2) * 5);
          const yBase = 12 + (Math.floor(idx / colCount) * 38 + ((phase + idx) % 3) * 7);

          return (
            <button
              key={b.id}
              type="button"
              onClick={() => handlePopBalloon(b)}
              style={{
                left: `${Math.min(xBase, 78)}%`,
                top: `${Math.min(yBase, 64)}%`,
                transition:
                  speedMode === 'paused'
                    ? 'transform 0.2s'
                    : `left ${speedMode === 'very_slow' ? '2.1s' : '1.25s'} ease-in-out, top ${speedMode === 'very_slow' ? '2.1s' : '1.25s'} ease-in-out, transform 0.2s`,
              }}
              className={`absolute flex flex-col items-center cursor-pointer focus-visible:outline-none ${
                isBursting ? 'scale-125 opacity-0' : 'hover:scale-105 active:scale-95'
              }`}
            >
              <div
                style={{ backgroundColor: b.color }}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-[50%_50%_46%_46%] border-3 border-white shadow-md flex items-center justify-center relative ${
                  hintLevel >= 1 && b.isTarget ? 'ring-4 ring-amber-400' : ''
                }`}
              >
                <span className="font-display text-3xl sm:text-4xl font-bold text-white drop-shadow-xs">
                  {b.char}
                </span>
                {isBursting && (
                  <Sparkles className="w-8 h-8 text-amber-200 absolute -top-2 -right-2" />
                )}
              </div>
              <div className="w-0.5 h-8 bg-slate-500/70" />
            </button>
          );
        })}

        {speechEnabled && poppedTargets > 0 && poppedTargets < totalTargets && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-1.5 rounded-full text-sm font-bold text-emerald-800 shadow-xs">
            Super! Ešte {totalTargets - poppedTargets}!
          </div>
        )}
      </div>
    </div>
  );
};
