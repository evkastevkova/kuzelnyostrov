import React from 'react';
import { Award, Compass, Gem, GraduationCap, Map, Star, Volume2, VolumeX } from 'lucide-react';
import { AppView } from '../types/game';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  stars: number;
  diamonds: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  stars,
  diamonds,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFBF2]/95 backdrop-blur-sm border-b border-amber-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl py-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
            <Compass className="w-5 h-5" />
          </span>
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Kúzelný ostrov
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="flex items-center gap-2 sm:gap-6" aria-label="Hlavná navigácia">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'map' || activeView === 'play'
                ? 'text-amber-900 underline decoration-2 decoration-amber-500 underline-offset-4'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Map className="w-4 h-4 shrink-0" />
            <span>Mapa ostrova</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('collection')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'collection'
                ? 'text-amber-900 underline decoration-2 decoration-amber-500 underline-offset-4'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>Kamaráti</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('teacher')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'teacher'
                ? 'text-amber-900 underline decoration-2 decoration-amber-500 underline-offset-4'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>Učiteľ</span>
          </button>
        </nav>

        {/* Zone 3: Reward Summary & Sound Control */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-3 text-sm font-bold text-slate-700 tabular-nums">
            <span className="flex items-center gap-1" title="Hviezdičky">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>{stars}</span>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="flex items-center gap-1" title="Diamanty">
              <Gem className="w-4 h-4 text-sky-500 fill-sky-400" />
              <span>{diamonds}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Vypnúť zvuky' : 'Zapnúť zvuky'}
            className="min-w-[44px] min-h-[44px] px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Zvuk zapnutý' : 'Zvuk vypnutý'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
