// src/features/simulate/simulations/ScaleCracker.jsx
// Station A — Aligned with Story Section A ("Check the Scale First!")
import React, { useState } from 'react';
import BarGraphDisplay from '../../../components/BarGraphDisplay.jsx';
import { sounds } from '../../../utils/audio.js';

const MISSIONS = [
  {
    id: 'sports',
    title: 'Mission 1: Sports Day House Points',
    sceneImage: '/assets/images/story/2.png',
    sceneNote: 'At Sports Day, every gridline on the scoreboard stands for 5 house points.',
    targetId: 'blue',
    question: "Look at the glowing Blue House bar. It reaches 3 gridlines. How many real points did Blue House score?",
    options: [3, 10, 15, 20],
    correctAnswer: 15,
    dataset: {
      title: 'House Points at Sports Day',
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
    id: 'canteen',
    title: 'Mission 2: Canteen Fruit Cups Sold',
    sceneImage: '/assets/images/sim/sim_b_canteen_packs.jpg',
    sceneNote: 'At recess, fruit cups are packed 2 to a basket! Each gridline stands for 2 fruit cups.',
    targetId: 'banana',
    question: 'The glowing Banana bar reaches 6 gridlines. How many banana cups were sold at recess?',
    options: [6, 10, 12, 14],
    correctAnswer: 12,
    dataset: {
      title: 'Fruit Cups Sold at Recess',
      scaleValue: 2,
      axisMax: 14,
      categories: [
        { id: 'apple',  label: 'Apple',  emoji: '🍎', count: 8 },
        { id: 'banana', label: 'Banana', emoji: '🍌', count: 12 },
        { id: 'grape',  label: 'Grape',  emoji: '🍇', count: 6 },
        { id: 'orange', label: 'Orange', emoji: '🍊', count: 10 },
      ],
    },
  },
  {
    id: 'reading',
    title: 'Mission 3: Class Reading Marathon',
    sceneImage: '/assets/images/sim/sim_a_reading.jpg',
    sceneNote: 'In the reading corner, every 10 pages read moves the bar up 1 gridline. Scale: 1 line = 10 pages.',
    targetId: 'green',
    question: 'The glowing Green Stack bar reaches 4 gridlines. How many pages were read?',
    options: [4, 30, 40, 50],
    correctAnswer: 40,
    dataset: {
      title: 'Pages Read in Reading Corner',
      scaleValue: 10,
      axisMax: 60,
      categories: [
        { id: 'red',    label: 'Red Stack',    emoji: '📕', count: 30 },
        { id: 'blue',   label: 'Blue Stack',   emoji: '📘', count: 50 },
        { id: 'yellow', label: 'Yellow Stack', emoji: '📒', count: 20 },
        { id: 'green',  label: 'Green Stack',  emoji: '📗', count: 40 },
      ],
    },
  },
];

export default function ScaleCracker({ onComplete }) {
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [countedLines, setCountedLines] = useState(0);
  const [finished, setFinished] = useState(false);

  const mission = MISSIONS[round];
  const targetCat = mission.dataset.categories.find((c) => c.id === mission.targetId);
  const totalLines = targetCat.count / mission.dataset.scaleValue;
  const isCorrect = selected === mission.correctAnswer;

  const handleStepCount = () => {
    sounds.click();
    setCountedLines((c) => (c >= totalLines ? 0 : c + 1));
  };

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
    if (selected === mission.correctAnswer) {
      sounds.correct();
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  const handleNext = () => {
    sounds.click();
    const next = round + 1;
    if (next >= MISSIONS.length) {
      setFinished(true);
      return;
    }
    setRound(next);
    setSelected(null);
    setConfirmed(false);
    setCountedLines(0);
  };

  if (finished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4">
        <div className="text-5xl">📏</div>
        <h4 className="font-display font-black text-2xl text-amber-300">
          Station A Complete! ({score} / {MISSIONS.length})
        </h4>
        <p className="text-sm sm:text-base text-slate-200 max-w-md font-bold">
          You cracked the scale across Sports Day, the School Canteen, and the Reading Corner! Remember: <strong>Lines × Scale = Real Value</strong>.
        </p>
        <div className="flex gap-3 mt-1">
          <button
            type="button"
            onClick={() => {
              setRound(0);
              setSelected(null);
              setConfirmed(false);
              setCountedLines(0);
              setScore(0);
              setFinished(false);
            }}
            className="btn-secondary text-sm py-2 px-5"
          >
            ↺ Replay Station A
          </button>
          <button
            type="button"
            onClick={() => onComplete?.(score)}
            className="btn-gold text-sm sm:text-base py-2.5 px-6"
          >
            Save &amp; Continue to Station B →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-2.5 text-white select-none">
      {/* Top Progress Strip */}
      <div className="flex items-center justify-between text-sm sm:text-base font-display font-bold text-slate-200">
        <span className="text-amber-300">{mission.title}</span>
        <span>
          Mission {round + 1}/{MISSIONS.length} · Score: {score}
        </span>
      </div>

      {/* Real-world Scene Banner + Step-Count Ruler Helper */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
        <div className="sm:col-span-5 bg-[#0e0626] border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-2 justify-between">
          <div className="relative w-full h-24 sm:h-28 rounded-xl overflow-hidden border border-white/15 bg-black/30">
            <img
              src={mission.sceneImage}
              alt={mission.title}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-bold leading-snug">
            {mission.sceneNote}
          </p>

          {/* Interactive Line Step-Counter for Grade 3 */}
          <div className="bg-[#1b0e42] border border-cyan-400/40 rounded-xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-display font-black text-cyan-300">
                Line Counter
              </span>
              <button
                type="button"
                onClick={handleStepCount}
                className="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/50 text-xs sm:text-sm font-display font-black text-cyan-200 cursor-pointer transition"
              >
                {countedLines >= totalLines ? '↺ Reset' : `+1 Line (${countedLines}/${totalLines})`}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 min-h-[24px] items-center">
              {countedLines === 0 ? (
                <span className="text-xs sm:text-sm text-slate-300 font-semibold">
                  Tap +1 Line to jump up the scale!
                </span>
              ) : (
                Array.from({ length: countedLines }, (_, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-amber-400/20 border border-amber-400/50 text-amber-200 font-mono font-black text-xs sm:text-sm"
                  >
                    {(i + 1) * mission.dataset.scaleValue}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Interactive Bar Graph */}
        <div className="sm:col-span-7 flex flex-col justify-center">
          <BarGraphDisplay
            {...mission.dataset}
            highlightCategoryId={mission.targetId}
            guideValue={countedLines > 0 ? countedLines * mission.dataset.scaleValue : null}
            showValues={confirmed}
            size="sm"
          />
        </div>
      </div>

      {/* Question & Options */}
      <div className="bg-[#0e0626]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2.5">
        <p className="font-display font-extrabold text-sm sm:text-base md:text-lg text-amber-200 text-center leading-snug">
          {mission.question}
        </p>

        <div className="grid grid-cols-4 gap-2.5">
          {mission.options.map((opt) => {
            let cls = 'option-btn py-2 text-base sm:text-lg';
            if (confirmed) {
              if (opt === mission.correctAnswer) cls += ' correct';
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
            Check Answer ✓
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-black/35 border border-white/15 rounded-xl px-3.5 py-2.5">
            <span className={`text-xs sm:text-sm font-extrabold ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
              {isCorrect
                ? `🎉 Spot on! ${totalLines} lines × ${mission.dataset.scaleValue} = ${mission.correctAnswer}!`
                : `💡 Careful! ${totalLines} lines × ${mission.dataset.scaleValue} (the scale) = ${mission.correctAnswer}.`}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="btn-gold text-xs sm:text-sm py-2 px-5 shrink-0"
            >
              {round + 1 >= MISSIONS.length ? 'Finish Station A ⭐' : 'Next Mission →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
