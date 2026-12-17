// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import ScaleCrackerSim from './simulations/ScaleCracker.jsx';
import BuildAGraphSim from './simulations/BuildAGraph.jsx';
import GraphDetectiveSim from './simulations/GraphDetective.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '📏',
    name: 'Station A: Scale Cracker',
    sub: 'Read the scale & find real bar values',
    Comp: ScaleCrackerSim,
  },
  {
    id: 1,
    letter: 'B',
    icon: '📊',
    name: 'Station B: Build-a-Graph',
    sub: 'Collect items from scenes & build bars',
    Comp: BuildAGraphSim,
  },
  {
    id: 2,
    letter: 'C',
    icon: '🔍',
    name: 'Station C: Graph Detective',
    sub: 'Inspect bars, compare & find totals',
    Comp: GraphDetectiveSim,
  },
];

export default function SimulatePhase({
  onComplete,
  playNarration,
  stop,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);
  const [stationScores, setStationScores] = useState({});
  const narrationFiredRef = React.useRef(new Set());

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    if (!narrationFiredRef.current.has(stationIdx)) {
      narrationFiredRef.current.add(stationIdx);
      const segs = simulationStationNarration(stationIdx);
      if (segs.length) playNarration?.(segs);
    }
    return () => stop?.();
  }, [stationIdx, playNarration, stop]);

  const handleSelectStation = (idx) => {
    sounds.click();
    stop?.();
    setStationIdx(idx);
  };

  const handleStationFinished = (score = 3) => {
    setStationScores((prev) => ({ ...prev, [stationIdx]: score }));
    onCompleteStation?.(stationIdx);
    // Advance smoothly to next incomplete station if one exists
    const nextIncomplete = STATIONS.find((s, i) => i !== stationIdx && !simCompleted[i]);
    if (nextIncomplete && stationIdx < STATIONS.length - 1) {
      setStationIdx(stationIdx + 1);
    }
  };

  const completedCount = simCompleted.filter(Boolean).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Stations Card — Matches Reference Zip 2-Column Layout */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,64px)-16px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="phase-band phase-band--simulate shrink-0" />

        {/* Card Header Title */}
        <h2 className="font-display font-black text-base sm:text-xl md:text-2xl text-white flex items-center gap-2 mb-2.5 shrink-0 text-center">
          <span className="text-xl sm:text-2xl">🧪</span>
          <span>Scaled Bar Graph Lab — 3 Stations (A, B, C)</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: Station A, B, C Tabs & Play Phase CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-y-auto md:overflow-hidden">
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = Boolean(simCompleted[i]);
                const score = stationScores[i];

                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer shrink-0 md:shrink ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                        : isDone
                        ? 'border-emerald-400/45 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/30 bg-[#13082b]/85 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5 truncate hidden sm:block">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm sm:text-base shrink-0 ml-2 font-black">
                      {isDone ? (score !== undefined ? `✅ ${score}/3` : '✅') : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left CTA Button */}
            <div className="flex flex-col gap-1 mt-auto pt-1 shrink-0">
              <button
                type="button"
                onClick={onComplete}
                className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-5 shadow-[0_0_20px_rgba(250,204,21,0.55)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Worlds! 🎮</span>
                <span>→</span>
              </button>
              <span className="text-xs sm:text-sm text-emerald-300 font-extrabold text-center leading-tight">
                {completedCount === 3
                  ? '🏆 All 3 Stations Complete! Ready for Play Worlds'
                  : `✓ ${completedCount}/3 Stations Completed · Play Worlds Unlocked`}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col shadow-inner flex-1 min-h-0 overflow-hidden">
            {/* Station Workspace Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2 shrink-0 gap-2">
              <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2 truncate">
                <span className="text-xl">{currentStation.icon}</span>
                <span className="truncate">{currentStation.name}</span>
              </h3>
              <span className="font-display font-black text-xs sm:text-sm text-slate-200 bg-white/10 px-3 py-0.5 rounded-full border border-white/15 shrink-0">
                Station {currentStation.letter} · {stationIdx + 1} of 3
              </span>
            </div>

            {/* Interactive Station Body (Scrolls gently on very compact screens, never clips!) */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-0.5 flex flex-col">
              <CurrentComp
                key={stationIdx}
                onComplete={handleStationFinished}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
