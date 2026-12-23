import { buildBoard, buildNumberPad, bindControls, restartGame } from "./ui.js";
import { initModal } from "./modal.js";
import { initDifficulty } from "./difficulty.js";
import { loadPuzzle } from "./puzzle.js";

buildNumberPad();
buildBoard();
bindControls();
initModal();
initDifficulty((levelId) => {
  try { localStorage.setItem("difficulty", levelId); } catch { }
  loadPuzzle(levelId);
  restartGame();
});