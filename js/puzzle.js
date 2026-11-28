import { state } from "./state.js";

const GIVENS = { easy: 40, medium: 32, hard: 26 };

const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function candidates(g, i) {
  const r = Math.floor(i / 9), c = i % 9;
  const used = new Set();
  for (let k = 0; k < 9; k++) {
    used.add(g[r * 9 + k]);
    used.add(g[k * 9 + c]);
  }
  const br = r - (r % 3), bc = c - (c % 3);
  for (let y = 0; y < 3; y++)
    for (let x = 0; x < 3; x++) used.add(g[(br + y) * 9 + bc + x]);
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}

function solve(g, limit, randomize = false) {
  let best = -1, bestCands = null;
  for (let i = 0; i < 81; i++) {
    if (g[i] !== 0) continue;
    const cs = candidates(g, i);
    if (cs.length === 0) return 0;
    if (!bestCands || cs.length < bestCands.length) { best = i; bestCands = cs; }
  }
  if (best === -1) return 1; // grid full

  if (randomize) shuffle(bestCands);
  let count = 0;
  for (const n of bestCands) {
    g[best] = n;
    count += solve(g, limit - count, randomize);
    if (count >= limit) { if (!randomize) g[best] = 0; return count; }
    g[best] = 0;
  }
  return count;
}

function generate(givens) {
  const full = Array(81).fill(0);
  (function fill(i) {
    if (i === 81) return true;
    for (const n of shuffle(candidates(full, i))) {
      full[i] = n;
      if (fill(i + 1)) return true;
    }
    full[i] = 0;
    return false;
  })(0);

  const puzzle = [...full];
  let clues = 81;
  for (const i of shuffle([...Array(81).keys()])) {
    if (clues <= givens) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (solve([...puzzle], 2) !== 1) puzzle[i] = keep;
    else clues--;
  }
  return { puzzle, full };
}

const toRows = (arr, empty = "") =>
  Array.from({ length: 9 }, (_, r) =>
    arr.slice(r * 9, r * 9 + 9).map((n) => n || empty).join("")
  );

export let board;
export let solution;

export function loadPuzzle(level = state.difficulty) {
  const { puzzle, full } = generate(GIVENS[level] ?? GIVENS.easy);
  board = toRows(puzzle, "-");
  solution = toRows(full);
}

loadPuzzle();