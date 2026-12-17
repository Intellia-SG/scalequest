// src/features/reflect/ReflectPhase.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import ProgressRing from '../../components/ProgressRing.jsx';
import BarGraphDisplay from '../../components/BarGraphDisplay.jsx';
import { getReflectQuestions } from '../../core/questions/questionFactory.js';
import { WORLDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

const TAKEAWAYS = [
  { icon: '📏', text: 'Always check the SCALE first (e.g., 1 line = 2, 5, 10, or 20).' },
  { icon: '✖️', text: 'Lines × Scale = Real Value — never just read the line number!' },
  { icon: '📊', text: 'Collect items into a Data Table before growing each bar to its gridline.' },
  { icon: '➕', text: 'Subtract to compare two bars; add all bars together to find the total!' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: 'I can read and build any scaled bar graph!' },
  { emoji: '👍', text: 'I understand the scale and can solve most questions.' },
  { emoji: '📚', text: "I'm still learning and want a bit more practice." },
];

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered || sel !== null) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 350);
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="font-display font-extrabold text-sm sm:text-base text-white text-center leading-snug">
        {question.questionText}
      </p>

      {question.graph && (
        <div className="max-w-md w-full mx-auto">
          <BarGraphDisplay
            {...question.graph}
            size="xs"
            highlightCategoryId={question.highlightCategoryId}
            showValues={sel !== null}
            showScaleNote={question.graph.showScaleNote ?? true}
          />
        </div>
      )}

      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn py-2.5 text-sm';
          if (answered || sel !== null) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          }
          return (
            <button key={String(opt)} type="button" className={cls} onClick={() => pick(opt)}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({
  onHome,
  onRestart,
  xp = 0,
  bestStreak = 0,
  worldResults = [null, null, null],
}) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);
  const questions = useMemo(() => getReflectQuestions(3), []);
  const total = questions.length;

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (qIndex + 1 >= total) {
      setTimeout(() => setScreen('confidence'), 400);
      return;
    }
    setTimeout(() => setQIndex((i) => i + 1), 450);
  };

  const handleConfidence = (i) => {
    setConfidence(i);
    sounds.badge();
    setTimeout(() => setScreen('results'), 350);
  };

  const correctCount = answers.filter(Boolean).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
  const totalWorldStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 h-full">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,64px)-16px)] reflect-card bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect shrink-0" />

        <h2 className="font-display font-black text-xl sm:text-2xl text-white mb-3 flex items-center gap-2 shrink-0">
          <span>🏆</span>
          <span>Reflect &amp; Bar Graph Scorecard</span>
        </h2>

        {screen === 'quiz' && questions[qIndex] && (
          <div className="w-full max-w-2xl flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-display font-bold text-amber-300">
              <span>📝 Quick Check Quiz</span>
              <span>Question {qIndex + 1} of {total}</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${(qIndex / total) * 100}%` }} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={qIndex}
                className="bg-[#1e1044]/95 border border-purple-400/35 rounded-2xl p-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <ReflectQuestion
                  question={questions[qIndex]}
                  onAnswer={handleAnswer}
                  answered={answers.length > qIndex}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {screen === 'confidence' && (
          <div className="w-full max-w-xl bg-[#1e1044]/95 border border-purple-400/35 rounded-2xl p-5 text-center flex flex-col gap-3">
            <h3 className="font-display font-black text-lg text-amber-300">
              🦊 Scout asks: How do you feel about scaled bar graphs?
            </h3>
            <div className="flex flex-col gap-2.5">
              {CONFIDENCE_OPTIONS.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleConfidence(i)}
                  className={`option-btn flex items-center gap-3 text-left px-4 py-3 ${
                    confidence === i ? 'selected' : ''
                  }`}
                >
                  <span className="text-2xl">{opt.emoji}</span>
                  <span className="text-sm sm:text-base">{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === 'results' && (
          <div className="w-full flex flex-col items-center gap-3.5 fade-in-up">
            {/* Top Score Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
              <div className="bg-[#1a0e42] border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center">
                <ProgressRing value={pct} displayValue={`${correctCount}/${total}`} label="Quiz" size={72} strokeWidth={7} />
              </div>
              <div className="bg-[#1a0e42] border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-xl">✨</span>
                <span className="font-display font-black text-2xl text-amber-400">{xp}</span>
                <span className="text-xs font-bold text-slate-300">Total XP</span>
              </div>
              <div className="bg-[#1a0e42] border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-xl">⭐</span>
                <span className="font-display font-black text-2xl text-amber-400">{totalWorldStars}/9</span>
                <span className="text-xs font-bold text-slate-300">World Stars</span>
              </div>
              <div className="bg-[#1a0e42] border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-xl">🔥</span>
                <span className="font-display font-black text-2xl text-amber-400">{bestStreak}</span>
                <span className="text-xs font-bold text-slate-300">Best Streak</span>
              </div>
            </div>

            {/* World Breakdown */}
            <div className="grid grid-cols-3 gap-2 w-full">
              {WORLDS.map((w, idx) => (
                <div key={w.id} className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-2 text-center">
                  <div className="text-xs font-display font-bold text-slate-200 truncate">
                    {w.emoji} {w.name}
                  </div>
                  <div className="text-xs font-black text-amber-300 mt-0.5">
                    {worldResults[idx] ? `${worldResults[idx]}★` : 'Not played yet'}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            <div className="w-full bg-[#1a0e42]/90 border border-purple-400/30 rounded-2xl p-3.5 text-left">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-black text-sm text-amber-300">
                  📌 What You Mastered Today ({stars}★ Quiz)
                </h3>
                <span className="font-mono text-xs font-black text-cyan-300">
                  Lines × Scale = Real Value
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TAKEAWAYS.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-bold text-slate-200">
                    <span className="text-base shrink-0">{t.icon}</span>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 justify-center pt-1">
              <button type="button" onClick={onRestart} className="btn-secondary text-xs sm:text-sm py-2 px-5">
                🔄 Play Again
              </button>
              <button type="button" onClick={onHome} className="btn-gold text-xs sm:text-sm py-2 px-6">
                🏠 Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
