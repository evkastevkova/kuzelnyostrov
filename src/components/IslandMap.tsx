import React from 'react';
import { Lock, Play, Star, Volume2 } from 'lucide-react';
import { WORLDS, WORLD_IMAGES } from '../data/curriculum';
import { GameProgress, WorldId } from '../types/game';

interface IslandMapProps {
  progress: GameProgress;
  onSelectWorld: (worldId: WorldId) => void;
  onSpeakWelcome: () => void;
}

const MAP_PINS: Record<WorldId, { top: string; left: string }> = {
  forest: { top: '24%', left: '34%' },
  meadow: { top: '34%', left: '69%' },
  pirate: { top: '65%', left: '61%' },
  monsters: { top: '57%', left: '25%' },
};

export const IslandMap: React.FC<IslandMapProps> = ({
  progress,
  onSelectWorld,
  onSpeakWelcome,
}) => {
  const isUnlocked = (unlockStars: number) =>
    progress.settings.unlockAllWorlds || progress.stars >= unlockStars;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Guide Welcome Row */}
      <section className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-center gap-5 justify-between">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-amber-200 bg-amber-50 shrink-0">
            <img
              src={WORLD_IMAGES.owl}
              alt="Sovička Tánička"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Vitaj na Kúzelnom ostrove!
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
              Vyber si svet na mape a pomôž zvieratkám s písmenkami a číslami. Za každú hru získaš hviezdičky a nových kamarátov.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSpeakWelcome}
          className="min-h-[52px] px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-semibold text-base sm:text-lg flex items-center gap-2.5 shadow-sm transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Vypočuť pozdrav</span>
        </button>
      </section>

      {/* Interactive Storybook Island Map */}
      <section className="relative rounded-3xl overflow-hidden border-2 border-amber-200 shadow-md bg-sky-100">
        <img
          src={WORLD_IMAGES.map}
          alt="Mapa Kúzelného ostrova"
          referrerPolicy="no-referrer"
          className="w-full h-[260px] sm:h-[380px] md:h-[440px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent pointer-events-none" />

        {WORLDS.map((world) => {
          const unlocked = isUnlocked(world.unlockStars);
          const pin = MAP_PINS[world.id];
          return (
            <button
              key={world.id}
              type="button"
              onClick={() => unlocked && onSelectWorld(world.id)}
              disabled={!unlocked}
              style={{ top: pin.top, left: pin.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[48px] px-4 py-2.5 rounded-2xl font-display font-bold text-sm sm:text-base shadow-lg border-2 transition-transform flex items-center gap-2 whitespace-nowrap ${
                unlocked
                  ? 'bg-white/95 hover:bg-white text-slate-900 border-amber-400 hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-slate-800/85 text-slate-200 border-slate-500 cursor-not-allowed'
              }`}
            >
              {unlocked ? (
                <Play className="w-4 h-4 text-amber-600 fill-amber-500 shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-amber-300 shrink-0" />
              )}
              <span>{world.title}</span>
              {!unlocked && (
                <span className="text-xs font-sans text-amber-200">({world.unlockStars}★)</span>
              )}
            </button>
          );
        })}
      </section>

      {/* 4 Large Tactile World Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Vyber si dobrodružstvo
          </h2>
          <p className="text-sm font-medium text-slate-600 tabular-nums">
            Úroveň náročnosti: {progress.settings.difficulty} · Nazbierané hviezdičky: {progress.stars}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORLDS.map((world) => {
            const unlocked = isUnlocked(world.unlockStars);
            const completedCount = progress.roundsCompleted[world.id] || 0;
            const isPreferred = progress.settings.preferredWorld === world.id;

            return (
              <div
                key={world.id}
                className={`rounded-3xl border-2 overflow-hidden bg-white shadow-sm transition-transform flex flex-col ${
                  unlocked ? `${world.accentBorder} hover:-translate-y-0.5` : 'border-slate-200 opacity-85'
                }`}
              >
                <div className="relative h-48 sm:h-52 bg-amber-50 overflow-hidden">
                  <img
                    src={world.image}
                    alt={world.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${!unlocked ? 'grayscale-[45%]' : ''}`}
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-slate-900">
                        {world.title}
                      </h3>
                      <span className="text-sm font-semibold text-slate-500 tabular-nums">
                        {completedCount} hier
                      </span>
                    </div>
                    <p className="text-base text-slate-600">
                      {world.subtitle}
                    </p>
                    {isPreferred && (
                      <p className="text-sm font-semibold text-amber-700">
                        Odporúčané učiteľom
                      </p>
                    )}
                  </div>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectWorld(world.id)}
                      className={`w-full min-h-[54px] px-6 py-3 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-pointer ${world.buttonBg}`}
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>Vstúpiť do sveta</span>
                    </button>
                  ) : (
                    <div className="w-full min-h-[54px] px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-semibold text-base flex items-center justify-center gap-2">
                      <Lock className="w-5 h-5 text-slate-500" />
                      <span className="tabular-nums">
                        Odomkne sa pri {world.unlockStars} hviezdičkách
                      </span>
                      <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
