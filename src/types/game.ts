export type WorldId = 'forest' | 'meadow' | 'pirate' | 'monsters';

export type DifficultyLevel = 1 | 2 | 3;

export type AppView = 'map' | 'play' | 'collection' | 'teacher';

export type ForestGameId =
  | 'hide_seek'
  | 'twins'
  | 'initial_sound'
  | 'balloons'
  | 'build_letter'
  | 'pexeso';

export type ArtworkId =
  | 'auto'
  | 'babika'
  | 'cibula'
  | 'ceresna'
  | 'dom'
  | 'slon'
  | 'furik'
  | 'gombik'
  | 'hrib'
  | 'ihla'
  | 'jablko'
  | 'kvet'
  | 'liska'
  | 'medved'
  | 'noznice'
  | 'ovca'
  | 'pes'
  | 'rak'
  | 'slnko'
  | 'sal'
  | 'traktor'
  | 'ulita'
  | 'vlak'
  | 'zvon'
  | 'zaba'
  | 'jahoda'
  | 'cucoriedka'
  | 'mrkva'
  | 'banan'
  | 'hruska'
  | 'minca'
  | 'musla'
  | 'sova'
  | 'zajac'
  | 'papagaj'
  | 'bubko'
  | 'lod'
  // Stage 2 additions for full 46-letter Slovak alphabet
  | 'pav'
  | 'babatko'
  | 'datel'
  | 'bryndza'
  | 'dzus'
  | 'egres'
  | 'krem'
  | 'chlieb'
  | 'klzacka'
  | 'lad'
  | 'macka'
  | 'misa'
  | 'kon'
  | 'gol'
  | 'stol'
  | 'aquapark'
  | 'vrba'
  | 'tava'
  | 'ul'
  | 'kiwi'
  | 'xylofon'
  | 'syr'
  | 'motyl'
  | 'dracik'
  | 'pnik';

export interface SlovakLetterEntry {
  upper: string;
  lower: string;
  titleCase: string;
  order: number;
  letterName: string;
  hlaska: string;
  word: string;
  canStartWord: boolean;
  artworkId: ArtworkId;
  puzzleWord: string;
  puzzleMissingIndex: number;
  group: 'samohlasky' | 'tvrde' | 'makke' | 'dlhe' | 'zlozene';
  similarLookalikes: string[];
}

// Keep alias for compatibility with other worlds
export type LetterEntry = SlovakLetterEntry;

export interface NumberEntry {
  value: number;
  label: string;
  pluralItems: string;
}

export interface WorldConfig {
  id: WorldId;
  title: string;
  subtitle: string;
  companionName: string;
  companionGreeting: string;
  image: string;
  unlockStars: number;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  buttonBg: string;
}

export interface AnimalFriend {
  id: string;
  name: string;
  world: WorldId;
  description: string;
  artworkId: ArtworkId;
  unlockStars: number;
}

export interface DragonAccessory {
  id: string;
  name: string;
  description: string;
  unlockStars: number;
}

export interface ForestZone {
  id: string;
  name: string;
  description: string;
  unlockStars: number;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  conditionText: string;
  color: string;
}

export interface LetterStatBucket {
  correct: number;
  wrong: number;
  hintsUsed: number;
  masteredGames: string[];
  mastered: boolean;
}

export interface StatBucket {
  correct: number;
  wrong: number;
}

export interface GameTypeStatBucket {
  correct: number;
  wrong: number;
  played: number;
}

export interface DailyProgress {
  date: string;
  world: WorldId;
  correct: number;
  wrong: number;
}

export interface TeacherSettings {
  enabledLetters: string[];
  enabledNumbers: number[];
  difficulty: DifficultyLevel;
  autoAdapt: boolean;
  preferredWorld: WorldId | 'all';
  preferredForestGame: ForestGameId | 'all';
  soundEnabled: boolean;
  speechEnabled: boolean;
  unlockAllWorlds: boolean;
  timeLimitEnabled: boolean;
  timeLimitSeconds: number;
}

export interface ChildProfile {
  id: string;
  name: string;
  stars: number;
  diamonds: number;
  roundsCompleted: Record<WorldId, number>;
  unlockedAnimals: string[];
  unlockedAccessories: string[];
  unlockedForestZones: string[];
  unlockedBadges: string[];
  totalCorrect: number;
  totalWrong: number;
  hintsUsed: number;
  consecutiveRight: number;
  consecutiveWrong: number;
  recommendedLevel: DifficultyLevel | null;
  letterStats: Record<string, LetterStatBucket>;
  numberStats: Record<number, StatBucket>;
  gameTypeStats: Record<string, GameTypeStatBucket>;
  history: DailyProgress[];
  lastPracticedLetter?: string;
}

export interface GameProgress extends ChildProfile {
  activeChildId: string;
  profiles: ChildProfile[];
  settings: TeacherSettings;
}

export interface TaskOutcome {
  correct: boolean;
  targetLetter?: string;
  targetNumber?: number;
  gameType?: string;
  hintsUsed?: number;
  attemptsUsed: number;
}
