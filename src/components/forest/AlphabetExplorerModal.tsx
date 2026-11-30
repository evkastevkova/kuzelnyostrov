import React, { useMemo, useState } from 'react';
import { CheckCircle2, Play, Search, Volume2, X } from 'lucide-react';
import { SLOVAK_ALPHABET_46, normalizeSlovakToken } from '../../data/slovakAlphabet';
import { GameProgress, SlovakLetterEntry } from '../../types/game';
import { speakLetterNameAndWord, speakLetterSound } from '../../utils/audio';
import { ItemArtwork } from '../ItemArtwork';

interface AlphabetExplorerModalProps {
  progress: GameProgress;
  initialLetter?: string;
  onPracticeLetter: (letterUpper: string) => void;
  onClose: () => void;
}

type GroupFilter = 'all' | 'samohlasky' | 'tvrde' | 'makke' | 'dlhe' | 'zlozene';

export const AlphabetExplorerModal: React.FC<AlphabetExplorerModalProps> = ({
  progress,
  initialLetter,
  onPracticeLetter,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [selected, setSelected] = useState<SlovakLetterEntry>(() => {
    const found = initialLetter
      ? SLOVAK_ALPHABET_46.find((l) => l.upper === normalizeSlovakToken(initialLetter))
      : undefined;
    return found || SLOVAK_ALPHABET_46[0];
  });

  const filteredLetters = useMemo(() => {
    const q = normalizeSlovakToken(searchQuery);
    return SLOVAK_ALPHABET_46.filter((entry) => {
      if (groupFilter !== 'all' && entry.group !== groupFilter) return false;
      if (!q) return true;
      return (
        normalizeSlovakToken(entry.upper) === q ||
        normalizeSlovakToken(entry.upper).includes(q) ||
        normalizeSlovakToken(entry.word).includes(q)
      );
    });
  }, [searchQuery, groupFilter]);

  const selectedStat = progress.letterStats[selected.upper];
  const isMastered = Boolean(selectedStat?.mastered);

  const handleSelectLetter = (entry: SlovakLetterEntry) => {
    setSelected(entry);
    speakLetterNameAndWord(
      entry.letterName,
      entry.hlaska,
      entry.word,
      progress.settings.speechEnabled
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#FFFBF2] rounded-3xl border-4 border-emerald-300 max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-white border-b border-emerald-200 px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Vyber si písmeno (46 písmen slovenskej abecedy)
            </h2>
            <p className="text-sm text-slate-600">
              Ťukni na ľubovoľné písmenko, vypočuj si jeho hlásku alebo si ho hneď precvič.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavrieť abecedu"
            className="min-w-[48px] min-h-[48px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Search, Group Filters & 46 Letter Grid */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Hľadať písmeno (napr. Č, CH, DŽ) alebo slovo..."
                  className="w-full min-h-[48px] pl-11 pr-4 rounded-2xl bg-white border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none text-base"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'Všetkých 46' },
                  { id: 'samohlasky', label: 'Samohlásky' },
                  { id: 'tvrde', label: 'Tvrdé' },
                  { id: 'makke', label: 'Mäkké' },
                  { id: 'dlhe', label: 'Dĺžne' },
                  { id: 'zlozene', label: 'CH, DZ, DŽ' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    groupFilter === tab.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white border border-emerald-200 text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Alphabet Tiles */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
              {filteredLetters.map((entry) => {
                const isSelected = selected.upper === entry.upper;
                const stat = progress.letterStats[entry.upper];
                const mastered = Boolean(stat?.mastered);
                return (
                  <button
                    key={entry.upper}
                    type="button"
                    onClick={() => handleSelectLetter(entry)}
                    className={`relative min-h-[68px] rounded-2xl border-2 p-1.5 flex flex-col items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400 border-amber-600 text-slate-900 scale-105 shadow-md'
                        : mastered
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-white border-emerald-200 hover:border-emerald-400 text-slate-900'
                    }`}
                  >
                    <span className="font-display text-xl sm:text-2xl font-bold leading-none">
                      {entry.upper}
                    </span>
                    <span className="text-sm font-semibold opacity-75 leading-tight">
                      {entry.lower}
                    </span>
                    <span className="text-[10px] font-bold opacity-55 tabular-nums">
                      {entry.order}.
                    </span>
                    {mastered && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 absolute top-1 right-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Letter Detail Card */}
          <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 flex flex-col justify-between gap-5 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm font-bold text-slate-500">
                <span className="tabular-nums">Poradie v abecede: {selected.order} / 46</span>
                <span className={isMastered ? 'text-emerald-700' : 'text-amber-700'}>
                  {isMastered ? 'Zvládnuté' : 'Precvičujeme'}
                </span>
              </div>

              <div className="bg-emerald-50 rounded-3xl border-2 border-emerald-200 py-5 px-4 flex items-center justify-center gap-5">
                <span className="font-display text-6xl font-bold text-emerald-950">
                  {selected.upper}
                </span>
                <span className="font-display text-5xl font-bold text-emerald-700">
                  {selected.lower}
                </span>
              </div>

              <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-4 flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-white border border-amber-200 flex items-center justify-center shrink-0">
                  <ItemArtwork id={selected.artworkId} className="w-16 h-16" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-800">Príklad slova</p>
                  <p className="font-display text-2xl font-bold text-slate-900">{selected.word}</p>
                  <p className="text-sm text-slate-600">
                    Názov: <strong>{selected.letterName}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    speakLetterNameAndWord(
                      selected.letterName,
                      selected.hlaska,
                      selected.word,
                      true
                    )
                  }
                  className="min-h-[48px] px-3 py-2 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-950 font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Písmeno a slovo</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakLetterSound(selected.hlaska, true)}
                  className="min-h-[48px] px-3 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Hláska</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onPracticeLetter(selected.upper)}
              className="w-full min-h-[56px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Precvičiť písmeno {selected.upper}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
