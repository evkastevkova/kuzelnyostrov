import React from 'react';
import { Award, Gem, Map, RotateCcw, Sparkles, Star, Trees } from 'lucide-react';
import { ANIMAL_FRIENDS, BADGES, DRAGON_ACCESSORIES, FOREST_ZONES } from '../data/curriculum';
import { ItemArtwork } from './ItemArtwork';

interface CelebrationModalProps {
  worldTitle: string;
  earnedStars: number;
  earnedDiamonds: number;
  roundCorrect: number;
  totalTasks: number;
  newAnimalIds: string[];
  newAccessoryIds?: string[];
  newZoneIds?: string[];
  newBadgeIds: string[];
  onPlayAgain: () => void;
  onBackToMap: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  worldTitle,
  earnedStars,
  earnedDiamonds,
  roundCorrect,
  totalTasks,
  newAnimalIds,
  newAccessoryIds = [],
  newZoneIds = [],
  newBadgeIds,
  onPlayAgain,
  onBackToMap,
}) => {
  const unlockedAnimals = ANIMAL_FRIENDS.filter((a) => newAnimalIds.includes(a.id));
  const unlockedAccessories = DRAGON_ACCESSORIES.filter((a) => newAccessoryIds.includes(a.id));
  const unlockedZones = FOREST_ZONES.filter((z) => newZoneIds.includes(z.id));
  const unlockedBadges = BADGES.filter((b) => newBadgeIds.includes(b.id));

  const hasNewUnlocks =
    unlockedAnimals.length > 0 ||
    unlockedAccessories.length > 0 ||
    unlockedZones.length > 0 ||
    unlockedBadges.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border-4 border-amber-300 max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl space-y-6 text-center animate-gentle-pop">
        <div className="w-20 h-20 rounded-full bg-amber-100 border-2 border-amber-300 mx-auto flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-amber-600" />
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-3xl font-bold text-slate-900">Výborná práca!</h2>
          <p className="text-base sm:text-lg text-slate-600">
            Dokončil si dobrodružstvo vo svete <strong className="text-slate-900">{worldTitle}</strong>.
            Snažil si sa skvele ({roundCorrect} z {totalTasks} na prvý pokus)!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 flex flex-col items-center gap-1">
            <Star className="w-9 h-9 text-amber-500 fill-amber-400" />
            <span className="font-display text-2xl font-bold text-amber-950 tabular-nums">
              +{earnedStars}
            </span>
            <span className="text-sm font-semibold text-amber-800">Hviezdičky</span>
          </div>

          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 flex flex-col items-center gap-1">
            <Gem className="w-9 h-9 text-sky-500 fill-sky-400" />
            <span className="font-display text-2xl font-bold text-sky-950 tabular-nums">
              +{earnedDiamonds}
            </span>
            <span className="text-sm font-semibold text-sky-800">Diamanty</span>
          </div>
        </div>

        {hasNewUnlocks && (
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 space-y-3 text-left">
            {unlockedAnimals.map((animal) => (
              <div key={animal.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                  <ItemArtwork id={animal.artworkId} className="w-10 h-10" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Nový kamarát na ostrove!
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900">{animal.name}</p>
                </div>
              </div>
            ))}

            {unlockedAccessories.map((acc) => (
              <div key={acc.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                  <Sparkles className="w-7 h-7 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Nový doplnok pre dráčika!
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900">{acc.name}</p>
                </div>
              </div>
            ))}

            {unlockedZones.map((zone) => (
              <div key={zone.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                  <Trees className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Nová časť lesa odomknutá!
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900">{zone.name}</p>
                </div>
              </div>
            ))}

            {unlockedBadges.map((badge) => (
              <div key={badge.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                  <Award className="w-7 h-7 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Získal si odznak!
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900">{badge.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 min-h-[54px] px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Hrať znova</span>
          </button>

          <button
            type="button"
            onClick={onBackToMap}
            className="flex-1 min-h-[54px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Map className="w-5 h-5" />
            <span>Pokračovať</span>
          </button>
        </div>
      </div>
    </div>
  );
};
