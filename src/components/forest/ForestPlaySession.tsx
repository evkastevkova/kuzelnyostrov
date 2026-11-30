import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Heart, Volume2 } from 'lucide-react';
import {
  DIFFICULTY_INFO,
  ENCOURAGE_MESSAGES,
  FOREST_GAMES,
  PRAISE_MESSAGES,
  WORLD_IMAGES,
} from '../../data/curriculum';
import { ForestGameId, GameProgress, TaskOutcome } from '../../types/game';
import {
  playCelebrationSound,
  playGentleNudgeSound,
  playSuccessSound,
  speakSlovak,
  stopSpeaking,
} from '../../utils/audio';
import { ForestRoundTask, generateForestSessionTasks } from '../../utils/forestTaskGenerator';
import { CelebrationModal } from '../CelebrationModal';
import { ForestGame1HideSeek } from './games/ForestGame1HideSeek';
import { ForestGame2Twins } from './games/ForestGame2Twins';
import { ForestGame3InitialSound } from './games/ForestGame3InitialSound';
import { ForestGame4Balloons } from './games/ForestGame4Balloons';
import { ForestGame5BuildLetter } from './games/ForestGame5BuildLetter';
import { ForestGame6Pexeso } from './games/ForestGame6Pexeso';

interface ForestPlaySessionProps {
  progress: GameProgress;
  specificGame?: ForestGameId;
  focusLetter?: string;
  onRecordAttempt: (outcome: TaskOutcome) => void;
  onCompleteRound: (
    world: 'forest',
    roundCorrect: number,
    roundWrong: number,
    playedForestGames: ForestGameId[]
  ) => {
    earnedStars: number;
    earnedDiamonds: number;
    newlyUnlockedAnimals: string[];
    newlyUnlockedAccessories: string[];
    newlyUnlockedZones: string[];
    newlyUnlockedBadges: string[];
  };
  onBackToHub: () => void;
}

export const ForestPlaySession: React.FC<ForestPlaySessionProps> = ({
  progress,
  specificGame,
  focusLetter,
  onRecordAttempt,
  onCompleteRound,
  onBackToHub,
}) => {
  const [tasks, setTasks] = useState<ForestRoundTask[]>(() =>
    generateForestSessionTasks(progress.settings, specificGame, focusLetter)
  );
  const [taskIndex, setTaskIndex] = useState(0);
  const [wrongInTask, setWrongInTask] = useState(0);
  const [hintsInTask, setHintsInTask] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'encourage'; text: string } | null>(
    null
  );
  const [roundFirstTry, setRoundFirstTry] = useState(0);
  const [roundWrongTotal, setRoundWrongTotal] = useState(0);
  const [playedGames, setPlayedGames] = useState<Set<ForestGameId>>(new Set());
  const [transitioning, setTransitioning] = useState(false);

  // Voliteľný časový limit (predvolene vypnutý v učiteľskom režime)
  const [secondsLeft, setSecondsLeft] = useState<number>(progress.settings.timeLimitSeconds);

  const [celebrationData, setCelebrationData] = useState<{
    earnedStars: number;
    earnedDiamonds: number;
    newlyUnlockedAnimals: string[];
    newlyUnlockedAccessories: string[];
    newlyUnlockedZones: string[];
    newlyUnlockedBadges: string[];
  } | null>(null);

  const currentTask = tasks[taskIndex];
  const currentGameInfo = FOREST_GAMES.find((g) => g.id === currentTask?.gameId);

  useEffect(() => {
    if (!currentTask) return;
    setSecondsLeft(progress.settings.timeLimitSeconds);
    speakSlovak(currentTask.speech, progress.settings.speechEnabled);
    return () => {
      stopSpeaking();
    };
  }, [currentTask, progress.settings.speechEnabled, progress.settings.timeLimitSeconds]);

  useEffect(() => {
    if (!progress.settings.timeLimitEnabled || celebrationData || transitioning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Žiadny trest po vypršaní času – len jemná nápoveda
          setHintLevel(1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [progress.settings.timeLimitEnabled, celebrationData, transitioning, taskIndex]);

  const handleCorrect = (letterUpper: string) => {
    if (transitioning || !currentTask) return;
    setTransitioning(true);

    playSuccessSound(progress.settings.soundEnabled);
    const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
    setFeedback({ type: 'success', text: praise });
    speakSlovak(praise, progress.settings.speechEnabled);

    const wasFirstTry = wrongInTask === 0;
    const nextFirstTry = wasFirstTry ? roundFirstTry + 1 : roundFirstTry;
    if (wasFirstTry) setRoundFirstTry(nextFirstTry);

    const nextPlayed = new Set(playedGames);
    nextPlayed.add(currentTask.gameId);
    setPlayedGames(nextPlayed);

    onRecordAttempt({
      correct: true,
      targetLetter: letterUpper,
      gameType: currentTask.gameId,
      hintsUsed: hintsInTask,
      attemptsUsed: wrongInTask + 1,
    });

    window.setTimeout(() => {
      setFeedback(null);
      setWrongInTask(0);
      setHintsInTask(0);
      setHintLevel(0);
      setTransitioning(false);

      if (taskIndex + 1 < tasks.length) {
        setTaskIndex((i) => i + 1);
      } else {
        playCelebrationSound(progress.settings.soundEnabled);
        const reward = onCompleteRound(
          'forest',
          nextFirstTry,
          roundWrongTotal,
          Array.from(nextPlayed)
        );
        setCelebrationData(reward);
        speakSlovak(
          'Výborná práca! Dokončil si dobrodružstvo v Lese písmeniek!',
          progress.settings.speechEnabled
        );
      }
    }, 1150);
  };

  const handleWrong = (letterUpper: string) => {
    if (transitioning || !currentTask) return;
    playGentleNudgeSound(progress.settings.soundEnabled);

    const nextWrong = wrongInTask + 1;
    setWrongInTask(nextWrong);
    setRoundWrongTotal((w) => w + 1);
    if (nextWrong >= 2) setHintLevel(2);
    else setHintLevel(1);

    const msg = ENCOURAGE_MESSAGES[nextWrong % ENCOURAGE_MESSAGES.length];
    setFeedback({ type: 'encourage', text: msg });
    speakSlovak(msg, progress.settings.speechEnabled);

    onRecordAttempt({
      correct: false,
      targetLetter: letterUpper,
      gameType: currentTask.gameId,
      hintsUsed: 0,
      attemptsUsed: nextWrong,
    });
  };

  const handleHintUsed = () => {
    setHintsInTask((h) => h + 1);
    setHintLevel((lvl) => Math.max(lvl, 1));
  };

  const handlePlayAgain = () => {
    setCelebrationData(null);
    setTasks(generateForestSessionTasks(progress.settings, specificGame, focusLetter));
    setTaskIndex(0);
    setWrongInTask(0);
    setHintsInTask(0);
    setHintLevel(0);
    setRoundFirstTry(0);
    setRoundWrongTotal(0);
    setPlayedGames(new Set());
    setFeedback(null);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onBackToHub();
          }}
          className="min-h-[48px] px-4 py-2 rounded-2xl bg-white hover:bg-emerald-50 border-2 border-emerald-200 text-slate-800 font-semibold text-base flex items-center gap-2 shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Späť do Lesa písmeniek</span>
        </button>

        <div className="flex items-center gap-4">
          {progress.settings.timeLimitEnabled && (
            <span className="flex items-center gap-1.5 text-sm font-bold text-slate-700 tabular-nums">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>{secondsLeft}s</span>
            </span>
          )}

          <div className="flex items-center gap-2">
            {tasks.map((t, idx) => (
              <div
                key={t.id}
                className={`h-3.5 rounded-full transition-all ${
                  idx < taskIndex
                    ? 'w-7 bg-emerald-500'
                    : idx === taskIndex
                      ? 'w-9 bg-amber-500'
                      : 'w-3.5 bg-emerald-200'
                }`}
              />
            ))}
            <span className="ml-1 text-sm font-bold text-slate-600 tabular-nums">
              {taskIndex + 1} / {tasks.length}
            </span>
          </div>
        </div>
      </div>

      {/* Companion Prompt Banner */}
      <section className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={WORLD_IMAGES.forest}
            alt="Les písmeniek"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-emerald-200 shrink-0"
          />
          <div className="space-y-1">
            <p className="text-sm font-bold text-emerald-800">
              {currentGameInfo?.title} · {DIFFICULTY_INFO[progress.settings.difficulty].title}
            </p>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
              {currentTask?.prompt}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => currentTask && speakSlovak(currentTask.speech, true)}
          className="min-h-[52px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-base flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Vypočuť zadanie</span>
        </button>
      </section>

      {/* Gentle Feedback Strip */}
      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border-2 px-5 py-3.5 flex items-center justify-center gap-3 font-display text-lg sm:text-xl font-bold animate-gentle-pop ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          ) : (
            <Heart className="w-6 h-6 text-amber-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Active Mini-Game Canvas */}
      <section className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-8 shadow-sm min-h-[380px]">
        {currentTask?.gameId === 'hide_seek' && (
          <ForestGame1HideSeek
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onHintUsed={handleHintUsed}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}

        {currentTask?.gameId === 'twins' && (
          <ForestGame2Twins
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onHintUsed={handleHintUsed}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}

        {currentTask?.gameId === 'initial_sound' && (
          <ForestGame3InitialSound
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onHintUsed={handleHintUsed}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}

        {currentTask?.gameId === 'balloons' && (
          <ForestGame4Balloons
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}

        {currentTask?.gameId === 'build_letter' && (
          <ForestGame5BuildLetter
            key={currentTask.id}
            task={currentTask}
            difficulty={progress.settings.difficulty}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}

        {currentTask?.gameId === 'pexeso' && (
          <ForestGame6Pexeso
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}
      </section>

      {celebrationData && (
        <CelebrationModal
          worldTitle="Les písmeniek"
          earnedStars={celebrationData.earnedStars}
          earnedDiamonds={celebrationData.earnedDiamonds}
          roundCorrect={roundFirstTry}
          totalTasks={tasks.length}
          newAnimalIds={celebrationData.newlyUnlockedAnimals}
          newAccessoryIds={celebrationData.newlyUnlockedAccessories}
          newZoneIds={celebrationData.newlyUnlockedZones}
          newBadgeIds={celebrationData.newlyUnlockedBadges}
          onPlayAgain={handlePlayAgain}
          onBackToMap={onBackToHub}
        />
      )}
    </main>
  );
};
