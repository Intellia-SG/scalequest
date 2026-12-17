// src/features/simulate/simulations/GraphDetective.jsx
// Station C — Aligned with Story Section C ("Read Every Bar, Compare & Find Totals")
import React, { useState } from 'react';
import BarGraphDisplay from '../../../components/BarGraphDisplay.jsx';
import { sounds } from '../../../utils/audio.js';

const CASES = [
  {
    id: 'sports-compare',
    title: 'Case 1: Sports Day Score Gap',
    sceneImage: '/assets/images/story/4.png',
    sceneNote: 'Tap any bar on the graph to shine a guide line across to the scale!',
    question: 'How many MORE points did Red House score than Yellow House?',
    options: [2, 5, 10, 15],
    correctAnswer: 10,
    explanation: 'Red House has 20 points and Yellow House has 10 points. 20 − 10 = 10 more points!',
    dataset: {
      title: 'Final House Points',
      scaleValue: 5,
      axisMax: 25,
      categories: [
        { id: 'red',    label: 'Red',    emoji: '🔴', count: 20 },
        { id: 'blue',   label: 'Blue',   emoji: '🔵', count: 15 },
        { id: 'yellow', label: 'Yellow', emoji: '🟡', count: 10 },
        { id: 'green',  label: 'Green',  emoji: '🟢', count: 5 },
      ],
    },
  },
  {
    id: 'recycling-total',
    title: 'Case 2: Eco-Garden Recycling Total',
    sceneImage: '/assets/images/sim/sim_c_recycling.jpg',
    sceneNote: 'Every gridline = 10 recycled items. Tap each bar to inspect its value, then find the total!',
    question: 'How many items were recycled ALTOGETHER across all 4 bins?',
    options: [10, 80, 100, 120],
    correctAnswer: 100,
    explanation: 'Paper (40) + Plastic (30) + Cans (20) + Cartons (10) = 100 items recycled in total!',
    dataset: {
      title: 'Items Recycled This Week',
      scaleValue: 10,
      axisMax: 50,
      categories: [
        { id: 'paper',   label: 'Paper',   emoji: '📄', count: 40 },
        { id: 'plastic', label: 'Plastic', emoji: '🧴', count: 30 },
        { id: 'cans',    label: 'Cans',    emoji: '🥫', count: 20 },
        { id: 'cartons', label: 'Cartons', emoji: '🧃', count: 10 },
      ],
    },
  },
  {
    id: 'book-combo',
    title: 'Case 3: Two-Class Book Drive',
    sceneImage: '/assets/images/sim/sim_b_book_boxes.jpg',
    sceneNote: 'Scale: 1 line = 5 books. Inspect Class 3A and Class 3B, then combine their books!',
    question: 'How many books did Class 3A and Class 3B donate TOGETHER?',
    options: [8, 35, 40, 45],
    correctAnswer: 40,
    explanation: 'Class 3A (25 books) + Class 3B (15 books) = 40 books donated together!',
    dataset: {
      title: 'Storybooks Donated by Class',
      scaleValue: 5,
      axisMax: 35,
      categories: [
        { id: '3a', label: 'Class 3A', emoji: '📗', count: 25 },
        { id: '3b', label: 'Class 3B', emoji: '📘', count: 15 },
        { id: '3c', label: 'Class 3C', emoji: '📙', count: 30 },
        { id: '3d', label: 'Class 3D', emoji: '📕', count: 10 },
      ],
    },
  },
];

export default function GraphDetective({ onComplete }) {
  const [round, setRound] = useState(0);
  const [inspectedBar, setInspectedBar] = useState(null);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentCase = CASES[round];
  const isCorrect = selected === currentCase.correctAnswer;

  const handleBarClick = (cat) => {
    sounds.click();
    setInspectedBar((prev) => (prev?.id === cat.id ? null : cat));
  };

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
    if (selected === currentCase.correctAnswer) {
      sounds.correct();
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  const handleNext = () => {
    sounds.click();
    if (round + 1 >= CASES.length) {
      setFinished(true);
      return;
    }
    setRound((r) => r + 1);
    setInspectedBar(null);
    setSelected(null);
    setConfirmed(false);
  };

  if (finished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4">
        <div className="text-5xl">🔍</div>
        <h4 className="font-display font-black text-2xl text-amber-300">
          Station C Complete! ({score} / {CASES.length})
        </h4>
        <p className="text-sm sm:text-base text-slate-200 max-w-md font-bold">
          Case closed! You compared Sports Day scores, totalled Eco-Garden recycling, and solved the Two-Class Book Drive!
        </p>
        <div className="flex gap-3 mt-1">
          <button
            type="button"
            onClick={() => {
              setRound(0);
              setInspectedBar(null);
              setSelected(null);
              setConfirmed(false);
              setScore(0);
              setFinished(false);
            }}
            className="btn-secondary text-sm py-2 px-5"
          >
            ↺ Replay Station C
          </button>
          <button
            type="button"
            onClick={() => onComplete?.(score)}
            className="btn-gold text-sm sm:text-base py-2.5 px-6"
          >
            Complete Station C ✓
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-2.5 text-white select-none">
      {/* Top Strip */}
      <div className="flex items-center justify-between text-sm sm:text-base font-display font-bold text-slate-200">
        <span className="text-amber-300">{currentCase.title}</span>
        <span>
          Case {round + 1}/{CASES.length} · Score: {score}
        </span>
      </div>

      {/* Scene + Inspector + Bar Graph */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
        <div className="sm:col-span-5 bg-[#0e0626] border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-2 justify-between">
          <div className="relative w-full h-24 sm:h-28 rounded-xl overflow-hidden border border-white/15 bg-black/30">
            <img
              src={currentCase.sceneImage}
              alt={currentCase.title}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-bold leading-snug">
            {currentCase.sceneNote}
          </p>

          {/* Detective Inspector Readout */}
          <div className="bg-[#1b0e42] border border-amber-400/40 rounded-xl p-2.5 text-center">
            {inspectedBar ? (
              <div className="text-xs sm:text-sm font-display font-black text-amber-200">
                {inspectedBar.emoji} {inspectedBar.label}:{' '}
                <span className="text-cyan-300">
                  {inspectedBar.count / currentCase.dataset.scaleValue} lines × {currentCase.dataset.scaleValue} ={' '}
                  {inspectedBar.count}
                </span>
              </div>
            ) : (
              <span className="text-xs sm:text-sm text-slate-300 font-bold">
                👆 Tap any bar on the graph to inspect it!
              </span>
            )}
          </div>
        </div>

        <div className="sm:col-span-7 flex flex-col justify-center">
          <BarGraphDisplay
            {...currentCase.dataset}
            highlightCategoryId={inspectedBar?.id}
            guideValue={inspectedBar ? inspectedBar.count : null}
            showValues={confirmed}
            onBarClick={handleBarClick}
            size="sm"
          />
        </div>
      </div>

      {/* Question & Options */}
      <div className="bg-[#0e0626]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2.5">
        <p className="font-display font-extrabold text-sm sm:text-base md:text-lg text-amber-200 text-center leading-snug">
          {currentCase.question}
        </p>

        <div className="grid grid-cols-4 gap-2.5">
          {currentCase.options.map((opt) => {
            let cls = 'option-btn py-2 text-base sm:text-lg';
            if (confirmed) {
              if (opt === currentCase.correctAnswer) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' disabled';
            } else if (selected === opt) {
              cls += ' selected';
            }
            return (
              <button
                key={opt}
                type="button"
                className={cls}
                onClick={() => {
                  if (!confirmed) {
                    sounds.click();
                    setSelected(opt);
                  }
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {!confirmed ? (
          <button
            type="button"
            disabled={selected === null}
            onClick={handleConfirm}
            className="btn-gold text-sm sm:text-base py-2.5 w-full"
          >
            Solve Case ✓
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-black/35 border border-white/15 rounded-xl px-3.5 py-2.5">
            <span className={`text-xs sm:text-sm font-extrabold ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
              {isCorrect ? `🔍 ${currentCase.explanation}` : `💡 ${currentCase.explanation}`}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="btn-gold text-xs sm:text-sm py-2 px-5 shrink-0"
            >
              {round + 1 >= CASES.length ? 'Finish Station C ⭐' : 'Next Case →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
