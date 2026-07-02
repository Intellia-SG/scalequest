// src/utils/narration.js
export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export { VOICE_SETTINGS, VOICE_ID, VOICE_MODEL } from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's explore bar graphs and data handling!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — "Zara's Sports Day Scoreboard" ──────────────────────────────
export const storyNarrations = {
  scalequest: [
    say("Zara and Kai are in charge of the giant house-point scoreboard at Sports Day. Every time a house team wins an event, Kai colours in a little more of that house's bar on the poster. By the final event, all four bars are tall and colourful! Zara wonders — how can she read all these bars quickly and correctly?"),
    say("Ms. Delgado points to the number line running up the side of the poster. This is called the SCALE! She explains that every bar graph needs a scale that tells us how much each gridline is really worth. Today's scale says: one line equals five points. So if a bar reaches four lines, that means twenty points — not four!"),
    emphasize("Oliver looks at the Red House bar, sees it reaches four lines, and shouts: Red House has four points! Zara gently stops him. Wait, Oliver — always check the scale first! Each line is worth five points, so four lines times five equals twenty points, not four! Oliver's cheeks go red, but he smiles — now he knows the golden rule: lines times the scale equals the real value."),
    say("Now the whole class reads the finished graph together. Red House has twenty points, Blue House has fifteen, Yellow House has ten, and Green House has five. Ms. Delgado asks: which house is winning? Which house has the fewest points? How many points were there in total? The class adds them all up: twenty plus fifteen plus ten plus five equals fifty points altogether!"),
    celebrate("Red House wins with twenty points — the most of any house! The whole school cheers as the trophy is presented. Zara can now read the scale, read a bar's value, compare houses, and find the total. She is officially a Bar Graph Pro! Now it is your turn — let's practise together!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Station one — Scale Cracker! Look at the bar graph and find the scale. Then count the lines the highlighted bar reaches and multiply by the scale to find the real value. Let's crack the scale!")],
  [say("Station two — Build a Graph! You will see a data table with values. Tap the plus button to grow each bar until its height matches the table. Build the graph from scratch — you can do it!")],
  [say("Station three — Graph Detective! Study the complete bar graph carefully, then answer questions about it. Compare categories, find the total, and spot the difference. Be a data detective!")],
];
export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PLAY ─────────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You read the graph perfectly!"),
  cheer("Brilliant! You used the scale correctly!"),
  cheer("That's exactly right! Well done, data detective!"),
  cheer("Amazing! You are a bar graph pro!"),
];
export const WRONG_NARRATIONS = [
  think("Not quite! Remember to multiply the number of lines by the scale."),
  think("Almost! Check the scale first, then read the bar carefully."),
];
export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer every question correctly to defeat the boss and claim your Bar Graph Master trophy!")];
}
export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Scale Trophy is yours!")];
}
