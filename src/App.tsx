import { useState } from 'react';
import { CollectionView } from './components/CollectionView';
import { ForestHub } from './components/forest/ForestHub';
import { ForestPlaySession } from './components/forest/ForestPlaySession';
import { IslandMap } from './components/IslandMap';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TopBar } from './components/TopBar';
import { WorldPlaySession } from './components/WorldPlaySession';
import { useGameProgress } from './hooks/useGameProgress';
import { AppView, ForestGameId, WorldId } from './types/game';
import { speakSlovak, stopSpeaking } from './utils/audio';

export default function App() {
  const {
    progress,
    recordAttempt,
    completeRound,
    updateSettings,
    addChildProfile,
    switchChildProfile,
    resetProgress,
  } = useGameProgress();

  const [activeView, setActiveView] = useState<AppView>('map');
  const [activeWorld, setActiveWorld] = useState<WorldId>('forest');
  const [forestScreen, setForestScreen] = useState<'hub' | 'play'>('hub');
  const [forestGameFilter, setForestGameFilter] = useState<ForestGameId | undefined>(undefined);
  const [forestFocusLetter, setForestFocusLetter] = useState<string | undefined>(undefined);

  const handleNavigate = (view: AppView) => {
    stopSpeaking();
    setActiveView(view);
  };

  const handleSelectWorld = (worldId: WorldId) => {
    stopSpeaking();
    setActiveWorld(worldId);
    if (worldId === 'forest') {
      setForestScreen('hub');
    }
    setActiveView('play');
  };

  const handleStartForestAdventure = (focusLetter?: string) => {
    stopSpeaking();
    setForestGameFilter(undefined);
    setForestFocusLetter(focusLetter);
    setForestScreen('play');
    setActiveWorld('forest');
    setActiveView('play');
  };

  const handleStartForestMiniGame = (gameId: ForestGameId, focusLetter?: string) => {
    stopSpeaking();
    setForestGameFilter(gameId);
    setForestFocusLetter(focusLetter);
    setForestScreen('play');
    setActiveWorld('forest');
    setActiveView('play');
  };

  const handleToggleSound = () => {
    const next = !progress.settings.soundEnabled;
    if (!next) {
      stopSpeaking();
    }
    updateSettings({
      soundEnabled: next,
      speechEnabled: next,
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-slate-800 flex flex-col">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        stars={progress.stars}
        diamonds={progress.diamonds}
        soundEnabled={progress.settings.soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <div className="flex-1">
        {activeView === 'map' && (
          <IslandMap
            progress={progress}
            onSelectWorld={handleSelectWorld}
            onSpeakWelcome={() =>
              speakSlovak(
                'Ahoj, kamarát! Vitaj na Kúzelnom ostrove! Vyber si svet na mape a pomôž zvieratkám.',
                true
              )
            }
          />
        )}

        {activeView === 'play' && activeWorld === 'forest' && forestScreen === 'hub' && (
          <ForestHub
            progress={progress}
            onBackToMap={() => handleNavigate('map')}
            onStartAdventure={handleStartForestAdventure}
            onStartMiniGame={handleStartForestMiniGame}
          />
        )}

        {activeView === 'play' && activeWorld === 'forest' && forestScreen === 'play' && (
          <ForestPlaySession
            key={`${forestGameFilter || 'mix'}_${forestFocusLetter || 'all'}_${progress.activeChildId}`}
            progress={progress}
            specificGame={forestGameFilter}
            focusLetter={forestFocusLetter}
            onRecordAttempt={recordAttempt}
            onCompleteRound={completeRound}
            onBackToHub={() => setForestScreen('hub')}
          />
        )}

        {activeView === 'play' && activeWorld !== 'forest' && (
          <WorldPlaySession
            key={activeWorld}
            worldId={activeWorld}
            progress={progress}
            onRecordAttempt={recordAttempt}
            onCompleteRound={completeRound}
            onBackToMap={() => handleNavigate('map')}
          />
        )}

        {activeView === 'collection' && <CollectionView progress={progress} />}

        {activeView === 'teacher' && (
          <TeacherDashboard
            progress={progress}
            onUpdateSettings={updateSettings}
            onAddChildProfile={addChildProfile}
            onSwitchChildProfile={switchChildProfile}
            onResetProgress={resetProgress}
            onLaunchWorld={handleSelectWorld}
            onLaunchForestGame={(gameId) => handleStartForestMiniGame(gameId)}
          />
        )}
      </div>
    </div>
  );
}
