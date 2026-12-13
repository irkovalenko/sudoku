import { buildBoard, buildNumberPad, bindControls, restartGame } from "./ui.js";
import { initModal } from "./modal.js";
import { initDifficulty } from "./difficulty.js";
import { loadPuzzle } from "./puzzle.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const bg = lottie.loadAnimation({
  container: document.getElementById("bg-animation"),
  renderer: "svg",
  loop: true,
  autoplay: !reduceMotion,
  path: "media/images/bg.json",
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});

if (reduceMotion) bg.goToAndStop(0, true);

buildNumberPad();
buildBoard();
bindControls();
initModal();
initDifficulty((levelId) => {
  try { localStorage.setItem("difficulty", levelId); } catch { }
  loadPuzzle(levelId);
  restartGame();
});