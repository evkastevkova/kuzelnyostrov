import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Heart, Volume2 } from 'lucide-react';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, WORLDS } from '../data/curriculum';
import { GameProgress, TaskOutcome, WorldId } from '../types/game';
import {
  playCelebrationSound,
  playGentleNudgeSound,
  playSuccessSound,
  speakSlovak,
  stopSpeaking,
} from '../utils/audio';
import { GameTask, generateRoundTasks } from '../utils/taskGenerator';
import { CelebrationModal } from './CelebrationModal';
import { ChoiceAndSoundTasks } from './games/ChoiceAndSoundTasks';
import { CountingAndFeedingTasks } from './games/CountingAndFeedingTasks';
import { MatchingAndLineTasks } from './games/MatchingAndLineTasks';
import { MovingCatchAndPexesoTasks } from './games/MovingCatchAndPexesoTasks';
import { SortingPuzzleAndDiffTasks } from './games/SortingPuzzleAndDiffTasks';

interface WorldPlaySessionProps {
  worldId: WorldId;
  progress: GameProgress;
  onRecordAttempt: (outcome: TaskOutcome) => void;
  onCompleteRound: (
    world: WorldId,
    roundCorrect: number,
    roundWrong: number
  ) => {
    earnedStars: number;
    earnedDiamonds: number;
    newlyUnlockedAnimals: string[];
    newlyUnlockedBadges: string[];
  };
  onBackToMap: () => void;
}

export const WorldPlaySession: React.FC<WorldPlaySessionProps> = ({
  worldId,
  progress,
  onRecordAttempt,
  onCompleteRound,
  onBackToMap,
}) => {
  const world = WORLDS.find((w) => w.id === worldId) || WORLDS[0];
  const [tasks, setTasks] = useState<GameTask[]>(() =>
    generateRoundTasks(worldId, progress.settings)
  );
  const [taskIndex, setTaskIndex] = useState(0);
  const [wrongInTask, setWrongInTask] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'encourage'; text: string } | null>(
    null
  );
  const [roundFirstTryCorrect, setRoundFirstTryCorrect] = useState(0);
  const [roundWrongTotal, setRoundWrongTotal] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const [celebrationData, setCelebrationData] = useState<{
    earnedStars: number;
    earnedDiamonds: number;
    newlyUnlockedAnimals: string[];
    newlyUnlockedBadges: string[];
  } | null>(null);

  const currentTask = tasks[taskIndex];

  useEffect(() => {
    if (!currentTask) return;
    speakSlovak(currentTask.speech, progress.settings.speechEnabled);
    return () => {
      stopSpeaking();
    };
  }, [currentTask, progress.settings.speechEnabled]);

  const handleCorrect = (targetLetter?: string, targetNumber?: number) => {
    if (transitioning) return;
    setTransitioning(true);

    playSuccessSound(progress.settings.soundEnabled);
    const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
    setFeedback({ type: 'success', text: praise });
    speakSlovak(praise, progress.settings.speechEnabled);

    const wasFirstTry = wrongInTask === 0;
    const nextFirstTry = wasFirstTry ? roundFirstTryCorrect + 1 : roundFirstTryCorrect;
    if (wasFirstTry) setRoundFirstTryCorrect(nextFirstTry);

    onRecordAttempt({
      correct: true,
      targetLetter,
      targetNumber,
      attemptsUsed: wrongInTask + 1,
    });

    window.setTimeout(() => {
      setFeedback(null);
      setWrongInTask(0);
      setHintLevel(0);
      setTransitioning(false);

      if (taskIndex + 1 < tasks.length) {
        setTaskIndex((i) => i + 1);
      } else {
        playCelebrationSound(progress.settings.soundEnabled);
        const reward = onCompleteRound(worldId, nextFirstTry, roundWrongTotal);
        setCelebrationData(reward);
        speakSlovak(
          `Výborná práca! Dokončil si dobrodružstvo vo svete ${world.title}!`,
          progress.settings.speechEnabled
        );
      }
    }, 1200);
  };

  const handleWrong = (targetLetter?: string, targetNumber?: number) => {
    if (transitioning) return;
    playGentleNudgeSound(progress.settings.soundEnabled);

    const nextWrongInTask = wrongInTask + 1;
    setWrongInTask(nextWrongInTask);
    setRoundWrongTotal((w) => w + 1);

    // Automatically simplify and give visual + spoken hint on repeated mistakes
    if (nextWrongInTask >= 2) {
      setHintLevel(2);
    } else if (nextWrongInTask >= 1) {
      setHintLevel(1);
    }

    const msg = ENCOURAGE_MESSAGES[nextWrongInTask % ENCOURAGE_MESSAGES.length];
    setFeedback({ type: 'encourage', text: msg });
    speakSlovak(msg, progress.settings.speechEnabled);

    onRecordAttempt({
      correct: false,
      targetLetter,
      targetNumber,
      attemptsUsed: nextWrongInTask,
    });
  };

  const handlePlayAgain = () => {
    setCelebrationData(null);
    setTasks(generateRoundTasks(worldId, progress.settings));
    setTaskIndex(0);
    setWrongInTask(0);
    setHintLevel(0);
    setRoundFirstTryCorrect(0);
    setRoundWrongTotal(0);
    setFeedback(null);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top World Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onBackToMap();
          }}
          className="min-h-[48px] px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-200 text-slate-800 font-semibold text-base flex items-center gap-2 shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Späť na mapu</span>
        </button>

        {/* Progress Dots */}
        <div className="flex items-center gap-2.5" aria-label="Postup v hre">
          {tasks.map((t, idx) => (
            <div
              key={t.id}
              className={`h-3.5 rounded-full transition-all ${
                idx < taskIndex
                  ? 'w-8 bg-emerald-500'
                  : idx === taskIndex
                    ? 'w-10 bg-amber-500'
                    : 'w-3.5 bg-amber-200'
              }`}
            />
          ))}
          <span className="ml-2 text-sm font-bold text-slate-600 tabular-nums">
            {taskIndex + 1} / {tasks.length}
          </span>
        </div>
      </div>

      {/* World Companion & Spoken Prompt Banner */}
      <section className="bg-white rounded-3xl border-2 border-amber-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={world.image}
            alt={world.title}
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-200 shrink-0"
          />
          <div className="space-y-1">
            <p className="text-sm font-bold text-amber-800">
              {world.title} · {world.companionName}
            </p>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
              {currentTask?.prompt}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => currentTask && speakSlovak(currentTask.speech, true)}
          className="min-h-[52px] px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-base flex items-center gap-2 shadow-sm transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="w-5 h-5" />
          <span>Vypočuť zadanie</span>
        </button>
      </section>

      {/* Gentle Encouraging Feedback Strip */}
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

      {/* Active Interactive Game Stage */}
      <section className="bg-white rounded-3xl border-2 border-amber-200 p-5 sm:p-8 shadow-sm min-h-[360px]">
        {currentTask && (currentTask.kind === 'find_letter' || currentTask.kind === 'spot_same_letters' || currentTask.kind === 'monster_sound_choice') && (
          <ChoiceAndSoundTasks
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={(l) => handleCorrect(l, undefined)}
            onWrong={(l) => handleWrong(l, undefined)}
          />
        )}

        {currentTask && (currentTask.kind === 'case_match_lines' || currentTask.kind === 'pirate_chest_key') && (
          <MatchingAndLineTasks
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={(l) => handleCorrect(l, undefined)}
            onWrong={(l) => handleWrong(l, undefined)}
          />
        )}

        {currentTask && (currentTask.kind === 'catch_moving_letter' || currentTask.kind === 'memory_pexeso') && (
          <MovingCatchAndPexesoTasks
            key={currentTask.id}
            task={currentTask}
            hintLevel={hintLevel}
            soundEnabled={progress.settings.soundEnabled}
            speechEnabled={progress.settings.speechEnabled}
            onCorrect={(l) => handleCorrect(l, undefined)}
            onWrong={(l) => handleWrong(l, undefined)}
          />
        )}

        {currentTask &&
          (currentTask.kind === 'count_objects' ||
            currentTask.kind === 'feed_animal_count' ||
            currentTask.kind === 'compare_quantity' ||
            currentTask.kind === 'order_numbers') && (
            <CountingAndFeedingTasks
              key={currentTask.id}
              task={currentTask}
              hintLevel={hintLevel}
              soundEnabled={progress.settings.soundEnabled}
              speechEnabled={progress.settings.speechEnabled}
              onCorrect={(n) => handleCorrect(undefined, n)}
              onWrong={(n) => handleWrong(undefined, n)}
            />
          )}

        {currentTask &&
          (currentTask.kind === 'sort_baskets' ||
            currentTask.kind === 'word_puzzle' ||
            currentTask.kind === 'spot_difference') && (
            <SortingPuzzleAndDiffTasks
              key={currentTask.id}
              task={currentTask}
              hintLevel={hintLevel}
              soundEnabled={progress.settings.soundEnabled}
              speechEnabled={progress.settings.speechEnabled}
              onCorrect={(l) => handleCorrect(l, undefined)}
              onWrong={(l) => handleWrong(l, undefined)}
            />
          )}
      </section>

      {celebrationData && (
        <CelebrationModal
          worldTitle={world.title}
          earnedStars={celebrationData.earnedStars}
          earnedDiamonds={celebrationData.earnedDiamonds}
          roundCorrect={roundFirstTryCorrect}
          totalTasks={tasks.length}
          newAnimalIds={celebrationData.newlyUnlockedAnimals}
          newBadgeIds={celebrationData.newlyUnlockedBadges}
          onPlayAgain={handlePlayAgain}
          onBackToMap={onBackToMap}
        />
      )}
    </main>
  );
};
