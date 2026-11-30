import { useCallback, useEffect, useState } from 'react';
import {
  ANIMAL_FRIENDS,
  DEFAULT_ENABLED_LETTERS,
  DRAGON_ACCESSORIES,
  FOREST_ZONES,
} from '../data/curriculum';
import {
  ChildProfile,
  DifficultyLevel,
  ForestGameId,
  GameProgress,
  TaskOutcome,
  TeacherSettings,
  WorldId,
} from '../types/game';

const STORAGE_KEY = 'kuzelny_ostrov_progress_v2';

const DEFAULT_SETTINGS: TeacherSettings = {
  enabledLetters: DEFAULT_ENABLED_LETTERS,
  enabledNumbers: [1, 2, 3, 4, 5, 6],
  difficulty: 1,
  autoAdapt: false, // Učiteľ má kontrolu; aplikácia odporúča zmenu úrovne pri stabilnom výkone
  preferredWorld: 'all',
  preferredForestGame: 'all',
  soundEnabled: true,
  speechEnabled: true,
  unlockAllWorlds: false,
  timeLimitEnabled: false, // Predvolene vypnutý časový limit (žiadny stres)
  timeLimitSeconds: 45,
};

function createEmptyProfile(id: string, name: string): ChildProfile {
  return {
    id,
    name,
    stars: 0,
    diamonds: 0,
    roundsCompleted: {
      forest: 0,
      meadow: 0,
      pirate: 0,
      monsters: 0,
    },
    unlockedAnimals: ['sova'],
    unlockedAccessories: [],
    unlockedForestZones: ['machova_cistinka'],
    unlockedBadges: [],
    totalCorrect: 0,
    totalWrong: 0,
    hintsUsed: 0,
    consecutiveRight: 0,
    consecutiveWrong: 0,
    recommendedLevel: null,
    letterStats: {},
    numberStats: {},
    gameTypeStats: {},
    history: [],
    lastPracticedLetter: 'A',
  };
}

const DEFAULT_PROFILE = createEmptyProfile('default_child', 'Malý objaviteľ');

const INITIAL_STATE: GameProgress = {
  ...DEFAULT_PROFILE,
  activeChildId: DEFAULT_PROFILE.id,
  profiles: [DEFAULT_PROFILE],
  settings: DEFAULT_SETTINGS,
};

function syncActiveProfile(state: GameProgress, updatedProfile: ChildProfile): GameProgress {
  const nextProfiles = state.profiles.map((p) =>
    p.id === updatedProfile.id ? updatedProfile : p
  );
  return {
    ...updatedProfile,
    activeChildId: updatedProfile.id,
    profiles: nextProfiles,
    settings: state.settings,
  };
}

function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    const profiles =
      parsed.profiles && parsed.profiles.length > 0
        ? parsed.profiles.map((p) => ({
            ...createEmptyProfile(p.id, p.name),
            ...p,
            roundsCompleted: {
              ...DEFAULT_PROFILE.roundsCompleted,
              ...(p.roundsCompleted || {}),
            },
          }))
        : [DEFAULT_PROFILE];

    const activeId =
      parsed.activeChildId && profiles.some((p) => p.id === parsed.activeChildId)
        ? parsed.activeChildId
        : profiles[0].id;
    const active = profiles.find((p) => p.id === activeId) || profiles[0];

    return {
      ...active,
      activeChildId: active.id,
      profiles,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
        enabledLetters:
          parsed.settings?.enabledLetters && parsed.settings.enabledLetters.length >= 1
            ? parsed.settings.enabledLetters
            : DEFAULT_SETTINGS.enabledLetters,
        enabledNumbers:
          parsed.settings?.enabledNumbers && parsed.settings.enabledNumbers.length >= 2
            ? parsed.settings.enabledNumbers
            : DEFAULT_SETTINGS.enabledNumbers,
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function useGameProgress() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  const recordAttempt = useCallback((outcome: TaskOutcome) => {
    setProgress((prev) => {
      const currentProfile =
        prev.profiles.find((p) => p.id === prev.activeChildId) || prev.profiles[0];

      const nextCorrect = outcome.correct
        ? currentProfile.totalCorrect + 1
        : currentProfile.totalCorrect;
      const nextWrong = outcome.correct
        ? currentProfile.totalWrong
        : currentProfile.totalWrong + 1;
      const nextHints = currentProfile.hintsUsed + (outcome.hintsUsed || 0);
      const nextConsecRight = outcome.correct ? currentProfile.consecutiveRight + 1 : 0;
      const nextConsecWrong = outcome.correct ? 0 : currentProfile.consecutiveWrong + 1;

      const letterStats = { ...currentProfile.letterStats };
      let lastPracticed = currentProfile.lastPracticedLetter;
      if (outcome.targetLetter) {
        const key = outcome.targetLetter.normalize('NFC').toUpperCase();
        lastPracticed = key;
        const curr = letterStats[key] || {
          correct: 0,
          wrong: 0,
          hintsUsed: 0,
          masteredGames: [],
          mastered: false,
        };
        const updatedCorrect = curr.correct + (outcome.correct ? 1 : 0);
        const updatedWrong = curr.wrong + (outcome.correct ? 0 : 1);
        const updatedHints = curr.hintsUsed + (outcome.hintsUsed || 0);
        const gamesSet = new Set(curr.masteredGames || []);
        if (outcome.correct && outcome.gameType) {
          gamesSet.add(outcome.gameType);
        }
        const masteredGames = Array.from(gamesSet);

        // Písmeno sa označí ako zvládnuté až po opakovanej úspešnosti v rôznych úlohách
        const totalLetterAttempts = updatedCorrect + updatedWrong;
        const letterAccuracy = totalLetterAttempts > 0 ? updatedCorrect / totalLetterAttempts : 0;
        const mastered =
          curr.mastered ||
          (updatedCorrect >= 4 && masteredGames.length >= 2 && letterAccuracy >= 0.7);

        letterStats[key] = {
          correct: updatedCorrect,
          wrong: updatedWrong,
          hintsUsed: updatedHints,
          masteredGames,
          mastered,
        };
      }

      const numberStats = { ...currentProfile.numberStats };
      if (outcome.targetNumber) {
        const curr = numberStats[outcome.targetNumber] || { correct: 0, wrong: 0 };
        numberStats[outcome.targetNumber] = {
          correct: curr.correct + (outcome.correct ? 1 : 0),
          wrong: curr.wrong + (outcome.correct ? 0 : 1),
        };
      }

      const gameTypeStats = { ...currentProfile.gameTypeStats };
      if (outcome.gameType) {
        const curr = gameTypeStats[outcome.gameType] || { correct: 0, wrong: 0, played: 0 };
        gameTypeStats[outcome.gameType] = {
          correct: curr.correct + (outcome.correct ? 1 : 0),
          wrong: curr.wrong + (outcome.correct ? 0 : 1),
          played: curr.played + 1,
        };
      }

      // Nikdy nezvyšovať úroveň po jedinej správnej odpovedi! Odporučiť zmenu po stabilnej sérii (6+ správnych alebo 4+ chýb)
      let recommendedLevel: DifficultyLevel | null = currentProfile.recommendedLevel;
      if (nextConsecRight >= 6 && prev.settings.difficulty < 3) {
        recommendedLevel = (prev.settings.difficulty + 1) as DifficultyLevel;
      } else if (nextConsecWrong >= 4 && prev.settings.difficulty > 1) {
        recommendedLevel = (prev.settings.difficulty - 1) as DifficultyLevel;
      }

      // Ak je zapnuté automatické prispôsobenie učiteľom, mení sa až po dlhšej sérii (6 správnych / 4 nesprávne)
      let nextDifficulty = prev.settings.difficulty;
      let resetRight = nextConsecRight;
      let resetWrong = nextConsecWrong;
      if (prev.settings.autoAdapt) {
        if (nextConsecRight >= 6 && prev.settings.difficulty < 3) {
          nextDifficulty = (prev.settings.difficulty + 1) as DifficultyLevel;
          resetRight = 0;
          recommendedLevel = null;
        } else if (nextConsecWrong >= 4 && prev.settings.difficulty > 1) {
          nextDifficulty = (prev.settings.difficulty - 1) as DifficultyLevel;
          resetWrong = 0;
          recommendedLevel = null;
        }
      }

      const updatedProfile: ChildProfile = {
        ...currentProfile,
        totalCorrect: nextCorrect,
        totalWrong: nextWrong,
        hintsUsed: nextHints,
        consecutiveRight: resetRight,
        consecutiveWrong: resetWrong,
        recommendedLevel,
        letterStats,
        numberStats,
        gameTypeStats,
        lastPracticedLetter: lastPracticed,
      };

      return {
        ...syncActiveProfile(prev, updatedProfile),
        settings: {
          ...prev.settings,
          difficulty: nextDifficulty,
        },
      };
    });
  }, []);

  const completeRound = useCallback(
    (
      world: WorldId,
      roundCorrect: number,
      roundWrong: number,
      playedForestGames: ForestGameId[] = []
    ) => {
      const newlyUnlockedAnimals: string[] = [];
      const newlyUnlockedAccessories: string[] = [];
      const newlyUnlockedZones: string[] = [];
      const newlyUnlockedBadges: string[] = [];
      const earnedStars = Math.max(1, roundCorrect >= 4 ? 3 : roundCorrect >= 2 ? 2 : 1);
      const earnedDiamonds = roundCorrect >= 4 ? 2 : 1;

      setProgress((prev) => {
        const currentProfile =
          prev.profiles.find((p) => p.id === prev.activeChildId) || prev.profiles[0];

        const newStars = currentProfile.stars + earnedStars;
        const newDiamonds = currentProfile.diamonds + earnedDiamonds;
        const nextRounds = {
          ...currentProfile.roundsCompleted,
          [world]: (currentProfile.roundsCompleted[world] || 0) + 1,
        };

        const unlockedAnimalsSet = new Set(currentProfile.unlockedAnimals);
        ANIMAL_FRIENDS.forEach((animal) => {
          if (newStars >= animal.unlockStars && !unlockedAnimalsSet.has(animal.id)) {
            unlockedAnimalsSet.add(animal.id);
            newlyUnlockedAnimals.push(animal.id);
          }
        });

        const unlockedAccSet = new Set(currentProfile.unlockedAccessories || []);
        DRAGON_ACCESSORIES.forEach((acc) => {
          if (newStars >= acc.unlockStars && !unlockedAccSet.has(acc.id)) {
            unlockedAccSet.add(acc.id);
            newlyUnlockedAccessories.push(acc.id);
          }
        });

        const unlockedZonesSet = new Set(
          currentProfile.unlockedForestZones || ['machova_cistinka']
        );
        FOREST_ZONES.forEach((zone) => {
          if (newStars >= zone.unlockStars && !unlockedZonesSet.has(zone.id)) {
            unlockedZonesSet.add(zone.id);
            newlyUnlockedZones.push(zone.id);
          }
        });

        const unlockedBadgesSet = new Set(currentProfile.unlockedBadges);
        const tryAddBadge = (id: string) => {
          if (!unlockedBadgesSet.has(id)) {
            unlockedBadgesSet.add(id);
            newlyUnlockedBadges.push(id);
          }
        };

        tryAddBadge('prvy_objavitel');
        if (world === 'forest') {
          if (
            playedForestGames.includes('hide_seek') ||
            playedForestGames.includes('balloons') ||
            (currentProfile.gameTypeStats['hide_seek']?.correct || 0) > 0
          ) {
            tryAddBadge('lovec_pismen');
          }
          if (
            playedForestGames.includes('twins') ||
            (currentProfile.gameTypeStats['twins']?.correct || 0) > 0
          ) {
            tryAddBadge('majster_dvojciat');
          }
          if (
            playedForestGames.includes('initial_sound') ||
            (currentProfile.gameTypeStats['initial_sound']?.correct || 0) > 0
          ) {
            tryAddBadge('pismenkovy_detektiv');
          }
          if (
            playedForestGames.includes('pexeso') ||
            (currentProfile.gameTypeStats['pexeso']?.correct || 0) > 0
          ) {
            tryAddBadge('kral_pexesa');
          }
          if (newStars >= 12) {
            tryAddBadge('hrdina_lesa');
          }
        }
        if (world === 'meadow') tryAddBadge('number_master');
        if (world === 'pirate') tryAddBadge('pirate_hunter');

        const today = new Date().toISOString().slice(0, 10);
        const history = [...currentProfile.history];
        const existingIdx = history.findIndex((h) => h.date === today && h.world === world);
        if (existingIdx >= 0) {
          history[existingIdx] = {
            ...history[existingIdx],
            correct: history[existingIdx].correct + roundCorrect,
            wrong: history[existingIdx].wrong + roundWrong,
          };
        } else {
          history.push({ date: today, world, correct: roundCorrect, wrong: roundWrong });
        }

        const updatedProfile: ChildProfile = {
          ...currentProfile,
          stars: newStars,
          diamonds: newDiamonds,
          roundsCompleted: nextRounds,
          unlockedAnimals: Array.from(unlockedAnimalsSet),
          unlockedAccessories: Array.from(unlockedAccSet),
          unlockedForestZones: Array.from(unlockedZonesSet),
          unlockedBadges: Array.from(unlockedBadgesSet),
          history: history.slice(-30),
        };

        return syncActiveProfile(prev, updatedProfile);
      });

      return {
        earnedStars,
        earnedDiamonds,
        newlyUnlockedAnimals,
        newlyUnlockedAccessories,
        newlyUnlockedZones,
        newlyUnlockedBadges,
      };
    },
    []
  );

  const updateSettings = useCallback((patch: Partial<TeacherSettings>) => {
    setProgress((prev) => {
      const currentProfile =
        prev.profiles.find((p) => p.id === prev.activeChildId) || prev.profiles[0];
      const nextProfile =
        patch.difficulty !== undefined
          ? { ...currentProfile, recommendedLevel: null }
          : currentProfile;
      return {
        ...syncActiveProfile(prev, nextProfile),
        settings: {
          ...prev.settings,
          ...patch,
        },
      };
    });
  }, []);

  const addChildProfile = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newId = `child_${Date.now()}`;
    const newProfile = createEmptyProfile(newId, trimmed);
    setProgress((prev) => ({
      ...newProfile,
      activeChildId: newId,
      profiles: [...prev.profiles, newProfile],
      settings: prev.settings,
    }));
  }, []);

  const switchChildProfile = useCallback((childId: string) => {
    setProgress((prev) => {
      const found = prev.profiles.find((p) => p.id === childId);
      if (!found) return prev;
      return {
        ...found,
        activeChildId: found.id,
        profiles: prev.profiles,
        settings: prev.settings,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => {
      const currentProfile =
        prev.profiles.find((p) => p.id === prev.activeChildId) || prev.profiles[0];
      const fresh = createEmptyProfile(currentProfile.id, currentProfile.name);
      return syncActiveProfile(prev, fresh);
    });
  }, []);

  return {
    progress,
    recordAttempt,
    completeRound,
    updateSettings,
    addChildProfile,
    switchChildProfile,
    resetProgress,
  };
}
