// src/components/IntroScreen.jsx
import React from 'react';
import FloatingSymbols from './FloatingSymbols.jsx';

export default function IntroScreen({ onBegin }) {
  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <FloatingSymbols />

      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between py-2">
        {/* Curriculum Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-extrabold px-5 py-1 rounded-full shadow-lg mb-2.5 tracking-wide shrink-0">
          ✨ Grade 3 · Data Handling &amp; Scaled Bar Graphs
        </div>

        {/* Title */}
        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white text-center leading-tight tracking-tight mb-2 shrink-0">
          ScaleQuest
          <span className="text-amber-300 font-black block text-xl sm:text-2xl md:text-3xl drop-shadow-[0_4px_16px_rgba(250,204,21,0.45)] mt-1">
            Sports Day Scoreboard &amp; Graph Lab
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center gap-2.5 mb-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border-2 border-amber-400 text-amber-300 flex items-center justify-center text-xl shadow-[0_0_16px_rgba(250,204,21,0.4)] shrink-0">
            🦊
          </div>
          <div className="bg-white rounded-full px-5 py-1.5 text-[#0c031d] font-display font-extrabold text-xs sm:text-sm md:text-base shadow-xl flex items-center gap-1.5">
            <span>Read the scale. Build the bars. Crack the data!</span>
            <span>📏</span>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-2xl text-center leading-relaxed mb-4 font-semibold drop-shadow-sm shrink-0">
          Join Zara, Kai, Oliver, Ms. Delgado, and Scout the Fox to master reading scaled bar graphs, collecting real-world data, and solving graph mysteries!
        </p>

        {/* 5-Phase Quest Flow Card */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center mb-4 shrink-0">
          <p className="text-amber-400 text-xs sm:text-sm font-display font-extrabold tracking-wider text-center mb-3 uppercase">
            YOUR 5-PHASE GRAPH QUEST
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 w-full text-center">
            <div className="flex flex-col items-center p-2 rounded-2xl bg-white/5 border border-purple-400/25">
              <div className="w-9 h-9 rounded-xl border border-purple-400 bg-purple-950/90 text-purple-200 flex items-center justify-center text-base shadow-[0_0_12px_rgba(192,132,252,0.5)] mb-1">
                🔍
              </div>
              <p className="font-display font-extrabold text-white text-xs sm:text-sm">Wonder</p>
              <p className="text-purple-200 text-[11px] font-bold leading-tight mt-0.5">Scale Mystery</p>
            </div>

            <div className="flex flex-col items-center p-2 rounded-2xl bg-white/5 border border-amber-400/25">
              <div className="w-9 h-9 rounded-xl border border-amber-400 bg-amber-950/90 text-amber-200 flex items-center justify-center text-base shadow-[0_0_12px_rgba(251,191,36,0.5)] mb-1">
                📖
              </div>
              <p className="font-display font-extrabold text-white text-xs sm:text-sm">Story</p>
              <p className="text-amber-200 text-[11px] font-bold leading-tight mt-0.5">3 Parts (A, B, C)</p>
            </div>

            <div className="flex flex-col items-center p-2 rounded-2xl bg-white/5 border border-cyan-400/25">
              <div className="w-9 h-9 rounded-xl border border-cyan-400 bg-cyan-950/90 text-cyan-200 flex items-center justify-center text-base shadow-[0_0_12px_rgba(56,189,248,0.5)] mb-1">
                🧪
              </div>
              <p className="font-display font-extrabold text-white text-xs sm:text-sm">Simulate</p>
              <p className="text-cyan-200 text-[11px] font-bold leading-tight mt-0.5">3 Labs (A, B, C)</p>
            </div>

            <div className="flex flex-col items-center p-2 rounded-2xl bg-white/5 border border-emerald-400/25">
              <div className="w-9 h-9 rounded-xl border border-emerald-400 bg-emerald-950/90 text-emerald-200 flex items-center justify-center text-base shadow-[0_0_12px_rgba(52,211,153,0.5)] mb-1">
                🎮
              </div>
              <p className="font-display font-extrabold text-white text-xs sm:text-sm">Play</p>
              <p className="text-emerald-200 text-[11px] font-bold leading-tight mt-0.5">3 Game Worlds</p>
            </div>

            <div className="col-span-2 sm:col-span-1 flex flex-col items-center p-2 rounded-2xl bg-white/5 border border-indigo-400/25">
              <div className="w-9 h-9 rounded-xl border border-indigo-400 bg-indigo-950/90 text-indigo-200 flex items-center justify-center text-base shadow-[0_0_12px_rgba(129,140,248,0.5)] mb-1">
                📝
              </div>
              <p className="font-display font-extrabold text-white text-xs sm:text-sm">Reflect</p>
              <p className="text-indigo-200 text-[11px] font-bold leading-tight mt-0.5">Quiz &amp; Badges</p>
            </div>
          </div>
        </div>

        {/* Begin Button */}
        <button
          type="button"
          onClick={onBegin}
          className="btn-gold font-display font-black text-base sm:text-lg px-10 py-3 rounded-full shadow-[0_0_24px_rgba(250,204,21,0.5)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          Begin Quest 🚀
        </button>
      </div>
    </div>
  );
}
