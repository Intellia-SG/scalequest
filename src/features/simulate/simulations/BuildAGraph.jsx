// src/features/simulate/simulations/BuildAGraph.jsx
// Station B — Aligned with Story Section B ("Collect Items from Real Scenes → Data Table → Build Scaled Bars")
import React, { useState } from 'react';
import BarGraphDisplay from '../../../components/BarGraphDisplay.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = [
  {
    id: 'canteen-packs',
    title: 'Mission 1: School Canteen Fruit Packs',
    sceneImage: '/assets/images/sim/sim_b_canteen_packs.jpg',
    unitLabel: 'pack of 2',
    instruction: 'Tap each basket on the canteen table to count its packs of 2, then grow each bar to match!',
    scaleValue: 2,
    axisMax: 12,
    categories: [
      { id: 'apple',  label: 'Apple',  emoji: '🍎', packs: 3, count: 6,  hotspot: { left: '15%', top: '63%' } },
      { id: 'banana', label: 'Banana', emoji: '🍌', packs: 4, count: 8,  hotspot: { left: '38%', top: '63%' } },
      { id: 'grape',  label: 'Grape',  emoji: '🍇', packs: 2, count: 4,  hotspot: { left: '62%', top: '63%' } },
      { id: 'orange', label: 'Orange', emoji: '🍊', packs: 5, count: 10, hotspot: { left: '85%', top: '63%' } },
    ],
  },
  {
    id: 'sports-shed',
    title: 'Mission 2: Sports Day Beanbag Baskets',
    sceneImage: '/assets/images/sim/sim_b_sports_shed.jpg',
    unitLabel: 'bag of 5 pts',
    instruction: 'Tap each house basket on the table to tally its 5-point beanbags, then build the Sports Day graph!',
    scaleValue: 5,
    axisMax: 25,
    categories: [
      { id: 'red',    label: 'Red',    emoji: '🔴', packs: 4, count: 20, hotspot: { left: '28%', top: '57%' } },
      { id: 'blue',   label: 'Blue',   emoji: '🔵', packs: 3, count: 15, hotspot: { left: '43%', top: '57%' } },
      { id: 'yellow', label: 'Yellow', emoji: '🟡', packs: 2, count: 10, hotspot: { left: '57%', top: '57%' } },
      { id: 'green',  label: 'Green',  emoji: '🟢', packs: 1, count: 5,  hotspot: { left: '72%', top: '57%' } },
    ],
  },
  {
    id: 'book-crates',
    title: 'Mission 3: Classroom Library Book Crates',
    sceneImage: '/assets/images/sim/sim_b_book_boxes.jpg',
    unitLabel: 'bundle of 10',
    instruction: 'Tap each book crate on the library table to tally bundles of 10 books, then build the bar graph!',
    scaleValue: 10,
    axisMax: 60,
    categories: [
      { id: '3a', label: 'Class 3A', emoji: '📗', packs: 3, count: 30, hotspot: { left: '20%', top: '60%' } },
      { id: '3b', label: 'Class 3B', emoji: '📘', packs: 5, count: 50, hotspot: { left: '40%', top: '60%' } },
      { id: '3c', label: 'Class 3C', emoji: '📙', packs: 2, count: 20, hotspot: { left: '60%', top: '60%' } },
      { id: '3d', label: 'Class 3D', emoji: '📕', packs: 4, count: 40, hotspot: { left: '80%', top: '60%' } },
    ],
  },
];

function emptyMap(cats) {
  const m = {};
  cats.forEach((c) => { m[c.id] = 0; });
  return m;
}

export default function BuildAGraph({ onComplete }) {
  const [round, setRound] = useState(0);
  const current = ROUNDS[round];

  const [collectedPacks, setCollectedPacks] = useState(() => emptyMap(ROUNDS[0].categories));
  const [placed, setPlaced] = useState(() => emptyMap(ROUNDS[0].categories));
  const [showValidation, setShowValidation] = useState(false);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [hadMistake, setHadMistake] = useState(false);
  const [finished, setFinished] = useState(false);

  const loadRound = (idx) => {
    const r = ROUNDS[idx];
    setRound(idx);
    setCollectedPacks(emptyMap(r.categories));
    setPlaced(emptyMap(r.categories));
    setShowValidation(false);
    setSolved(false);
    setHadMistake(false);
  };

  const allCollected = current.categories.every((c) => (collectedPacks[c.id] || 0) >= c.packs);
  const anyPlaced = current.categories.some((c) => (placed[c.id] || 0) > 0);
  const allMatched = current.categories.every((c) => (placed[c.id] || 0) === c.count);

  const handleCollectBasket = (cat) => {
    if (solved) return;
    const cur = collectedPacks[cat.id] || 0;
    if (cur >= cat.packs) return;
    sounds.click();
    setCollectedPacks((prev) => ({ ...prev, [cat.id]: cur + 1 }));
  };

  const handleCollectAll = () => {
    if (solved) return;
    sounds.click();
    const full = {};
    current.categories.forEach((c) => { full[c.id] = c.packs; });
    setCollectedPacks(full);
  };

  const increment = (id) => {
    if (solved) return;
    sounds.click();
    setShowValidation(false);
    setPlaced((prev) => ({
      ...prev,
      [id]: Math.min(current.axisMax, (prev[id] || 0) + current.scaleValue),
    }));
  };

  const decrement = (id) => {
    if (solved) return;
    sounds.click();
    setShowValidation(false);
    setPlaced((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) - current.scaleValue),
    }));
  };

  const handleCheck = () => {
    if (!allCollected || !anyPlaced || solved) return;
    setShowValidation(true);
    if (allMatched) {
      sounds.correct();
      setSolved(true);
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
      setHadMistake(true);
    }
  };

  const handleNext = () => {
    sounds.click();
    if (round + 1 >= ROUNDS.length) {
      setFinished(true);
      return;
    }
    loadRound(round + 1);
  };

  const targetCounts = {};
  current.categories.forEach((c) => { targetCounts[c.id] = c.count; });

  const mismatchNames = current.categories
    .filter((c) => (placed[c.id] || 0) !== c.count)
    .map((c) => c.label);

  if (finished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 p-4">
        <div className="text-5xl">📊</div>
        <h4 className="font-display font-black text-2xl text-amber-300">
          Station B Complete! ({score} / {ROUNDS.length})
        </h4>
        <p className="text-sm sm:text-base text-slate-200 max-w-md font-bold">
          You collected real items from the Canteen, Sports Shed, and Library and turned them into accurate scaled bar graphs!
        </p>
        <div className="flex gap-3 mt-1">
          <button
            type="button"
            onClick={() => {
              setScore(0);
              setFinished(false);
              loadRound(0);
            }}
            className="btn-secondary text-sm py-2 px-5"
          >
            ↺ Replay Station B
          </button>
          <button
            type="button"
            onClick={() => onComplete?.(score)}
            className="btn-gold text-sm sm:text-base py-2.5 px-6"
          >
            Save &amp; Continue to Station C →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-2.5 text-white select-none">
      {/* Header Strip */}
      <div className="flex items-center justify-between text-sm sm:text-base font-display font-bold text-slate-200 gap-2">
        <span className="text-amber-300 truncate">{current.title}</span>
        <span className="shrink-0">
          Mission {round + 1}/{ROUNDS.length} · Score: {score}
        </span>
      </div>

      <p className="text-xs sm:text-sm font-bold text-cyan-100 bg-cyan-950/55 border border-cyan-400/35 rounded-xl px-3.5 py-2 leading-snug">
        {current.instruction}
      </p>

      {/* Main 2-column workbench: Left = Interactive Scene + Clipboard Table, Right = Bar Graph Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left: Scene with Clickable Baskets + Live Data Table */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-amber-400/40 bg-black/40 shadow-lg">
            <img
              src={current.sceneImage}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            {/* Interactive clickable item-basket hotspots directly on the image */}
            {current.categories.map((cat) => {
              const cur = collectedPacks[cat.id] || 0;
              const done = cur >= cat.packs;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCollectBasket(cat)}
                  disabled={done || solved}
                  style={{ left: cat.hotspot.left, top: cat.hotspot.top }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-full text-xs font-display font-black border-2 shadow-lg transition cursor-pointer whitespace-nowrap ${
                    done
                      ? 'bg-emerald-600/95 border-emerald-200 text-white scale-95'
                      : 'bg-[#14082c]/90 hover:bg-amber-400 hover:text-slate-950 border-amber-300 text-amber-200 hover:scale-110 animate-pulse'
                  }`}
                  title={`Tap to count ${cat.label} (${cat.unitLabel || current.unitLabel})`}
                >
                  {done ? `✓ ${cat.emoji} ${cat.count}` : `${cat.emoji} +${current.scaleValue} (${cur}/${cat.packs})`}
                </button>
              );
            })}
          </div>

          {/* Clipboard Data Table */}
          <div className="bg-[#0e0626] border border-purple-400/35 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <span className="text-xs sm:text-sm font-display font-black text-amber-300">
                📋 Table (1 {current.unitLabel} = {current.scaleValue})
              </span>
              {!allCollected && (
                <button
                  type="button"
                  onClick={handleCollectAll}
                  className="text-xs sm:text-sm font-bold text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  Count All ⚡
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              {current.categories.map((c) => {
                const collectedVal = (collectedPacks[c.id] || 0) * current.scaleValue;
                const done = (collectedPacks[c.id] || 0) >= c.packs;
                return (
                  <div
                    key={c.id}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs sm:text-sm font-bold ${
                      done
                        ? 'bg-emerald-950/50 border-emerald-400/40 text-emerald-100'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <span className="truncate">{c.emoji} {c.label}</span>
                    <span className="font-mono font-black text-amber-300 ml-1">
                      {done ? collectedVal : `${collectedVal}/?`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Editable Scaled Bar Graph */}
        <div className="lg:col-span-7 flex flex-col gap-2 justify-between">
          <BarGraphDisplay
            title={current.title}
            categories={current.categories}
            scaleValue={current.scaleValue}
            axisMax={current.axisMax}
            editable
            placedCounts={placed}
            targetCounts={targetCounts}
            showValidation={showValidation}
            onIncrement={increment}
            onDecrement={decrement}
            size="sm"
          />

          {/* Action / Feedback Bar */}
          <div className="flex flex-col gap-1.5">
            {!solved ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPlaced(emptyMap(current.categories));
                    setShowValidation(false);
                  }}
                  className="btn-secondary text-xs sm:text-sm py-2 px-4 shrink-0"
                >
                  ↺ Clear Bars
                </button>
                <button
                  type="button"
                  disabled={!allCollected || !anyPlaced}
                  onClick={handleCheck}
                  className="btn-gold text-sm sm:text-base py-2.5 flex-1"
                >
                  {!allCollected
                    ? 'Tap All Baskets on Image First 👆'
                    : 'Check My Bar Graph ✓'}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 bg-emerald-950/85 border border-emerald-400/60 rounded-xl px-3.5 py-2.5">
                <span className="text-xs sm:text-sm font-extrabold text-emerald-200">
                  🎉 Awesome! Every bar matches your Clipboard Table!
                </span>
                <button type="button" onClick={handleNext} className="btn-gold text-xs sm:text-sm py-2 px-5 shrink-0">
                  {round + 1 >= ROUNDS.length ? 'Finish Station B ⭐' : 'Next Mission →'}
                </button>
              </div>
            )}

            {showValidation && !allMatched && (
              <div className="text-xs sm:text-sm font-bold text-rose-200 bg-rose-950/70 border border-rose-400/40 rounded-xl px-3 py-2 text-center">
                Almost! Check {mismatchNames.join(', ')} — tap + or − so each bar matches the table!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
