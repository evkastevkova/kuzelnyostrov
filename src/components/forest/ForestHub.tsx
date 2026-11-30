import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Home,
  Lock,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  DIFFICULTY_INFO,
  DRAGON_ACCESSORIES,
  FOREST_GAMES,
  FOREST_ZONES,
  WORLD_IMAGES,
} from '../../data/curriculum';
import { SLOVAK_ALPHABET_46, findSlovakLetter } from '../../data/slovakAlphabet';
import { ForestGameId, GameProgress } from '../../types/game';
import { speakLetterNameAndWord, speakSlovak } from '../../utils/audio';
import { DragonCompanion, ItemArtwork } from '../ItemArtwork';
import { AlphabetExplorerModal } from './AlphabetExplorerModal';

interface ForestHubProps {
  progress: GameProgress;
  onBackToMap: () => void;
  onStartAdventure: (focusLetter?: string) => void;
  onStartMiniGame: (gameId: ForestGameId, focusLetter?: string) => void;
}

export const ForestHub: React.FC<ForestHubProps> = ({
  progress,
  onBackToMap,
  onStartAdventure,
  onStartMiniGame,
}) => {
  const [showAlphabetModal, setShowAlphabetModal] = useState(false);

  const masteredCount = Object.values(progress.letterStats).filter((s) => s.mastered).length;
  const activeLettersPool = SLOVAK_ALPHABET_46.filter((l) =>
    progress.settings.enabledLetters.includes(l.upper)
  );
  const nextUnmastered =
    activeLettersPool.find((l) => !progress.letterStats[l.upper]?.mastered) ||
    findSlovakLetter(progress.lastPracticedLetter || 'A') ||
    SLOVAK_ALPHABET_46[0];

  // Ukážkové písmená rozmiestnené na stromoch, hubách a kameňoch v lese
  const sceneryLetters = activeLettersPool.slice(0, 8);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Bar Back Button + Level Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMap}
          className="min-h-[48px] px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-emerald-200 text-slate-800 font-semibold text-base flex items-center gap-2 shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Späť na mapu ostrova</span>
        </button>

        <div className="flex items-center gap-4 text-sm sm:text-base font-bold text-emerald-900">
          <span>{DIFFICULTY_INFO[progress.settings.difficulty].name}</span>
          <span className="text-emerald-300" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">Zvládnuté písmená: {masteredCount} / 46</span>
        </div>
      </div>

      {/* Hero Rozprávkový Les Header + Zvierací sprievodca + Dráčik */}
      <section className="relative rounded-3xl overflow-hidden border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-amber-50/70 to-sky-50 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Forest Backdrop & Interactive Nature Letters (Stromy, Huby, Kamene) */}
          <div className="lg:col-span-5 relative min-h-[260px] overflow-hidden">
            <img
              src={WORLD_IMAGES.forest}
              alt="Rozprávkový Les písmeniek"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-emerald-950/20 to-transparent" />

            {/* Písmená na stromoch, hubách a kameňoch */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-center gap-2">
              {sceneryLetters.map((entry, idx) => {
                const styleType =
                  idx % 3 === 0
                    ? 'bg-emerald-700/95 border-emerald-300 text-white' // strom
                    : idx % 3 === 1
                      ? 'bg-rose-600/95 border-rose-200 text-white' // huba
                      : 'bg-slate-600/95 border-slate-200 text-white'; // kameň
                const natureTitle =
                  idx % 3 === 0 ? 'Na strome' : idx % 3 === 1 ? 'Na hube' : 'Na kameni';

                return (
                  <button
                    key={entry.upper}
                    type="button"
                    title={`${natureTitle}: ${entry.upper} ${entry.lower}`}
                    onClick={() =>
                      speakLetterNameAndWord(
                        entry.letterName,
                        entry.hlaska,
                        entry.word,
                        progress.settings.speechEnabled
                      )
                    }
                    className={`min-w-[52px] min-h-[52px] px-2.5 py-1.5 rounded-2xl border-2 font-display font-bold text-lg shadow-md transition-transform hover:scale-110 active:scale-95 cursor-pointer ${styleType}`}
                  >
                    <span>{entry.upper}</span>
                    <span className="text-sm opacity-90 ml-0.5">{entry.lower}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Title, Guide, Dragon & 3 Big Main Action Buttons */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
                  LES PÍSMENIEK
                </h1>
                <p className="text-base sm:text-lg text-slate-700 max-w-xl">
                  Ahoj! Pomôž Líške Eliške a Dráčikovi Iskierke objaviť všetkých 46 písmen slovenskej abecedy.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-emerald-200 flex items-center justify-center shadow-xs">
                  <ItemArtwork id="liska" className="w-14 h-14" />
                </div>
                <div className="w-28 h-20 rounded-2xl bg-white border-2 border-amber-200 flex items-center justify-center shadow-xs px-1">
                  <DragonCompanion
                    accessories={progress.unlockedAccessories}
                    className="w-24 h-20"
                  />
                </div>
              </div>
            </div>

            {/* 3 Veľké dotykové hlavné tlačidlá */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onStartAdventure()}
                className="min-h-[60px] px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>ZAČAŤ HRU</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAlphabetModal(true)}
                className="min-h-[60px] px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <BookOpen className="w-5 h-5" />
                <span>VYBER SI PÍSMENO</span>
              </button>

              <button
                type="button"
                onClick={() => onStartAdventure(nextUnmastered.upper)}
                className="min-h-[60px] px-5 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>POKRAČOVAŤ V UČENÍ ({nextUnmastered.upper})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  speakSlovak(
                    'Vitaj v Lese písmeniek! Vyber si písmenkový domček alebo stlač Začať hru.',
                    true
                  )
                }
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-900 font-semibold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Vypočuť sprievodcu</span>
              </button>

              <p className="text-xs sm:text-sm font-semibold text-emerald-900">
                Doplnky dráčika: {progress.unlockedAccessories.length} / {DRAGON_ACCESSORIES.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Farebných písmenkových domčekov (6 minihier) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Písmenkové domčeky (6 hier)
          </h2>
          <p className="text-sm font-medium text-slate-600">
            Ťukni na ľubovoľný domček a zahraj si vybranú minihru
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FOREST_GAMES.map((game) => {
            const stat = progress.gameTypeStats[game.id];
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => onStartMiniGame(game.id)}
                className={`text-left rounded-3xl border-2 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm transition-transform hover:-translate-y-0.5 active:scale-98 cursor-pointer ${game.colorClass}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide opacity-80">
                      <Home className="w-4 h-4" />
                      <span>
                        Hra {game.number} · {game.houseName}
                      </span>
                    </span>
                    {stat && stat.correct > 0 && (
                      <span className="text-xs font-bold tabular-nums opacity-75">
                        {stat.correct} správne
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold">{game.title}</h3>
                  <p className="text-sm sm:text-base opacity-85">{game.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/10 font-display font-bold text-base">
                  <span>Otvoriť domček</span>
                  <Play className="w-5 h-5 fill-current" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Odomykateľné časti lesa */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Časti Lesa písmeniek
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FOREST_ZONES.map((zone) => {
            const unlocked =
              progress.settings.unlockAllWorlds ||
              progress.stars >= zone.unlockStars ||
              progress.unlockedForestZones.includes(zone.id);
            return (
              <div
                key={zone.id}
                className={`rounded-2xl border-2 p-4 space-y-1.5 ${
                  unlocked
                    ? 'bg-white border-emerald-300 text-slate-900 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-lg">{zone.name}</h3>
                  {unlocked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-sm">{zone.description}</p>
                {!unlocked && (
                  <p className="text-xs font-bold text-amber-700 tabular-nums">
                    Odomkne sa pri {zone.unlockStars} hviezdičkách
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {showAlphabetModal && (
        <AlphabetExplorerModal
          progress={progress}
          initialLetter={nextUnmastered.upper}
          onPracticeLetter={(letterUpper) => {
            setShowAlphabetModal(false);
            onStartAdventure(letterUpper);
          }}
          onClose={() => setShowAlphabetModal(false)}
        />
      )}
    </main>
  );
};
