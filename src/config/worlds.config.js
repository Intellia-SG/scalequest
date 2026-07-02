// src/config/worlds.config.js
export const WORLDS = [
  {
    id: 0,
    name: 'Sports Day Scoreboard',
    emoji: '🏅',
    accent: '#F59E0B',
    description: 'Help Zara and Kai read the house-point bar graph at Sports Day',
    tags: ['READ_SCALE', 'READ_BAR_VALUE', 'IDENTIFY_AXIS'],
    questionCount: 34,
    boss: { name: 'Scale Serpent', emoji: '🐍', reward: 'Scale Star Badge 🏅' },
  },
  {
    id: 1,
    name: 'Weekly Weather Watch',
    emoji: '🌦️',
    accent: '#10B981',
    description: "Compare weather bar graphs with Ms. Delgado's class",
    tags: ['MOST_LEAST', 'MORE_FEWER', 'ORDER_CATEGORIES'],
    questionCount: 33,
    boss: { name: 'Cloudy Confuser', emoji: '☁️', reward: 'Weather Whiz Badge 🌦️' },
  },
  {
    id: 2,
    name: 'Data Detective HQ',
    emoji: '🔍',
    accent: '#6366F1',
    description: 'Solve totals, differences, and tricky two-step cases',
    tags: ['FIND_TOTAL', 'FIND_DIFFERENCE', 'TWO_STEP_WORD_PROBLEM', 'MIXED_REVIEW'],
    questionCount: 33,
    boss: { name: 'Number Ninja', emoji: '🥷', reward: 'Data Detective Badge 🔍' },
  },
];

export const PLAY_MODES = [
  { id: 'guided',      name: 'Guided Practice',      icon: '🧭', desc: '5 questions with hints, no time pressure', questionCount: 5,  hints: true,  timed: false, lives: false },
  { id: 'independent', name: 'Independent Practice', icon: '✍️', desc: '10 questions, no hints, full XP',           questionCount: 10, hints: false, timed: false, lives: false },
  { id: 'timed',       name: 'Timed Challenge',      icon: '⏱️', desc: '8 questions in 60 seconds, bonus XP',       questionCount: 8,  hints: false, timed: true,  timeLimit: 60, lives: false },
  { id: 'boss',        name: 'Boss Battle',          icon: '👑', desc: '5 questions, 3 lives — defeat the boss!',  questionCount: 5,  hints: false, timed: false, lives: true },
];

export const BADGES = [
  { id: 'first_bar',      name: 'First Bar',          icon: '📊', desc: 'First correct answer' },
  { id: 'scale_master',   name: 'Scale Master',       icon: '📏', desc: '5 consecutive correct' },
  { id: 'sports_star',    name: 'Sports Star',        icon: '🏅', desc: 'Complete World 1' },
  { id: 'weather_whiz',   name: 'Weather Whiz',       icon: '🌦️', desc: 'Complete World 2' },
  { id: 'data_detective', name: 'Data Detective',     icon: '🔍', desc: 'Complete World 3' },
  { id: 'bar_master',     name: 'Bar Graph Master',   icon: '🏆', desc: 'Complete all 3 worlds' },
  { id: 'graph_boss',     name: 'Graph Boss',         icon: '👑', desc: 'Defeat a boss battle' },
];

export const XP_REWARDS = { CORRECT: 10, STREAK_BONUS: 15, STATION_COMPLETE: 20, WORLD_COMPLETE: 50, BOSS_WIN: 100 };
