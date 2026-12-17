// src/core/questions/questionGenerators.js
import { generateDataset } from './barGraphFactory.js';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function possessive(label) { return /s$/i.test(label) ? `${label}'` : `${label}'s`; }

function valueDistractors(correct, scaleValue) {
  const opts = new Set([correct]);
  const lineMistake = Math.round(correct / scaleValue);
  const candidates = [
    lineMistake > 0 && lineMistake !== correct ? lineMistake : null,
    correct - scaleValue,
    correct + scaleValue,
    correct - 2 * scaleValue,
    correct + 2 * scaleValue,
    correct + 1,
    correct - 1,
  ].filter((n) => n !== null && Number.isInteger(n) && n > 0 && n !== correct);

  for (const c of shuffleArray(candidates)) {
    if (opts.size >= 4) break;
    opts.add(c);
  }
  while (opts.size < 4) opts.add(correct + randInt(2, 6) * scaleValue);
  return shuffleArray([...opts]);
}

function totalDistractors(correct, scaleValue = 2) {
  const opts = new Set([correct]);
  const step = Math.max(scaleValue, 2);
  for (const off of shuffleArray([-step, step, -2 * step, 2 * step, -5, 5, -10, 10])) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0) opts.add(c);
  }
  while (opts.size < 4) opts.add(correct + randInt(2, 5) * step);
  return shuffleArray([...opts]);
}

function topCategory(categories) {
  return categories.reduce((a, b) => (b.count > a.count ? b : a));
}

// ── Q1: READ_SCALE — What does one scale line represent? ──────────────────
export function genReadScale(id, diff) {
  const scale = diff === 1 ? 2 : diff === 2 ? pick([2, 5]) : pick([5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale });
  const opts = new Set([scale]);
  for (const candidate of shuffleArray([2, 5, 10, 20, scale * 2, 1])) {
    if (opts.size >= 4) break;
    if (candidate > 0 && !opts.has(candidate)) opts.add(candidate);
  }
  return {
    id, type: 'READ_SCALE', difficulty: diff,
    questionText: `Look at the numbers going up the side of the "${ds.title}" bar graph. What does each gridline stand for?`,
    graph: { ...ds, showScaleNote: false },
    options: shuffleArray([...opts]).slice(0, 4),
    correctAnswer: scale,
    hint1: `Look at the jump between 0 and the first line on the side axis.`,
    hint2: `The numbers count up by ${scale}: 0, ${scale}, ${scale * 2}, ${scale * 3}…`,
    explanation: `Each line jumps by ${scale} (0 → ${scale} → ${scale * 2}…), so 1 line = ${scale}.`,
  };
}

// ── Q2: READ_BAR_VALUE — Count scale lines, apply scale ───────────────────
export function genReadBarValue(id, diff) {
  const scale = diff === 1 ? 2 : diff === 2 ? pick([2, 5]) : pick([5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, numCategories: diff === 1 ? 3 : 4 });
  const target = pick(ds.categories);
  const lines = target.count / scale;
  return {
    id, type: 'READ_BAR_VALUE', difficulty: diff,
    questionText: `The graph shows "${ds.title}". What value does the highlighted ${target.label} bar show?`,
    graph: { ...ds },
    highlightCategoryId: target.id,
    options: valueDistractors(target.count, scale),
    correctAnswer: target.count,
    hint1: `Count how many scale lines the ${target.label} bar reaches — it reaches ${lines} line${lines === 1 ? '' : 's'}.`,
    hint2: `${lines} lines × ${scale} (the scale) = ${target.count}.`,
    explanation: `The bar reaches ${lines} line${lines === 1 ? '' : 's'}. Each line = ${scale}, so ${lines} × ${scale} = ${target.count}.`,
  };
}

// ── Q3: IDENTIFY_AXIS — Graph literacy: category↔bar ──────────────────────
export function genIdentifyAxis(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, distinct: true });
  const top = topCategory(ds.categories);
  const otherLabels = ds.categories.filter((c) => c.id !== top.id).map((c) => c.label);
  const opts = shuffleArray([top.label, ...shuffleArray(otherLabels).slice(0, 3)]);
  return {
    id, type: 'IDENTIFY_AXIS', difficulty: diff,
    questionText: `The highlighted bar in the "${ds.title}" graph is the tallest. Which category does this bar belong to?`,
    graph: { ...ds },
    highlightCategoryId: top.id,
    options: opts,
    correctAnswer: top.label,
    hint1: `Look at the label directly under the glowing yellow bar.`,
    hint2: `The highlighted bar is labelled "${top.label}".`,
    explanation: `The tallest highlighted bar sits above the "${top.label}" label.`,
  };
}

// ── Q4: MOST_LEAST ─────────────────────────────────────────────────────────
export function genMostLeast(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, distinct: true });
  const sorted = [...ds.categories].sort((a, b) => b.count - a.count);
  const askMost = Math.random() > 0.5;
  const winner = askMost ? sorted[0] : sorted[sorted.length - 1];
  const opts = shuffleArray(ds.categories.map((c) => c.label));
  return {
    id, type: 'MOST_LEAST', difficulty: diff,
    questionText: `The graph shows "${ds.title}". Which category has the ${askMost ? 'GREATEST' : 'SMALLEST'} value?`,
    graph: ds,
    options: opts,
    correctAnswer: winner.label,
    hint1: `Look at which bar is the ${askMost ? 'tallest' : 'shortest'}.`,
    hint2: `${askMost ? 'The tallest' : 'The shortest'} bar is ${winner.label} (${winner.count}).`,
    explanation: `${winner.label} has the ${askMost ? 'greatest' : 'smallest'} value (${winner.count}).`,
  };
}

// ── Q5: MORE_FEWER ─────────────────────────────────────────────────────────
export function genMoreFewer(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, distinct: true });
  const [a, b] = shuffleArray(ds.categories).slice(0, 2);
  const more = a.count > b.count ? a : b;
  const fewer = a.count > b.count ? b : a;
  const askMore = Math.random() > 0.5;
  const answer = askMore ? more.label : fewer.label;
  const others = ds.categories.filter((c) => c.id !== a.id && c.id !== b.id).map((c) => c.label);
  const opts = shuffleArray([a.label, b.label, ...others]).slice(0, Math.min(4, ds.categories.length));
  return {
    id, type: 'MORE_FEWER', difficulty: diff,
    questionText: `Look at "${ds.title}". Which has a ${askMore ? 'greater' : 'smaller'} value — ${a.label} or ${b.label}?`,
    graph: ds,
    options: opts,
    correctAnswer: answer,
    hint1: `Compare the height of the ${a.label} bar and the ${b.label} bar.`,
    hint2: `${more.label} has ${more.count} and ${fewer.label} has ${fewer.count} — so ${answer} is ${askMore ? 'greater' : 'smaller'}.`,
    explanation: `${more.label} (${more.count}) is greater than ${fewer.label} (${fewer.count}), so the answer is ${answer}.`,
  };
}

// ── Q6: ORDER_CATEGORIES ───────────────────────────────────────────────────
export function genOrderCategories(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, numCategories: diff === 3 ? 4 : 3, distinct: true });
  const sorted = [...ds.categories].sort((a, b) => a.count - b.count);
  const leastToMost = Math.random() > 0.5;
  const orderedList = leastToMost ? sorted : [...sorted].reverse();
  const correct = orderedList.map((c) => c.label).join(' → ');
  const distractors = new Set();
  let attempts = 0;
  while (distractors.size < 3 && attempts < 30) {
    attempts += 1;
    const candidate = shuffleArray(ds.categories.map((c) => c.label)).join(' → ');
    if (candidate !== correct) distractors.add(candidate);
  }
  const allOpts = shuffleArray([correct, ...distractors]).slice(0, 4);
  return {
    id, type: 'ORDER_CATEGORIES', difficulty: diff,
    questionText: `Order the categories in "${ds.title}" from ${leastToMost ? 'least to greatest' : 'greatest to least'} value.`,
    graph: ds,
    options: allOpts,
    correctAnswer: correct,
    hint1: `Compare the bar heights from ${leastToMost ? 'shortest to tallest' : 'tallest to shortest'}.`,
    hint2: `Values: ${ds.categories.map((c) => `${c.label} = ${c.count}`).join(', ')}.`,
    explanation: `Sorted ${leastToMost ? 'least to greatest' : 'greatest to least'}: ${correct}.`,
  };
}

// ── Q7: FIND_TOTAL ─────────────────────────────────────────────────────────
export function genFindTotal(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, numCategories: diff === 1 ? 3 : 4, maxUnits: diff === 3 ? 6 : 5 });
  const total = ds.categories.reduce((s, c) => s + c.count, 0);
  return {
    id, type: 'FIND_TOTAL', difficulty: diff,
    questionText: `What is the TOTAL value of all the bars in the "${ds.title}" graph?`,
    graph: ds,
    options: totalDistractors(total, scale),
    correctAnswer: total,
    hint1: `Read each bar using 1 line = ${scale}, then add all the values together.`,
    hint2: `${ds.categories.map((c) => `${c.count}`).join(' + ')} = ${total}.`,
    explanation: `${ds.categories.map((c) => `${c.label} (${c.count})`).join(' + ')} = ${total} in total.`,
  };
}

// ── Q8: FIND_DIFFERENCE ────────────────────────────────────────────────────
export function genFindDifference(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, distinct: true });
  const sorted = [...ds.categories].sort((a, b) => b.count - a.count);
  const [a, b] = diff === 3 ? [sorted[0], sorted[sorted.length - 1]] : shuffleArray(ds.categories).slice(0, 2);
  const bigger = a.count > b.count ? a : b;
  const smaller = a.count > b.count ? b : a;
  const difference = bigger.count - smaller.count;
  return {
    id, type: 'FIND_DIFFERENCE', difficulty: diff,
    questionText: `In the "${ds.title}" graph, how much MORE does ${bigger.label} have than ${smaller.label}?`,
    graph: ds,
    options: valueDistractors(difference, scale),
    correctAnswer: difference,
    hint1: `Read both bars using 1 line = ${scale}, then subtract the smaller from the larger.`,
    hint2: `${bigger.label} = ${bigger.count}, ${smaller.label} = ${smaller.count}. ${bigger.count} − ${smaller.count} = ${difference}.`,
    explanation: `${bigger.label} (${bigger.count}) − ${smaller.label} (${smaller.count}) = ${difference} more.`,
  };
}

// ── Q9: TWO_STEP_WORD_PROBLEM ──────────────────────────────────────────────
export function genTwoStepWordProblem(id, diff) {
  const scale = diff === 1 ? 2 : pick([2, 5, 10, 20]);
  const ds = generateDataset({ scaleValue: scale, distinct: true });
  const [a, b] = shuffleArray(ds.categories).slice(0, 2);
  const combined = a.count + b.count;
  const names = ['Zara', 'Kai', 'Ms. Delgado', 'Oliver', 'Lily', 'Ethan'];
  const name = pick(names);
  return {
    id, type: 'TWO_STEP_WORD_PROBLEM', difficulty: diff,
    questionText: `${name} looked at the "${ds.title}" graph (1 line = ${scale}). ${possessive(a.label)} bar reaches ${a.count / scale} lines and ${possessive(b.label)} bar reaches ${b.count / scale} lines. What is the combined value of ${a.label} and ${b.label}?`,
    graph: ds,
    options: totalDistractors(combined, scale),
    correctAnswer: combined,
    hint1: `Step 1: ${a.label} = ${a.count / scale} × ${scale} = ${a.count}. Find ${b.label} the same way!`,
    hint2: `Step 2: Add ${a.count} + ${b.count} = ${combined}.`,
    explanation: `${a.label}: ${a.count / scale} × ${scale} = ${a.count}. ${b.label}: ${b.count / scale} × ${scale} = ${b.count}. Total: ${a.count} + ${b.count} = ${combined}.`,
  };
}

// ── Q10: MIXED_REVIEW ──────────────────────────────────────────────────────
const ALL_GENERATORS = [
  genReadScale, genReadBarValue, genIdentifyAxis,
  genMostLeast, genMoreFewer, genOrderCategories,
  genFindTotal, genFindDifference, genTwoStepWordProblem,
];
export function genMixedReview(id, diff) {
  const fn = ALL_GENERATORS[Math.floor(Math.random() * ALL_GENERATORS.length)];
  return { ...fn(id, diff), type: 'MIXED_REVIEW' };
}
