// src/features/play/PlayPhase.jsx
import React, { useState, useCallback } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import GuidedPractice      from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge      from './TimedChallenge.jsx';
import BossBattle          from './BossBattle.jsx';
import Button              from '../../components/Button.jsx';
import { WORLDS, PLAY_MODES, BADGES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';

function StarRow({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.15rem', margin: 0 }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

export default function PlayPhase({
  onComplete,
  playNarration,
  xp = 0,
  streak = 0,
  badges = [],
  worldResults = [null, null, null],
  onUpdateScore,
}) {
  const [screen, setScreen] = useState('worlds'); // 'worlds' | 'modes' | 'playing' | 'worldComplete'
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);
  const [showBadges, setShowBadges] = useState(false);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const handleWorldSelect = (w) => {
    setSelectedWorld(w);
    setScreen('modes');
  };

  const handleModeSelect = (m) => {
    setSelectedMode(m);
    setQuestions(
      generateModeQuestions(selectedWorld.id, m.questionCount, { excludeHard: m.id === 'guided' })
    );
    setScreen('playing');
  };

  const handleGameComplete = useCallback(
    (result) => {
      setLastResult(result);
      const stars = calcStars(result.correct, result.total);
      onUpdateScore?.({
        worldIdx: selectedWorld.id,
        stars,
      });
      setScreen('worldComplete');
    },
    [selectedWorld, onUpdateScore]
  );

  const renderGame = () => {
    const props = {
      questions,
      worldAccent: selectedWorld?.accent,
      onAnswerResult: (res) => onUpdateScore?.(res),
      onComplete: handleGameComplete,
      playNarration,
    };
    switch (selectedMode?.id) {
      case 'guided':      return <GuidedPractice      {...props} />;
      case 'independent': return <IndependentPractice {...props} />;
      case 'timed':       return <TimedChallenge      {...props} />;
      case 'boss':        return <BossBattle          {...props} world={selectedWorld} />;
      default:            return null;
    }
  };

  const badgeSet = new Set(badges);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 h-full">
      <FloatingSymbols />

      <div className="w-full max-w-5xl max-h-[calc(100dvh-var(--header-h,64px)-14px)] h-full glass-card flex flex-col items-center fade-in-up z-20 my-auto py-2.5 sm:py-3 px-4 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl">
        <div className="phase-band phase-band--play shrink-0" />

        {/* VIEW 1: WORLD SELECTION */}
        {screen === 'worlds' && (
          <div className="w-full flex flex-col flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5 mb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-black text-lg sm:text-2xl text-emerald-200 leading-tight">
                    Play Worlds — 100 Bar Graph Challenges
                  </h2>
                  <p className="text-xs text-emerald-300 font-bold">
                    Pick a world below to practise reading, comparing, and solving!
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowBadges(true)}
                  className="bg-[#14082c] border border-purple-400/40 rounded-full px-3 py-1 text-xs font-display font-black text-white hover:border-amber-400 transition cursor-pointer"
                >
                  🎖️ {badges.length}/{BADGES.length} Badges
                </button>
                <div className="bg-[#14082c] border border-emerald-400/40 rounded-full px-3 py-1 text-xs font-display font-black text-amber-300">
                  ⭐ {totalStars}/9
                </div>
                <div className="bg-[#14082c] border border-amber-400/40 rounded-full px-3 py-1 text-xs font-display font-black text-amber-200">
                  ✨ {xp} XP
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 flex-1 min-h-0 overflow-y-auto py-1">
              {WORLDS.map((world) => {
                const stars = worldResults[world.id] || 0;
                return (
                  <button
                    key={world.id}
                    type="button"
                    onClick={() => handleWorldSelect(world)}
                    style={{ borderColor: `${world.accent}66` }}
                    className="bg-[#12072a]/95 hover:bg-[#1e1044] border-2 rounded-2xl p-4 flex flex-col items-center justify-between text-center transition-all hover:-translate-y-1 shadow-xl cursor-pointer gap-2"
                  >
                    <div className="w-full flex items-center justify-between text-[11px] font-mono font-bold text-slate-300">
                      <span className="bg-white/10 px-2 py-0.5 rounded-md">World {world.id + 1}</span>
                      <span style={{ color: world.accent }} className="font-black">
                        {stars > 0 ? `${stars}★ Earned` : 'OPEN'}
                      </span>
                    </div>

                    <div className="text-4xl sm:text-5xl my-1">{world.emoji}</div>

                    <div>
                      <h3 className="font-display font-black text-base sm:text-lg mb-1" style={{ color: world.accent }}>
                        {world.name}
                      </h3>
                      <p className="text-xs text-slate-300 font-semibold leading-snug">
                        {world.description}
                      </p>
                    </div>

                    <div className="w-full pt-2 border-t border-white/10 flex flex-col items-center gap-1">
                      <StarRow stars={stars} />
                      <span className="text-xs font-display font-black text-emerald-300">
                        Play Modes →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="w-full flex items-center justify-end pt-2.5 border-t border-white/15 shrink-0">
              <button
                type="button"
                onClick={onComplete}
                className="btn-gold text-xs sm:text-sm py-2 px-6"
              >
                Go to Reflect Quiz 📝 →
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: MODE SELECTOR */}
        {screen === 'modes' && selectedWorld && (
          <div className="w-full flex flex-col flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex items-center justify-between border-b border-white/15 pb-2.5 mb-3 shrink-0">
              <button
                type="button"
                onClick={() => setScreen('worlds')}
                className="btn-secondary text-xs py-1.5 px-4"
              >
                ← Worlds
              </button>
              <h2 className="font-display font-black text-base sm:text-xl text-white">
                {selectedWorld.emoji} {selectedWorld.name}
              </h2>
              <span className="text-xs font-mono font-bold text-amber-300">
                Choose a Mode
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 min-h-0 overflow-y-auto py-1 max-w-3xl w-full mx-auto">
              {PLAY_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleModeSelect(mode)}
                  className="bg-[#12072a]/95 hover:bg-[#1e1044] border-2 border-purple-400/35 hover:border-amber-400/70 rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all hover:-translate-y-1 shadow-lg cursor-pointer gap-1.5"
                >
                  <span className="text-3xl sm:text-4xl">{mode.icon}</span>
                  <h3 className="font-display font-black text-base sm:text-lg text-amber-300">
                    {mode.name}
                  </h3>
                  <p className="text-xs text-slate-300 font-semibold">{mode.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: ACTIVE GAME */}
        {screen === 'playing' && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            <div className="w-full max-w-[960px] flex items-center justify-between border-b border-white/15 pb-1.5 mb-1.5 shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setScreen('modes')}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
              >
                ← Modes
              </button>
              <span className="font-display font-black text-xs sm:text-sm text-white truncate">
                {selectedWorld?.emoji} {selectedWorld?.name} ·{' '}
                <span style={{ color: selectedWorld?.accent }}>{selectedMode?.name}</span>
              </span>
              <div className="flex items-center gap-1.5 text-xs font-display font-black text-amber-300 shrink-0">
                {streak >= 2 && <span>🔥{streak}</span>}
                <span>✨{xp} XP</span>
              </div>
            </div>

            {renderGame()}
          </div>
        )}

        {/* VIEW 4: WORLD COMPLETE */}
        {screen === 'worldComplete' && lastResult && selectedWorld && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4">
            <div className="text-5xl">{selectedWorld.emoji}</div>
            <h2 className="font-display font-black text-2xl text-amber-300">
              {selectedWorld.name} Complete!
            </h2>
            <StarRow stars={calcStars(lastResult.correct, lastResult.total)} />
            <p className="text-sm font-bold text-slate-200">
              {lastResult.correct} / {lastResult.total} correct · +{lastResult.xp} XP earned!
            </p>
            {lastResult.boss && !lastResult.lost && (
              <p className="text-sm font-display font-black text-amber-300">
                👑 Boss Defeated! +{XP_REWARDS.BOSS_WIN} Bonus XP!
              </p>
            )}
            <div className="flex flex-wrap gap-2.5 justify-center mt-2">
              <Button variant="outline" size="sm" onClick={() => handleModeSelect(selectedMode)}>
                🔄 Play Again
              </Button>
              <Button variant="outline" size="sm" onClick={() => setScreen('worlds')}>
                🌍 All Worlds
              </Button>
              <Button variant="primary" size="sm" onClick={onComplete}>
                📝 Go to Reflect
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Badges Modal */}
      {showBadges && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md fade-in-up">
          <div className="w-full max-w-xl bg-[#160b38]/95 border-2 border-purple-400/50 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[82vh] overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">🎖️</span>
                <div>
                  <h3 className="font-display font-black text-lg text-white">ScaleQuest Badges</h3>
                  <p className="text-xs text-slate-300 font-bold">
                    {badgeSet.size} of {BADGES.length} Unlocked
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBadges(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto flex-1">
              {BADGES.map((b) => {
                const unlocked = badgeSet.has(b.id);
                return (
                  <div
                    key={b.id}
                    className={`p-3 rounded-2xl border-2 flex items-center gap-3 ${
                      unlocked
                        ? 'border-amber-400/60 bg-[#25154c]/90 text-white'
                        : 'border-white/10 bg-[#100726]/50 text-slate-400 opacity-60'
                    }`}
                  >
                    <span className="text-2xl">{unlocked ? b.icon : '🔒'}</span>
                    <div className="text-left">
                      <div className="font-display font-extrabold text-sm">{b.name}</div>
                      <div className="text-xs text-slate-300">{b.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
