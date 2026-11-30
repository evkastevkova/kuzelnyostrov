import React, { useMemo, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { DifficultyLevel, SlovakLetterEntry } from '../../../types/game';
import { playPopSound, speakLetterNameAndWord } from '../../../utils/audio';

export interface ForestGame5Task {
  gameId: 'build_letter';
  target: SlovakLetterEntry;
  partsCount: 2 | 3 | 4;
}

interface Props {
  task: ForestGame5Task;
  difficulty: DifficultyLevel;
  hintLevel: number;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onCorrect: (letterUpper: string) => void;
  onWrong: (letterUpper: string) => void;
}

interface ClipRegion {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

function getRegions(partsCount: 2 | 3 | 4): ClipRegion[] {
  if (partsCount === 2) {
    return [
      { id: 'top', label: 'Horná časť', x: 0, y: 0, w: 120, h: 60 },
      { id: 'bottom', label: 'Dolná časť', x: 0, y: 60, w: 120, h: 60 },
    ];
  }
  if (partsCount === 3) {
    return [
      { id: 'top', label: 'Horný pás', x: 0, y: 0, w: 120, h: 40 },
      { id: 'mid', label: 'Stredný pás', x: 0, y: 40, w: 120, h: 40 },
      { id: 'bot', label: 'Dolný pás', x: 0, y: 80, w: 120, h: 40 },
    ];
  }
  return [
    { id: 'tl', label: 'Vľavo hore', x: 0, y: 0, w: 60, h: 60 },
    { id: 'tr', label: 'Vpravo hore', x: 60, y: 0, w: 60, h: 60 },
    { id: 'bl', label: 'Vľavo dole', x: 0, y: 60, w: 60, h: 60 },
    { id: 'br', label: 'Vpravo dole', x: 60, y: 60, w: 60, h: 60 },
  ];
}

export const ForestGame5BuildLetter: React.FC<Props> = ({
  task,
  hintLevel,
  soundEnabled,
  speechEnabled,
  onCorrect,
  onWrong,
}) => {
  const regions = useMemo(() => getRegions(task.partsCount), [task.partsCount]);
  const shuffledTray = useMemo(() => {
    const copy = [...regions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 3 + 1) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.length > 1 && copy.every((r, idx) => r.id === regions[idx].id)) {
      [copy[0], copy[1]] = [copy[1], copy[0]];
    }
    return copy;
  }, [regions]);

  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [wiggleSlot, setWiggleSlot] = useState<string | null>(null);

  const fontSize = task.target.upper.length > 1 ? 66 : 92;

  const tryPlace = (pieceId: string, slotId: string) => {
    if (placedIds.includes(slotId)) return;
    playPopSound(soundEnabled);

    if (pieceId === slotId) {
      const next = [...placedIds, slotId];
      setPlacedIds(next);
      setSelectedPieceId(null);
      if (next.length === regions.length) {
        speakLetterNameAndWord(
          task.target.letterName,
          task.target.hlaska,
          task.target.word,
          speechEnabled
        );
        window.setTimeout(() => onCorrect(task.target.upper), 500);
      }
    } else {
      setWiggleSlot(slotId);
      window.setTimeout(() => setWiggleSlot(null), 450);
      onWrong(task.target.upper);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-medium text-slate-700">
          Poskladaj písmeno <strong>{task.target.upper}</strong> z jeho {task.partsCount} skutočných častí (potiahni alebo ťukni).
        </p>
        <button
          type="button"
          onClick={() =>
            speakLetterNameAndWord(
              task.target.letterName,
              task.target.hlaska,
              task.target.word,
              true
            )
          }
          className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-100 hover:bg-teal-200 text-teal-950 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span>Písmeno {task.target.upper}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Target Outline Assembly Board */}
        <div className="bg-teal-50/60 border-3 border-teal-200 rounded-3xl p-6 flex flex-col items-center gap-3">
          <span className="font-display text-lg font-bold text-teal-900">
            Sem poskladaj písmeno {task.target.upper}
          </span>

          <div
            className={`relative w-[220px] h-[220px] bg-white rounded-3xl border-2 border-teal-300 shadow-inner grid ${
              task.partsCount === 2
                ? 'grid-rows-2'
                : task.partsCount === 3
                  ? 'grid-rows-3'
                  : 'grid-cols-2 grid-rows-2'
            } overflow-hidden`}
          >
            {regions.map((region) => {
              const isPlaced = placedIds.includes(region.id);
              const isHint = hintLevel >= 1 && selectedPieceId === region.id && !isPlaced;
              return (
                <button
                  key={region.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('text/plain');
                    if (draggedId) tryPlace(draggedId, region.id);
                  }}
                  onClick={() => {
                    if (selectedPieceId) {
                      tryPlace(selectedPieceId, region.id);
                    }
                  }}
                  className={`relative border border-dashed border-teal-300 flex items-center justify-center transition-colors cursor-pointer ${
                    isPlaced
                      ? 'bg-emerald-50/40'
                      : isHint
                        ? 'bg-amber-100 ring-2 ring-inset ring-amber-400'
                        : 'hover:bg-teal-50/40'
                  } ${wiggleSlot === region.id ? 'animate-wiggle-soft bg-amber-100' : ''}`}
                >
                  <svg
                    viewBox={`${region.x} ${region.y} ${region.w} ${region.h}`}
                    className="w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <text
                      x="60"
                      y="86"
                      textAnchor="middle"
                      fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                      fontSize={fontSize}
                      fill={isPlaced ? '#047857' : '#CBD5E1'}
                      opacity={isPlaced ? 1 : 0.45}
                    >
                      {task.target.upper}
                    </text>
                  </svg>
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Letter Geometry Pieces Tray */}
        <div className="bg-amber-50/70 border-2 border-amber-200 rounded-3xl p-5 space-y-3">
          <p className="font-display text-lg font-bold text-amber-950 text-center">
            Časti písmena
          </p>
          <div className="grid grid-cols-2 gap-3">
            {shuffledTray.map((piece) => {
              const isUsed = placedIds.includes(piece.id);
              const isSelected = selectedPieceId === piece.id;
              return (
                <button
                  key={piece.id}
                  type="button"
                  disabled={isUsed}
                  draggable={!isUsed}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', piece.id);
                    setSelectedPieceId(piece.id);
                  }}
                  onClick={() => {
                    if (isUsed) return;
                    playPopSound(soundEnabled);
                    setSelectedPieceId(piece.id);
                  }}
                  className={`h-24 rounded-2xl border-2 p-2 flex items-center justify-center transition-transform cursor-grab active:cursor-grabbing relative ${
                    isUsed
                      ? 'bg-emerald-100 border-emerald-300 opacity-50 cursor-default'
                      : isSelected
                        ? 'bg-amber-200 border-amber-600 scale-105 shadow-md'
                        : 'bg-white border-amber-300 hover:border-amber-500 shadow-xs'
                  }`}
                >
                  <svg
                    viewBox={`${piece.x} ${piece.y} ${piece.w} ${piece.h}`}
                    className="w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <text
                      x="60"
                      y="86"
                      textAnchor="middle"
                      fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                      fontSize={fontSize}
                      fill="#0F766E"
                    >
                      {task.target.upper}
                    </text>
                  </svg>
                  {isUsed && <Check className="w-5 h-5 text-emerald-700 absolute top-1.5 right-1.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
