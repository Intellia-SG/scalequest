// src/App.jsx
import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import IntroScreen   from './components/IntroScreen.jsx';
import TopNav        from './components/TopNav.jsx';
import FloatingSymbols from './components/FloatingSymbols.jsx';

import WonderPhase   from './features/wonder/WonderPhase.jsx';
import StoryPhase    from './features/story/StoryPhase.jsx';
import SimulatePhase from './features/simulate/SimulatePhase.jsx';
import PlayPhase     from './features/play/PlayPhase.jsx';
import ReflectPhase  from './features/reflect/ReflectPhase.jsx';

import { useAudio } from './core/audio/useAudio.js';
import { resetSession } from './core/questions/questionFactory.js';
import { checkBadges } from './core/questions/questionBank.js';

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.28 } },
  exit:    { opacity: 0, transition: { duration: 0.18 } },
};

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [slideInfo, setSlideInfo] = useState(null);
  const [simCompleted, setSimCompleted] = useState([false, false, false]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [bossesDefeated, setBossesDefeated] = useState(0);
  const [worldResults, setWorldResults] = useState([null, null, null]);
  const [badges, setBadges] = useState([]);

  const { audioEnabled, toggleAudio, playNarration, stop } = useAudio();

  useEffect(() => {
    const unlocked = checkBadges({
      totalCorrect,
      bestStreak,
      worldResults,
      bossesDefeated,
      badges,
    });
    if (unlocked.length > 0) {
      setBadges((prev) => Array.from(new Set([...prev, ...unlocked.map((b) => b.id)])));
    }
  }, [totalCorrect, bestStreak, worldResults, bossesDefeated, badges]);

  const go = useCallback(
    (targetPhase) => {
      stop();
      if (targetPhase !== 'story') setSlideInfo(null);
      setPhase(targetPhase);
    },
    [stop]
  );

  const advance = useCallback(() => {
    stop();
    const idx = PHASE_ORDER.indexOf(phase);
    if (idx < PHASE_ORDER.length - 1) {
      const next = PHASE_ORDER[idx + 1];
      if (next !== 'story') setSlideInfo(null);
      setPhase(next);
    }
  }, [phase, stop]);

  const resetProgress = useCallback(() => {
    setSimCompleted([false, false, false]);
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setTotalCorrect(0);
    setBossesDefeated(0);
    setWorldResults([null, null, null]);
    setBadges([]);
    setSlideInfo(null);
  }, []);

  const goHome = useCallback(() => {
    stop();
    resetProgress();
    setPhase('intro');
  }, [stop, resetProgress]);

  const restart = useCallback(() => {
    stop();
    resetSession();
    resetProgress();
    setPhase('wonder');
  }, [stop, resetProgress]);

  const handleCompleteStation = useCallback((idx) => {
    setSimCompleted((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
    setXp((x) => x + 20);
  }, []);

  const handleUpdateScore = useCallback(({ isCorrect, xpDelta = 0, worldIdx, stars, bossWon } = {}) => {
    if (xpDelta) setXp((x) => x + xpDelta);
    if (isCorrect === true) {
      setTotalCorrect((c) => c + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else if (isCorrect === false) {
      setStreak(0);
    }
    if (bossWon) setBossesDefeated((b) => b + 1);
    if (worldIdx !== undefined && stars !== undefined) {
      setWorldResults((prev) => {
        const next = [...prev];
        next[worldIdx] = Math.max(next[worldIdx] || 0, stars);
        return next;
      });
    }
  }, []);

  const hasProgress = xp > 0 || simCompleted.some(Boolean) || worldResults.some((r) => r > 0);
  const audioProps = { playNarration, stop, audioEnabled };

  return (
    <div className="app-container h-full w-full flex flex-col relative overflow-hidden">
      <FloatingSymbols />

      {phase !== 'intro' && (
        <TopNav
          phase={phase}
          audioEnabled={audioEnabled}
          onToggleAudio={toggleAudio}
          onHome={goHome}
          onGoPhase={go}
          slideInfo={phase === 'story' ? slideInfo : null}
          hasProgress={hasProgress}
        />
      )}

      <main className="app-main flex-1 flex flex-col min-h-0 w-full overflow-hidden relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 flex flex-col min-h-0 w-full h-full"
          >
            {phase === 'intro' && <IntroScreen onBegin={() => go('wonder')} />}
            {phase === 'wonder' && <WonderPhase onComplete={advance} {...audioProps} />}
            {phase === 'story' && (
              <StoryPhase
                onComplete={advance}
                onSlideChange={(current, total, section) => setSlideInfo({ current, total, section })}
                {...audioProps}
              />
            )}
            {phase === 'simulate' && (
              <SimulatePhase
                onComplete={advance}
                simCompleted={simCompleted}
                onCompleteStation={handleCompleteStation}
                {...audioProps}
              />
            )}
            {phase === 'play' && (
              <PlayPhase
                onComplete={advance}
                xp={xp}
                streak={streak}
                badges={badges}
                worldResults={worldResults}
                onUpdateScore={handleUpdateScore}
                {...audioProps}
              />
            )}
            {phase === 'reflect' && (
              <ReflectPhase
                onHome={goHome}
                onRestart={restart}
                xp={xp}
                bestStreak={bestStreak}
                worldResults={worldResults}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
