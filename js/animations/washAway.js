export function washAway(onCovered, duration = 1800) {
  const wave = document.createElement("div");
  wave.className = "wave";
  wave.innerHTML = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0 H90 C100 10 80 20 90 30 S80 50 90 60 S80 80 90 100 H0 Z"/>
    </svg>`;
  document.body.append(wave);

  const anim = wave.animate(
    [
      { transform: "translateX(-200vw)" },
      { transform: "translateX(100vw)" },
    ],
    { duration, easing: "ease-in-out", fill: "forwards" }
  );

  // the screen is fully covered around 40-67% of the sweep
  setTimeout(onCovered, duration * 0.53);

  return anim.finished.then(() => wave.remove());
}