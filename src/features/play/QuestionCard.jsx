// src/features/play/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import BarGraphDisplay from '../../components/BarGraphDisplay.jsx';

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
  actionButton = null,
}) {
  const { type, questionText, graph, highlightCategoryId, options, correctAnswer, explanation } = question;
  const topicLabel = type.replace(/_/g, ' ');
  const hasLongOptions = options.some((opt) => String(opt).length > 18);

  return (
    <div className="question-card glass-card">
      <div className={graph ? 'grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center' : 'flex flex-col'}>
        {/* Left Column: Bar Graph Visual */}
        {graph && (
          <div className="md:col-span-6 flex flex-col justify-center">
            <div className="question-visual">
              <BarGraphDisplay
                {...graph}
                size="sm"
                highlightCategoryId={highlightCategoryId}
                showValues={confirmed}
                showScaleNote={graph.showScaleNote ?? true}
              />
            </div>
          </div>
        )}

        {/* Right Column: Question, Hint, Options, Action Button */}
        <div className={`${graph ? 'md:col-span-6' : 'w-full'} flex flex-col justify-between gap-2.5 text-left`}>
          <div>
            <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
              {topicLabel}
            </div>

            <p className="question-text" style={{ marginBottom: 6 }}>
              {questionText}
            </p>
          </div>

          {showHint && !confirmed && (
            <HintBubble>{question.hint1}</HintBubble>
          )}

          <div className={`grid ${hasLongOptions ? 'grid-cols-1 gap-2' : 'grid-cols-2 gap-2.5'} w-full`}>
            {options.map((opt) => {
              let cls = `option-btn ${hasLongOptions ? 'py-2 text-sm' : 'py-2.5 text-base'}`;
              if (confirmed) {
                if (opt === correctAnswer) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' disabled';
              } else if (selected === opt) {
                cls += ' selected';
              }
              return (
                <button
                  key={String(opt)}
                  type="button"
                  className={cls}
                  onClick={() => onSelect(opt)}
                  disabled={confirmed}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {confirmed && explanation && (
            <div
              style={{
                padding: '8px 12px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.86rem',
                fontWeight: 700,
                color: '#e2e8f0',
              }}
            >
              💡 {explanation}
            </div>
          )}

          {actionButton && (
            <div className="pt-1 flex justify-center">
              {actionButton}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
