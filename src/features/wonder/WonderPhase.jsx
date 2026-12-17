// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import BarGraphDisplay from '../../components/BarGraphDisplay.jsx';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';

const SPORTS_PREVIEW = {
  title: 'Sports Day House Points',
  scaleValue: 5,
  axisMax: 20,
  categories: [
    { id: 'red', label: 'Red', emoji: '🔴', count: 15 },
    { id: 'blue', label: 'Blue', emoji: '🔵', count: 10 },
    { id: 'yellow', label: 'Yellow', emoji: '🟡', count: 20 },
    { id: 'green', label: 'Green', emoji: '🟢', count: 5 },
  ],
};

export default function WonderPhase({ onComplete, playNarration, stop }) {
  const [revealed, setRevealed] = useState(false);
  const wonder = useMemo(() => WONDER_QUESTIONS[0], []);
  const narrationFiredRef = useRef(false);

  useEffect(() => {
    if (!narrationFiredRef.current) {
      narrationFiredRef.current = true;
      const segments = wonderHookNarration(wonder);
      if (segments.length > 0) playNarration?.(segments);
    }
    return () => stop?.();
  }, [wonder, playNarration, stop]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 h-full">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,64px)-14px)] overflow-y-auto overflow-x-hidden justify-between gap-2.5">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity
          </span>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 max-w-2xl shrink-0 leading-tight">
          Does the 3rd Line Mean 3 Points?
        </h2>

        {/* Visual Mystery Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col sm:flex-row items-center gap-3 shadow-xl shrink-0">
          <div className="w-full sm:w-1/2 shrink-0">
            <BarGraphDisplay
              {...SPORTS_PREVIEW}
              highlightCategoryId="red"
              showValues={revealed}
              size="xs"
            />
          </div>

          <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left gap-2">
            <span className="text-xs font-mono font-black text-amber-300 bg-amber-400/15 px-3 py-0.5 rounded-full border border-amber-400/40">
              Red House reaches the 3rd gridline!
            </span>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-semibold">
              {wonder.question}
            </p>
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="px-4 py-1.5 rounded-full text-xs font-display font-black border border-cyan-400/50 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 transition cursor-pointer"
            >
              {revealed ? 'Hide Clue 🙈' : 'Peek at the Secret 📏'}
            </button>
            {revealed && (
              <div className="w-full bg-emerald-950/80 border border-emerald-400/50 rounded-xl px-3 py-1.5 text-xs font-bold text-emerald-200 fade-in-up">
                No! Look at the scale: <strong>1 line = 5 points</strong>. So 3 lines = <strong>3 × 5 = 15 points!</strong>
              </div>
            )}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-base shrink-0">
            🦊
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            &ldquo;Before you read any bar, always check the scale on the side!&rdquo;
          </p>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the 3-Part Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
