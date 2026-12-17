// src/features/story/storyScripts/slides.js
// ONLY 3 Sections (A, B, C) aligned 1-to-1 with Simulation Stations A, B, C!

export const STORY_SLIDES = [
  {
    section: 'A',
    panel: 1,
    title: 'Section A: Check the Scale First!',
    text: "At School Sports Day, Zara and Kai keep score on a giant bar graph. Oliver looks at Red House's bar reaching the 4th line and shouts, \"Red House has 4 points!\" Zara gently stops him and points to the SCALE up the side: 1 line = 5 points. So 4 lines means 4 × 5 = 20 points — not 4!",
    highlight: 'Lines × Scale = Real Value! Always check what 1 gridline stands for.',
    character: 'Zara',
    characterEmoji: '👧',
    image: '/assets/images/story/3.png',
    imageBg: '#2d1b6b',
    imageEmoji: '📏',
    bubble: 'Wait, Oliver! Each line is worth 5 points, so 4 lines = 4 × 5 = 20 points!',
  },
  {
    section: 'B',
    panel: 2,
    title: 'Section B: Count Real Data & Build the Bars',
    text: 'How did Zara and Kai build the bar graph from scratch? First, they counted real items at school — canteen fruit packs, beanbags, and event points — and wrote each total in a neat Data Table. Then they chose a smart scale (like 1 line = 2, 5, or 10) and grew each bar up to its matching gridline!',
    highlight: 'Real Items → Data Table → Smart Scale → Grow Each Bar to Its Gridline!',
    character: 'Kai',
    characterEmoji: '👦',
    image: '/assets/images/story/1.png',
    imageBg: '#1a0f4e',
    imageEmoji: '📊',
    bubble: 'I count the items into our table first, then colour each bar one scale-step at a time!',
  },
  {
    section: 'C',
    panel: 3,
    title: 'Section C: Compare Bars & Find the Total',
    text: 'With all four bars complete (Red 20, Blue 15, Yellow 10, Green 5), Ms. Delgado turns the class into Graph Detectives! Which house scored the MOST? Which scored the FEWEST? How many MORE points did Red get than Yellow (20 − 10 = 10)? And what is the TOTAL altogether (20 + 15 + 10 + 5 = 50)?',
    highlight: 'Tallest = Most · Shortest = Fewest · Subtract to Compare · Add All for Total!',
    character: 'Ms. Delgado',
    characterEmoji: '👩‍🏫',
    image: '/assets/images/story/4.png',
    imageBg: '#160b36',
    imageEmoji: '🔍',
    bubble: 'Read each bar using the scale first — then you can compare or add them all up!',
  },
];
