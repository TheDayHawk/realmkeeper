import React, { useState, useEffect, useCallback } from 'react';
import ParticleBackground from './components/ParticleBackground.jsx';
import TopHud from './components/TopHud.jsx';
import ToastContainer from './components/ToastContainer.jsx';
import ConfettiBurst from './components/ConfettiBurst.jsx';
import HelpModal from './components/HelpModal.jsx';

import LandingScreen from './screens/LandingScreen.jsx';
import CharacterSelectScreen from './screens/CharacterSelectScreen.jsx';
import DashboardScreen from './screens/DashboardScreen.jsx';
import QuestBoardScreen from './screens/QuestBoardScreen.jsx';
import QuestExecutionScreen from './screens/QuestExecutionScreen.jsx';
import GuardianVerdictScreen from './screens/GuardianVerdictScreen.jsx';
import BossBattleScreen from './screens/BossBattleScreen.jsx';
import ProfileHistoryScreen from './screens/ProfileHistoryScreen.jsx';

import { INITIAL_QUESTS } from './data/quests.js';
import { REGIONS } from './data/regions.js';
import { ACHIEVEMENTS } from './data/achievements.js';
import { DIFFICULTY_CONFIG, BOSS_MAX_HP, getLevelFromXp } from './utils/rewards.js';
import {
  loadGameState,
  saveGameState,
  resetGameState,
  computeUnlockedRegions,
} from './utils/storage.js';
import {
  setSoundMuted,
  playClick,
  playStartQuest,
  playVerifiedSuccess,
  playRejected,
  playBossHit,
} from './utils/sound.js';

export default function App() {
  const [gameState, setGameState] = useState(() => loadGameState());
  const [screen, setScreen] = useState(() => (gameState.hasStarted ? 'dashboard' : 'landing'));
  const [selectedRegionId, setSelectedRegionId] = useState('all');

  // Active mission state
  const [activeQuest, setActiveQuest] = useState(null);
  const [activeMissionId, setActiveMissionId] = useState(null);
  const [submittedMissionIds, setSubmittedMissionIds] = useState(() => new Set());

  // AI Guardian Verdict state
  const [inspecting, setInspecting] = useState(false);
  const [verdictResult, setVerdictResult] = useState(null);
  const [verdictError, setVerdictError] = useState('');
  const [evidencePair, setEvidencePair] = useState({ beforeImage: null, afterImage: null });
  const [restorationDelta, setRestorationDelta] = useState({ before: 0, after: 0 });
  const [newlyUnlockedRegions, setNewlyUnlockedRegions] = useState([]);

  // UI overlays
  const [toasts, setToasts] = useState([]);
  const [confettiActive, setConfettiActive] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  // Persist game state & sync mute
  useEffect(() => {
    saveGameState(gameState);
    setSoundMuted(gameState.soundMuted);
  }, [gameState]);

  const addToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 2100);
  }, []);

  const allQuests = [...INITIAL_QUESTS, ...(gameState.customQuests || [])];

  const handleBeginJourney = () => {
    playClick();
    setScreen('character');
  };

  const handleStartAdventure = ({ username, characterId }) => {
    playStartQuest();
    setGameState((prev) => ({
      ...prev,
      hasStarted: true,
      username,
      characterId,
    }));
    setScreen('dashboard');
    addToast(`Welcome to Aetheria, ${username}!`, 'success');
  };

  const handleNavigate = (targetScreen) => {
    playClick();
    if (targetScreen === 'quests') {
      setSelectedRegionId('all');
    }
    setScreen(targetScreen);
  };

  const handleSelectRegion = (regionId) => {
    playClick();
    setSelectedRegionId(regionId);
    setScreen('quests');
  };

  const handleStartQuest = (quest) => {
    playStartQuest();
    const instanceId = `mission_${quest.id}_${Date.now()}`;
    setActiveQuest(quest);
    setActiveMissionId(instanceId);
    setVerdictResult(null);
    setVerdictError('');
    setScreen('execute');
  };

  const handleCreateCustomQuest = (newQuest) => {
    playClick();
    setGameState((prev) => ({
      ...prev,
      customQuests: [newQuest, ...(prev.customQuests || [])],
    }));
    addToast(`Custom quest "${newQuest.name}" added to the Guild Board!`, 'success');
  };

  const handleSubmitToGuardian = async ({ quest, beforeImage, afterImage, withinTimeLimit }) => {
    if (!activeMissionId || submittedMissionIds.has(activeMissionId)) {
      addToast('This mission instance has already been claimed.', 'warning');
      return;
    }

    playClick();
    setEvidencePair({ beforeImage, afterImage });
    setInspecting(true);
    setVerdictResult(null);
    setVerdictError('');
    setScreen('verdict');

    try {
      const response = await fetch('/api/verify-chore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questName: quest.name,
          questDescription: quest.description,
          difficulty: quest.difficulty,
          expectedOutcome: quest.expectedOutcome,
          beforeImage,
          afterImage,
          withinTimeLimit,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Guardian verification failed.');
      }

      setVerdictResult(data);
      setInspecting(false);

      if (data.verified) {
        playVerifiedSuccess();
        if (data.rewards?.bossDamage > 0) {
          setTimeout(() => playBossHit(), 350);
        }
        triggerConfetti();

        // Mark mission instance claimed so it can't be double-rewarded
        setSubmittedMissionIds((prev) => new Set(prev).add(activeMissionId));

        setGameState((prev) => {
          const prevRestoration = prev.regionRestoration[quest.regionId] || 0;
          const boost = DIFFICULTY_CONFIG[quest.difficulty]?.restorationBoost || 34;
          const nextRestoration = Math.min(100, prevRestoration + boost);
          setRestorationDelta({ before: prevRestoration, after: nextRestoration });

          const nextXp = prev.xp + (data.rewards?.totalXp || 0);
          const nextCoins = prev.coins + (data.rewards?.totalCoins || 0);
          const nextBossHp = Math.max(0, prev.bossHp - (data.rewards?.bossDamage || 0));

          const completionRecord = {
            missionInstanceId: activeMissionId,
            questId: quest.id,
            questName: quest.name,
            regionId: quest.regionId,
            difficulty: quest.difficulty,
            xpEarned: data.rewards?.totalXp || 0,
            coinsEarned: data.rewards?.totalCoins || 0,
            bossDamage: data.rewards?.bossDamage || 0,
            score: data.score,
            withinTimeLimit,
            completedAt: new Date().toISOString(),
          };

          const nextCompleted = [...prev.completedQuests, completionRecord];
          const nextUnlocked = computeUnlockedRegions(nextCompleted.length);
          const unlockedNow = REGIONS.filter(
            (r) => nextUnlocked.includes(r.id) && !prev.unlockedRegions.includes(r.id)
          );
          setNewlyUnlockedRegions(unlockedNow);

          const prevLevel = getLevelFromXp(prev.xp).level;
          const nextLevel = getLevelFromXp(nextXp).level;
          if (nextLevel > prevLevel) {
            addToast(`Level Up! You reached Level ${nextLevel}!`, 'success');
          }

          const draftState = {
            ...prev,
            level: nextLevel,
            xp: nextXp,
            coins: nextCoins,
            bossHp: nextBossHp,
            bossDefeated: nextBossHp <= 0,
            regionRestoration: {
              ...prev.regionRestoration,
              [quest.regionId]: nextRestoration,
            },
            unlockedRegions: nextUnlocked,
            completedQuests: nextCompleted,
          };

          // Evaluate achievements
          const earnedBadges = ACHIEVEMENTS.filter(
            (ach) => !prev.achievements.includes(ach.id) && ach.check(draftState)
          ).map((ach) => ach.id);

          if (earnedBadges.length > 0) {
            earnedBadges.forEach((id) => {
              const achObj = ACHIEVEMENTS.find((a) => a.id === id);
              if (achObj) addToast(`Achievement Unlocked: ${achObj.name}!`, 'success');
            });
          }

          return {
            ...draftState,
            achievements: [...prev.achievements, ...earnedBadges],
          };
        });

        setActiveQuest(null);
        setActiveMissionId(null);
      } else {
        playRejected();
        addToast('The Guardian requires clearer or completed proof.', 'warning');
      }
    } catch (err) {
      playRejected();
      setInspecting(false);
      setVerdictError(err.message || 'Unable to reach the AI Guardian server.');
    }
  };

  const handleResetBoss = () => {
    playClick();
    setGameState((prev) => ({
      ...prev,
      bossHp: BOSS_MAX_HP,
      bossDefeated: false,
    }));
    addToast('The Procrastination Wraith has returned for a rematch!', 'info');
  };

  const handleResetProgress = () => {
    const fresh = resetGameState();
    setGameState(fresh);
    setActiveQuest(null);
    setActiveMissionId(null);
    setScreen('landing');
    addToast('Campaign reset. A new journey awaits!', 'info');
  };

  return (
    <div className="min-h-screen relative text-slate-100">
      <ParticleBackground />
      <ConfettiBurst active={confettiActive} />
      <ToastContainer toasts={toasts} />
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      {gameState.hasStarted && screen !== 'landing' && screen !== 'character' && (
        <TopHud
          gameState={gameState}
          activeScreen={screen}
          onNavigate={handleNavigate}
          onToggleMute={() =>
            setGameState((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
          }
          onOpenHelp={() => setHelpOpen(true)}
        />
      )}

      {screen === 'landing' && <LandingScreen onBegin={handleBeginJourney} />}

      {screen === 'character' && (
        <CharacterSelectScreen
          initialUsername={gameState.username}
          initialCharacter={gameState.characterId}
          onStartAdventure={handleStartAdventure}
        />
      )}

      {screen === 'dashboard' && (
        <DashboardScreen
          gameState={gameState}
          activeQuest={activeQuest}
          onSelectRegion={handleSelectRegion}
          onResumeQuest={() => setScreen('execute')}
          onOpenBoss={() => handleNavigate('boss')}
          onOpenQuests={() => handleNavigate('quests')}
        />
      )}

      {screen === 'quests' && (
        <QuestBoardScreen
          quests={allQuests}
          gameState={gameState}
          selectedRegionId={selectedRegionId}
          onSelectRegion={setSelectedRegionId}
          onStartQuest={handleStartQuest}
          onCreateCustomQuest={handleCreateCustomQuest}
        />
      )}

      {screen === 'execute' && activeQuest && (
        <QuestExecutionScreen
          quest={activeQuest}
          onCancelQuest={() => {
            setActiveQuest(null);
            setActiveMissionId(null);
            setScreen('dashboard');
          }}
          onSubmitToGuardian={handleSubmitToGuardian}
        />
      )}

      {screen === 'verdict' && (
        <GuardianVerdictScreen
          inspecting={inspecting}
          result={verdictResult}
          error={verdictError}
          quest={activeQuest || allQuests.find((q) => q.id === gameState.completedQuests.at(-1)?.questId)}
          beforeImage={evidencePair.beforeImage}
          afterImage={evidencePair.afterImage}
          regionRestorationBefore={restorationDelta.before}
          regionRestorationAfter={restorationDelta.after}
          newlyUnlockedRegions={newlyUnlockedRegions}
          onRetryQuest={() => setScreen(activeQuest ? 'execute' : 'quests')}
          onContinueAdventure={() => setScreen('dashboard')}
        />
      )}

      {screen === 'boss' && (
        <BossBattleScreen
          gameState={gameState}
          onOpenQuests={() => handleNavigate('quests')}
          onResetBoss={handleResetBoss}
        />
      )}

      {screen === 'profile' && (
        <ProfileHistoryScreen
          gameState={gameState}
          onResetProgress={handleResetProgress}
        />
      )}
    </div>
  );
}
