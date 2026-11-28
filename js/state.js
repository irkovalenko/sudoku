let saved = "easy";
try {
  const s = localStorage.getItem("difficulty");
  if (["easy", "medium", "hard"].includes(s)) saved = s;
} catch {}

export const state = {
  numSelected: null,
  tileSelected: null,
  errors: 0,
  scores: 0,
  notesMode: false,
  history: [],
  difficulty: saved,
};

export const MAX_ERRORS = 8;