// src/core/questions/barGraphFactory.js
//
// Generates random bar-graph datasets for use in question generators
// and simulate stations.
// INVARIANT: every category.count is an exact multiple of scaleValue.

const THEMES = [
  {
    title: 'House Points at Sports Day',
    axisIcon: '🏅',
    categories: [
      { id: 'red',    label: 'Red House',    emoji: '🔴' },
      { id: 'blue',   label: 'Blue House',   emoji: '🔵' },
      { id: 'yellow', label: 'Yellow House', emoji: '🟡' },
      { id: 'green',  label: 'Green House',  emoji: '🟢' },
    ],
  },
  {
    title: 'Rainy Days Each Month',
    axisIcon: '🌧️',
    categories: [
      { id: 'jan', label: 'January',  emoji: '☔' },
      { id: 'feb', label: 'February', emoji: '🌧️' },
      { id: 'mar', label: 'March',    emoji: '⛈️' },
      { id: 'apr', label: 'April',    emoji: '🌦️' },
    ],
  },
  {
    title: 'Books Read This Term',
    axisIcon: '📚',
    categories: [
      { id: '3a', label: 'Class 3A', emoji: '📗' },
      { id: '3b', label: 'Class 3B', emoji: '📘' },
      { id: '3c', label: 'Class 3C', emoji: '📙' },
      { id: '3d', label: 'Class 3D', emoji: '📕' },
    ],
  },
  {
    title: 'Fruit Sold at the Canteen',
    axisIcon: '🍎',
    categories: [
      { id: 'apple',  label: 'Apple',  emoji: '🍎' },
      { id: 'banana', label: 'Banana', emoji: '🍌' },
      { id: 'grape',  label: 'Grape',  emoji: '🍇' },
      { id: 'orange', label: 'Orange', emoji: '🍊' },
    ],
  },
  {
    title: 'Minutes Spent on Homework',
    axisIcon: '⏱️',
    categories: [
      { id: 'mon', label: 'Monday',    emoji: '📖' },
      { id: 'tue', label: 'Tuesday',   emoji: '✏️' },
      { id: 'wed', label: 'Wednesday', emoji: '📝' },
      { id: 'thu', label: 'Thursday',  emoji: '📓' },
    ],
  },
  {
    title: 'Goals Scored This Season',
    axisIcon: '⚽',
    categories: [
      { id: 'tigers', label: 'Tigers', emoji: '🐯' },
      { id: 'eagles', label: 'Eagles', emoji: '🦅' },
      { id: 'sharks', label: 'Sharks', emoji: '🦈' },
      { id: 'wolves', label: 'Wolves', emoji: '🐺' },
    ],
  },
  {
    title: 'Marbles Collected',
    axisIcon: '🔵',
    categories: [
      { id: 'amy',  label: 'Amy',  emoji: '🟣' },
      { id: 'ben',  label: 'Ben',  emoji: '🟠' },
      { id: 'cara', label: 'Cara', emoji: '🟢' },
      { id: 'dev',  label: 'Dev',  emoji: '🔵' },
    ],
  },
  {
    title: 'Cups of Lemonade Sold',
    axisIcon: '🍋',
    categories: [
      { id: 'mon', label: 'Monday',    emoji: '🥤' },
      { id: 'wed', label: 'Wednesday', emoji: '🧃' },
      { id: 'fri', label: 'Friday',    emoji: '🍋' },
      { id: 'sat', label: 'Saturday',  emoji: '🥛' },
    ],
  },
  {
    title: 'Fish Caught at the Pond',
    axisIcon: '🐟',
    categories: [
      { id: 'week1', label: 'Week 1', emoji: '🐠' },
      { id: 'week2', label: 'Week 2', emoji: '🐟' },
      { id: 'week3', label: 'Week 3', emoji: '🐡' },
      { id: 'week4', label: 'Week 4', emoji: '🦈' },
    ],
  },
  {
    title: 'Visitors to the School Fair',
    axisIcon: '🎪',
    categories: [
      { id: 'game', label: 'Game Stall', emoji: '🎯' },
      { id: 'food', label: 'Food Stall', emoji: '🍿' },
      { id: 'art',  label: 'Art Stall',  emoji: '🎨' },
      { id: 'book', label: 'Book Stall', emoji: '📚' },
    ],
  },
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SCALE_VALUES = [2, 5, 10, 20];

/**
 * Generate a complete randomised bar-graph dataset.
 * When `distinct` is true (default true), every category gets a unique height
 * so comparison, ordering, tallest, and difference questions never have ties.
 */
export function generateDataset({
  numCategories = 4,
  scaleValue    = null,
  maxUnits      = 6,
  minUnits      = 1,
  distinct      = true,
} = {}) {
  const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  const scale = scaleValue ?? SCALE_VALUES[Math.floor(Math.random() * SCALE_VALUES.length)];

  const cats = shuffleArray(theme.categories).slice(0, numCategories);
  let unitPool = [];
  for (let u = minUnits; u <= maxUnits; u++) unitPool.push(u);

  let chosenUnits;
  if (distinct && unitPool.length >= numCategories) {
    chosenUnits = shuffleArray(unitPool).slice(0, numCategories);
  } else {
    chosenUnits = cats.map(() => randInt(minUnits, maxUnits));
  }

  const categories = cats.map((cat, idx) => ({
    ...cat,
    count: chosenUnits[idx] * scale,
  }));

  return {
    title:      theme.title,
    axisIcon:   theme.axisIcon,
    scaleValue: scale,
    axisMax:    maxUnits * scale,
    categories,
  };
}

export function generateDataTable(opts = {}) {
  const dataset = generateDataset(opts);
  return {
    ...dataset,
    categories: dataset.categories.map((cat) => ({
      ...cat,
      targetLines: cat.count / dataset.scaleValue,
    })),
  };
}

export { shuffleArray, randInt };
