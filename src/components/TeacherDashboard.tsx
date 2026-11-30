import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
  TrendingUp,
  Unlock,
  User,
} from 'lucide-react';
import { DIFFICULTY_INFO, FOREST_GAMES, WORLDS } from '../data/curriculum';
import { LETTER_GROUPS, SLOVAK_ALPHABET_46 } from '../data/slovakAlphabet';
import {
  DifficultyLevel,
  ForestGameId,
  GameProgress,
  TeacherSettings,
  WorldId,
} from '../types/game';

interface TeacherDashboardProps {
  progress: GameProgress;
  onUpdateSettings: (patch: Partial<TeacherSettings>) => void;
  onAddChildProfile: (name: string) => void;
  onSwitchChildProfile: (childId: string) => void;
  onResetProgress: () => void;
  onLaunchWorld: (worldId: WorldId) => void;
  onLaunchForestGame: (gameId: ForestGameId) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  progress,
  onUpdateSettings,
  onAddChildProfile,
  onSwitchChildProfile,
  onResetProgress,
  onLaunchWorld,
  onLaunchForestGame,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [newChildName, setNewChildName] = useState('');

  const totalAttempts = progress.totalCorrect + progress.totalWrong;
  const accuracyPct =
    totalAttempts > 0 ? Math.round((progress.totalCorrect / totalAttempts) * 100) : 0;

  const toggleLetter = (upper: string) => {
    const exists = progress.settings.enabledLetters.includes(upper);
    if (exists && progress.settings.enabledLetters.length <= 1) return;
    const next = exists
      ? progress.settings.enabledLetters.filter((l) => l !== upper)
      : [...progress.settings.enabledLetters, upper];
    onUpdateSettings({ enabledLetters: next });
  };

  const toggleNumber = (num: number) => {
    const exists = progress.settings.enabledNumbers.includes(num);
    if (exists && progress.settings.enabledNumbers.length <= 2) return;
    const next = exists
      ? progress.settings.enabledNumbers.filter((n) => n !== num)
      : [...progress.settings.enabledNumbers, num].sort((a, b) => a - b);
    onUpdateSettings({ enabledNumbers: next });
  };

  const masteredLetters = Object.entries(progress.letterStats)
    .filter(([, s]) => s.mastered)
    .map(([letter]) => letter);

  const weakLetters = Object.entries(progress.letterStats)
    .filter(([, s]) => s.wrong > 0 && !s.mastered && s.wrong >= s.correct * 0.4)
    .sort((a, b) => b[1].wrong - a[1].wrong);

  const weakNumbers = Object.entries(progress.numberStats)
    .filter(([, s]) => s.wrong > 0 && s.wrong >= s.correct * 0.4)
    .sort((a, b) => b[1].wrong - a[1].wrong);

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    onAddChildProfile(newChildName);
    setNewChildName('');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Header + Child Profile Selector */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Učiteľský režim a výsledky detí
            </h1>
            <p className="text-base text-slate-600">
              Vyberte precvičované písmená, úroveň náročnosti, konkrétnu minihru a sledujte pokrok každého dieťaťa.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Vynulovať pokrok dieťaťa</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm cursor-pointer"
                >
                  Potvrdiť vymazanie
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Zrušiť
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Profily jednotlivých detí */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-slate-600 flex items-center gap-1.5 mr-1">
              <User className="w-4 h-4" />
              <span>Dieťa:</span>
            </span>
            {progress.profiles.map((child) => {
              const isActive = child.id === progress.activeChildId;
              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => onSwitchChildProfile(child.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {child.name} ({child.stars}★)
                </button>
              );
            })}
          </div>

          <form onSubmit={handleCreateChild} className="flex items-center gap-2">
            <input
              type="text"
              value={newChildName}
              onChange={(e) => setNewChildName(e.target.value)}
              placeholder="Meno nového dieťaťa..."
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Pridať dieťa</span>
            </button>
          </form>
        </div>
      </section>

      {/* Odporúčanie zmeny úrovne (po dlhšej sérii, nikdy po jednej odpovedi) */}
      {progress.recommendedLevel && progress.recommendedLevel !== progress.settings.difficulty && (
        <section className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-bold text-lg text-amber-950">
                Odporúčanie zmeny úrovne pre {progress.name}
              </p>
              <p className="text-sm text-amber-900">
                Na základe opakovanej úspešnosti aplikácia odporúča prejsť na:{' '}
                <strong>{DIFFICULTY_INFO[progress.recommendedLevel].name}</strong>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onUpdateSettings({ difficulty: progress.recommendedLevel! })}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm cursor-pointer shrink-0"
          >
            Použiť odporúčanú úroveň
          </button>
        </section>
      )}

      {/* Key Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-500">Úspešnosť</p>
          <p className="font-display text-3xl font-bold text-slate-900 mt-1 tabular-nums">
            {accuracyPct}%
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-500">Správne odpovede</p>
          <p className="font-display text-3xl font-bold text-emerald-700 mt-1 tabular-nums">
            {progress.totalCorrect}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-500">Nesprávne pokusy</p>
          <p className="font-display text-3xl font-bold text-amber-700 mt-1 tabular-nums">
            {progress.totalWrong}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-500">Použité nápovedy</p>
          <p className="font-display text-3xl font-bold text-sky-700 mt-1 tabular-nums">
            {progress.hintsUsed}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-500">Zvládnuté písmená</p>
          <p className="font-display text-3xl font-bold text-emerald-800 mt-1 tabular-nums">
            {masteredLetters.length} / 46
          </p>
        </div>
      </section>

      {/* Difficulty & Forest Mini-Game Settings */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center gap-2 text-slate-900">
            <Sliders className="w-5 h-5 text-amber-600" />
            <h2 className="font-display text-xl font-bold">Úroveň náročnosti a režim</h2>
          </div>

          <div className="space-y-2.5">
            {([1, 2, 3] as DifficultyLevel[]).map((lvl) => {
              const info = DIFFICULTY_INFO[lvl];
              const active = progress.settings.difficulty === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onUpdateSettings({ difficulty: lvl })}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-amber-50 border-amber-500 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div>
                    <p className="font-display font-bold text-base">{info.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{info.description}</p>
                  </div>
                  {active && <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-800 text-sm">Zvukové efekty a hlásky</p>
                <p className="text-xs text-slate-500">Zapnúť alebo vypnúť slovenské hlasové pokyny.</p>
              </div>
              <input
                type="checkbox"
                checked={progress.settings.speechEnabled}
                onChange={(e) =>
                  onUpdateSettings({
                    speechEnabled: e.target.checked,
                    soundEnabled: e.target.checked,
                  })
                }
                className="w-5 h-5 accent-amber-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-800 text-sm">
                  Časový limit na úlohu (predvolene vypnutý)
                </p>
                <p className="text-xs text-slate-500">
                  Ak je zapnutý, zobrazí jemný odpočet {progress.settings.timeLimitSeconds}s bez trestania.
                </p>
              </div>
              <input
                type="checkbox"
                checked={progress.settings.timeLimitEnabled}
                onChange={(e) => onUpdateSettings({ timeLimitEnabled: e.target.checked })}
                className="w-5 h-5 accent-amber-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-800 text-sm">Odomknúť všetky svety hneď</p>
                <p className="text-xs text-slate-500">
                  Sprístupní všetky svety ostrova aj všetky časti lesa okamžite.
                </p>
              </div>
              <input
                type="checkbox"
                checked={progress.settings.unlockAllWorlds}
                onChange={(e) => onUpdateSettings({ unlockAllWorlds: e.target.checked })}
                className="w-5 h-5 accent-amber-600 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Výber konkrétnej minihry Lesa písmeniek + Svetov */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center gap-2 text-slate-900">
            <Unlock className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display text-xl font-bold">Výber minihry v Lese písmeniek</h2>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onUpdateSettings({ preferredForestGame: 'all' })}
              className={`w-full px-4 py-2.5 rounded-xl border text-left text-sm font-semibold cursor-pointer ${
                progress.settings.preferredForestGame === 'all'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Striedať všetkých 6 minihier (odporúčané)
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FOREST_GAMES.map((g) => {
                const selected = progress.settings.preferredForestGame === g.id;
                const stat = progress.gameTypeStats[g.id];
                return (
                  <div
                    key={g.id}
                    className={`rounded-2xl border p-3 flex flex-col justify-between gap-2 ${
                      selected ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <p className="font-display font-bold text-sm text-slate-900">
                        {g.number}. {g.title}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {stat
                          ? `Správne: ${stat.correct} · Chyby: ${stat.wrong}`
                          : 'Zatiaľ nehrané'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onLaunchForestGame(g.id)}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Spustiť
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSettings({
                            preferredForestGame: selected ? 'all' : g.id,
                          })
                        }
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                          selected
                            ? 'bg-amber-500 border-amber-500 text-white'
                            : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {selected ? 'Vybrané' : 'Vybrať'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
            {WORLDS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onLaunchWorld(w.id)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
              >
                Otvoriť: {w.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Výber konkrétnych písmen zo všetkých 46 + Skupiny písmen */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Precvičované písmená ({progress.settings.enabledLetters.length} z 46)
            </h2>
            <button
              type="button"
              onClick={() => onUpdateSettings({ enabledLetters: ['A', 'M', 'O', 'E'] })}
              className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold cursor-pointer"
            >
              Rýchla sada: Iba A, M, O, E
            </button>
          </div>

          {/* Skupiny písmen */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(LETTER_GROUPS).map(([key, grp]) => (
              <button
                key={key}
                type="button"
                onClick={() => onUpdateSettings({ enabledLetters: grp.letters })}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                {grp.label}
              </button>
            ))}
          </div>

          {/* Mriežka všetkých 46 písmen */}
          <div className="flex flex-wrap gap-2">
            {SLOVAK_ALPHABET_46.map((letter) => {
              const active = progress.settings.enabledLetters.includes(letter.upper);
              const stat = progress.letterStats[letter.upper];
              const isMastered = Boolean(stat?.mastered);
              const needsPractice =
                stat && !isMastered && stat.wrong > 0 && stat.wrong >= stat.correct * 0.4;

              return (
                <button
                  key={letter.upper}
                  type="button"
                  onClick={() => toggleLetter(letter.upper)}
                  className={`min-w-[54px] min-h-[48px] px-2.5 py-1.5 rounded-xl border-2 font-display text-base font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    active
                      ? isMastered
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : needsPractice
                          ? 'bg-amber-50 border-amber-400 text-amber-950'
                          : 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span>{letter.upper}</span>
                  {active && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">
            Tmavozelené = zvládnuté písmeno · Svetlozelené = zapnuté · Žlté = potrebuje precvičiť.
          </p>
        </div>

        {/* Čísla 1 až 6 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Precvičované čísla (1 až 6)
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6].map((num) => {
              const active = progress.settings.enabledNumbers.includes(num);
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => toggleNumber(num)}
                  className={`min-h-[60px] rounded-2xl border-2 font-display text-2xl font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-sky-50 border-sky-500 text-sky-950'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span>{num}</span>
                  {active && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Analytics: Zvládnuté vs Na precvičenie + Pokrok v čase */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Prehľad písmen a čísel ({progress.name})
          </h2>

          {masteredLetters.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                Zvládnuté písmená (opakovaný úspech vo viacerých hrách)
              </p>
              <p className="font-display text-lg font-bold text-emerald-900">
                {masteredLetters.join(', ')}
              </p>
            </div>
          )}

          {weakLetters.length === 0 && weakNumbers.length === 0 ? (
            <p className="text-sm text-slate-600 py-2">
              Zatiaľ nie sú zaznamenané písmená alebo čísla, ktoré by si vyžadovali zvýšené precvičovanie.
            </p>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                Potrebuje precvičiť
              </p>
              {weakLetters.slice(0, 6).map(([letter, s]) => (
                <div
                  key={letter}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-sm"
                >
                  <span className="font-display font-bold text-lg text-slate-900">
                    Písmeno {letter}
                  </span>
                  <span className="text-slate-700 tabular-nums">
                    Správne: {s.correct} · Chyby: {s.wrong}
                  </span>
                </div>
              ))}
              {weakNumbers.slice(0, 4).map(([num, s]) => (
                <div
                  key={num}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sm"
                >
                  <span className="font-display font-bold text-lg text-slate-900">Číslo {num}</span>
                  <span className="text-slate-700 tabular-nums">
                    Správne: {s.correct} · Chyby: {s.wrong}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display text-xl font-bold text-slate-900">Pokrok v čase</h2>
          </div>

          {progress.history.length === 0 ? (
            <p className="text-sm text-slate-600 py-4">
              Zatiaľ neboli dokončené žiadne hry pre toto dieťa.
            </p>
          ) : (
            <div className="space-y-3">
              {progress.history.slice(-7).map((entry, idx) => {
                const total = entry.correct + entry.wrong;
                const pct = total > 0 ? Math.round((entry.correct / total) * 100) : 100;
                const worldName = WORLDS.find((w) => w.id === entry.world)?.title || entry.world;
                return (
                  <div key={`${entry.date}_${entry.world}_${idx}`} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>
                        {entry.date} · {worldName}
                      </span>
                      <span className="tabular-nums">
                        {entry.correct} správne / {entry.wrong} chýb ({pct}%)
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
