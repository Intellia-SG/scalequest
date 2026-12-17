// src/core/questions/questionBank.js
import {
  genReadScale, genReadBarValue, genIdentifyAxis,
  genMostLeast, genMoreFewer, genOrderCategories,
  genFindTotal, genFindDifference, genTwoStepWordProblem, genMixedReview,
} from './questionGenerators.js';
import { BADGES, WORLDS } from '../../config/worlds.config.js';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const DISTRIBUTION = [
  ['READ_SCALE',            genReadScale,          [5, 4, 3]], // 12 -> World 0
  ['READ_BAR_VALUE',        genReadBarValue,       [5, 4, 3]], // 12 -> World 0
  ['IDENTIFY_AXIS',         genIdentifyAxis,       [4, 4, 2]], // 10 -> World 0 (34)
  ['MOST_LEAST',            genMostLeast,          [4, 4, 3]], // 11 -> World 1
  ['MORE_FEWER',            genMoreFewer,          [4, 4, 3]], // 11 -> World 1
  ['ORDER_CATEGORIES',      genOrderCategories,    [4, 4, 3]], // 11 -> World 1 (33)
  ['FIND_TOTAL',            genFindTotal,          [3, 3, 3]], // 9  -> World 2
  ['FIND_DIFFERENCE',       genFindDifference,     [3, 3, 3]], // 9  -> World 2
  ['TWO_STEP_WORD_PROBLEM', genTwoStepWordProblem, [3, 2, 3]], // 8  -> World 2
  ['MIXED_REVIEW',          genMixedReview,        [3, 2, 2]], // 7  -> World 2 (33)
];

function findWorldForType(type) {
  const found = WORLDS.find((w) => w.tags.includes(type));
  return found ? found.id : 0;
}

export function generateSessionQuestions() {
  const all = [];
  let counter = 1;
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    const world = findWorldForType(type);
    for (let i = 0; i < e; i++) all.push({ ...genFn(`${type}_${counter++}`, 1), world });
    for (let i = 0; i < m; i++) all.push({ ...genFn(`${type}_${counter++}`, 2), world });
    for (let i = 0; i < h; i++) all.push({ ...genFn(`${type}_${counter++}`, 3), world });
  }
  return shuffleArray(all);
}

export const BADGE_TESTS = {
  first_bar:       (s) => s.totalCorrect > 0,
  scale_master:    (s) => s.bestStreak >= 5,
  sports_star:     (s) => (s.worldResults[0] || 0) > 0,
  weather_whiz:    (s) => (s.worldResults[1] || 0) > 0,
  data_detective:  (s) => (s.worldResults[2] || 0) > 0,
  bar_master:      (s) => [0, 1, 2].every((id) => (s.worldResults[id] || 0) > 0),
  graph_boss:      (s) => s.bossesDefeated > 0,
};

export function checkBadges(sessionState) {
  const existing = new Set(sessionState.badges || []);
  return BADGES.filter((b) => !existing.has(b.id) && BADGE_TESTS[b.id]?.(sessionState));
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
