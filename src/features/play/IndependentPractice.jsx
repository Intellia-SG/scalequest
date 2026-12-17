// src/features/play/IndependentPractice.jsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

export default function IndependentPractice({ questions, worldAccent, onAnswerResult, onComplete }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);
  const timeoutRef = useRef(null);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  React.useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
      sounds.correct();
      const newStreak = streak + 1;
      setStreak(newStreak);
      const gained = newStreak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerResult?.({ isCorrect: true, xpDelta: gained });
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      timeoutRef.current = setTimeout(() => setPopups((p) => p.slice(1)), 1300);
    } else {
      sounds.wrong();
      setStreak(0);
      onAnswerResult?.({ isCorrect: false, xpDelta: 0 });
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast) {
      onComplete?.({ xp, correct, total: questions.length, streak });
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  if (!question) return null;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 960, display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 0, overflow: 'hidden' }}>
      <div className="hud" style={{ flexShrink: 0 }}>
        <div className="hud-item">📝 {index + 1} / {questions.length}</div>
        <div className="hud-item">⭐ {xp} XP</div>
        {streak >= 2 && <div className="hud-item">🔥 {streak} Streak</div>}
        <div className="hud-item">✅ {correct}</div>
      </div>

      <div className="progress-bar-track" style={{ flexShrink: 0 }}>
        <div className="progress-bar-fill" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <div className="play-question-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint={false}
              worldAccent={worldAccent}
              actionButton={
                !confirmed ? (
                  <Button variant="primary" onClick={handleConfirm} disabled={selected === null} style={{ width: '100%' }}>
                    Check Answer ✓
                  </Button>
                ) : null
              }
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question?.correctAnswer}
        message={selected === question?.correctAnswer ? 'Brilliant! Keep going! 🎉' : 'Almost! Check the scale and read carefully.'}
        explanation={confirmed ? question?.explanation : null}
        onDismiss={handleDismiss}
        autoAdvanceMs={selected === question?.correctAnswer ? 1600 : undefined}
        dismissLabel={isLast ? 'See Results →' : 'Next Question →'}
      />

      <XPPopup popups={popups} />
    </div>
  );
}
