// src/features/play/GuidedPractice.jsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

export default function GuidedPractice({ questions, worldAccent, onAnswerResult, onComplete }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);
  const timeoutRef = useRef(null);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  React.useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    const ok = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (ok) {
      sounds.correct();
      setXp((x) => x + XP_REWARDS.CORRECT);
      setCorrect((c) => c + 1);
      onAnswerResult?.({ isCorrect: true, xpDelta: XP_REWARDS.CORRECT });
      setPopups((p) => [...p, { id: Date.now(), amount: XP_REWARDS.CORRECT, x: '50%', y: '40%' }]);
      timeoutRef.current = setTimeout(() => setPopups((p) => p.slice(1)), 1300);
    } else {
      sounds.wrong();
      onAnswerResult?.({ isCorrect: false, xpDelta: 0 });
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast) {
      onComplete?.({ xp, correct, total: questions.length });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!question) return null;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 960, display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 0, overflow: 'hidden' }}>
      <div className="hud" style={{ flexShrink: 0 }}>
        <div className="hud-item">📝 {index + 1} / {questions.length}</div>
        <div className="hud-item">⭐ {xp} XP</div>
        <div className="hud-item">✅ {correct}</div>
      </div>

      <div className="progress-bar-track" style={{ flexShrink: 0 }}>
        <div className="progress-bar-fill" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <div className="play-question-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint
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
        message={selected === question?.correctAnswer ? "Excellent! You've got it! 🎉" : "Not quite — let's check the scale!"}
        explanation={confirmed ? question?.explanation : null}
        onDismiss={handleDismiss}
        autoAdvanceMs={selected === question?.correctAnswer ? 1600 : undefined}
        dismissLabel={isLast ? 'See Results →' : 'Next Question →'}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
