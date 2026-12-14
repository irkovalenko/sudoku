import { buildBoard, buildNumberPad, bindControls, restartGame } from "./ui.js";
import { initModal } from "./modal.js";
import { initDifficulty } from "./difficulty.js";
import { loadPuzzle } from "./puzzle.js";

import { DotLottie } from "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const portrait = window.matchMedia("(orientation: portrait)");

const canvas = document.createElement("canvas");
document.getElementById("bg-animation").replaceChildren(canvas);

const bgConfig = () => ({
  src: `media/images/bg/${portrait.matches ? "portrait" : "landscape"}.lottie`,
  loop: true,
  autoplay: !reduceMotion,
  layout: { fit: "cover", align: [0.5, 0.5] },
  renderConfig: {
    autoResize: true,
    devicePixelRatio: Math.min(window.devicePixelRatio, 1.5),
  },
});

const bg = new DotLottie({ canvas, ...bgConfig() });
portrait.addEventListener("change", () => bg.load(bgConfig()));

buildNumberPad();
buildBoard();
bindControls();
initModal();
initDifficulty((levelId) => {
  try { localStorage.setItem("difficulty", levelId); } catch { }
  loadPuzzle(levelId);
  restartGame();
});