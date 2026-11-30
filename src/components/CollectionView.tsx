import React from 'react';
import { Award, CheckCircle2, Gem, Lock, Star, Volume2 } from 'lucide-react';
import { ANIMAL_FRIENDS, BADGES, DRAGON_ACCESSORIES } from '../data/curriculum';
import { GameProgress } from '../types/game';
import { speakSlovak } from '../utils/audio';
import { DragonCompanion, ItemArtwork } from './ItemArtwork';

interface CollectionViewProps {
  progress: GameProgress;
}

export const CollectionView: React.FC<CollectionViewProps> = ({ progress }) => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10">
      {/* Summary Header */}
      <section className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Moji kamaráti, dráčik a odznaky
          </h1>
          <p className="text-base text-slate-600">
            Zbieraj hviezdičky za každú hru a odomykaj zvieratká, doplnky pre dráčika Iskierku aj odznaky.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3 text-center">
            <div className="flex items-center justify-center gap-1.5 font-display text-2xl font-bold text-amber-900 tabular-nums">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
              <span>{progress.stars}</span>
            </div>
            <p className="text-xs font-bold text-amber-800">Hviezdičky</p>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-2xl px-5 py-3 text-center">
            <div className="flex items-center justify-center gap-1.5 font-display text-2xl font-bold text-sky-900 tabular-nums">
              <Gem className="w-6 h-6 text-sky-500 fill-sky-400" />
              <span>{progress.diamonds}</span>
            </div>
            <p className="text-xs font-bold text-sky-800">Diamanty</p>
          </div>
        </div>
      </section>

      {/* Dráčik Iskierka a jeho doplnky */}
      <section className="bg-white rounded-3xl border-2 border-emerald-200 p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 flex flex-col items-center text-center gap-3 bg-emerald-50/70 rounded-3xl p-5 border border-emerald-200">
          <DragonCompanion accessories={progress.unlockedAccessories} className="w-44 h-36" />
          <div>
            <h2 className="font-display text-2xl font-bold text-emerald-950">Dráčik Iskierka</h2>
            <p className="text-sm text-emerald-800 tabular-nums">
              Odomknuté doplnky: {progress.unlockedAccessories.length} z {DRAGON_ACCESSORIES.length}
            </p>
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DRAGON_ACCESSORIES.map((acc) => {
            const unlocked =
              progress.stars >= acc.unlockStars || progress.unlockedAccessories.includes(acc.id);
            return (
              <div
                key={acc.id}
                className={`rounded-2xl border-2 p-4 flex items-start justify-between gap-3 ${
                  unlocked
                    ? 'bg-amber-50/60 border-amber-300 text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <div className="space-y-1">
                  <p className="font-display font-bold text-base">{acc.name}</p>
                  <p className="text-xs">{acc.description}</p>
                  {!unlocked && (
                    <p className="text-xs font-bold text-amber-700 tabular-nums">
                      Pri {acc.unlockStars} hviezdičkách
                    </p>
                  )}
                </div>
                {unlocked ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Zvieratká */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Zvieratká na ostrove ({progress.unlockedAnimals.length} z {ANIMAL_FRIENDS.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ANIMAL_FRIENDS.map((animal) => {
            const unlocked = progress.unlockedAnimals.includes(animal.id);
            return (
              <div
                key={animal.id}
                className={`rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-3 ${
                  unlocked
                    ? 'bg-white border-amber-200 shadow-sm'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div
                  className={`w-24 h-24 rounded-2xl flex items-center justify-center border ${
                    unlocked
                      ? 'bg-amber-50 border-amber-200'
                      : 'bg-slate-100 border-slate-200 grayscale'
                  }`}
                >
                  <ItemArtwork id={animal.artworkId} className="w-20 h-20" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-slate-900">{animal.name}</h3>
                  <p className="text-sm text-slate-600">{animal.description}</p>
                </div>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() =>
                      speakSlovak(
                        `${animal.name}. ${animal.description}`,
                        progress.settings.speechEnabled
                      )
                    }
                    className="mt-auto min-h-[42px] px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Vypočuť</span>
                  </button>
                ) : (
                  <div className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-slate-500 tabular-nums">
                    <Lock className="w-4 h-4" />
                    <span>Pri {animal.unlockStars} hviezdičkách</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Odznaky (bez rebríčkov a porovnávania detí) */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Zbierka odznakov ({progress.unlockedBadges.length} z {BADGES.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-3xl border-2 p-5 flex items-start gap-4 ${
                  unlocked ? `${badge.color} shadow-xs` : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-white/90 shadow-xs' : 'bg-slate-200/70'
                  }`}
                >
                  {unlocked ? <Award className="w-8 h-8 text-amber-600" /> : <Lock className="w-6 h-6" />}
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold">{badge.title}</h3>
                  <p className="text-sm opacity-90">
                    {unlocked ? badge.description : badge.conditionText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
