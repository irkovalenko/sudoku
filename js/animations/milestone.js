import { playSparkle } from "../audio.js";

export function milestoneBurst(emoji, caption = "", level = 1) {
  const size = Math.min(window.innerWidth * 0.3, 160);

  const wrap = document.createElement("div");
  Object.assign(wrap.style, {
    position: "fixed",
    inset: "0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "20vh",
    pointerEvents: "none",
    zIndex: "9999",
  });

  const stage = document.createElement("div");

  Object.assign(stage.style, {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: "1",
    padding: "30px 45px",
    borderRadius: "28px",
    background: `
    radial-gradient(
      ellipse,
      rgba(255,255,255,0.55) 0%,
      rgba(255,235,205,0.25) 60%,
      transparent 100%
    )
  `,
    filter: "drop-shadow(0 8px 18px rgba(100,65,20,0.2))",
  });

  const halo = document.createElement("div");

  Object.assign(halo.style, {
    position: "absolute",
    width: `${size * 2.8}px`,
    height: `${size * 2.3}px`,
    left: "50%",
    top: "45%",
    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    background: `
    radial-gradient(
      ellipse,
       rgba(100, 235, 220, 0.75) 0%,
      rgba(45, 205, 195, 0.55) 35%,
        rgba(20, 170, 175, 0.30) 68%,
      transparent 100%
    )
  `,
    filter: "blur(12px)",
    pointerEvents: "none",
    zIndex: "0",
  });

  stage.append(halo);

  const main = document.createElement("span");
  main.textContent = emoji;
  Object.assign(main.style, { fontSize: `${size}px`, lineHeight: "1" });
  stage.append(main);

  if (caption) {
    const label = document.createElement("span");
    label.textContent = caption;
    Object.assign(label.style, {
      marginTop: "8px",
      fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
      fontSize: `${Math.min(Math.max(28, size * 0.4), window.innerWidth / (caption.length * 0.55)) * 0.8}px`,
      letterSpacing: "1px",
      whiteSpace: "pre-line",
      color: "#FFF3C4",
      paintOrder: "stroke fill",
    });
    stage.append(label);
    label.animate(
      [
        { opacity: 0 },
        { opacity: 0, offset: 0.3 },
        { opacity: 1, offset: 0.45 },
        { opacity: 1, offset: 0.8 },
        { opacity: 0 },
      ],
      { duration: 2200, fill: "both" },
    );
  }

  const sparkles = 10;
  for (let i = 0; i < sparkles; i++) {
    const s = document.createElement("span");
    s.textContent = "✨";
    Object.assign(s.style, {
      position: "absolute",
      left: "50%",
      top: `${size / 2}px`,
      fontSize: `${size * 0.22}px`,
      lineHeight: "1",
    });
    stage.append(s);

    const angle = (i / sparkles) * Math.PI * 2;
    const dist = size * (0.75 + Math.random() * 0.35);
    const x = Math.cos(angle) * dist;
    const y = Math.sin(angle) * dist;
    s.animate(
      [
        { transform: "translate(-50%, -50%) scale(0)", opacity: 0 },
        {
          transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1)`,
          opacity: 1,
          offset: 0.5,
        },
        {
          transform: `translate(-50%, -50%) translate(${x * 1.2}px, ${y * 1.2}px) scale(0)`,
          opacity: 0,
        },
      ],
      { duration: 900, delay: 700, easing: "ease-out", fill: "both" },
    );
  }

  wrap.append(stage);
  document.body.appendChild(wrap);
  playSparkle(0.7, level);

  const anim = main.animate(
    [
      { transform: "scale(0)", opacity: 0 },
      { transform: "scale(1.2)", opacity: 1, offset: 0.3 },
      { transform: "scale(1)", opacity: 1, offset: 0.4 },
      { transform: "scale(1)", opacity: 1, offset: 0.8 },
      { transform: "scale(1.1)", opacity: 0 },
    ],
    { duration: 2200, fill: "both" },
  );
  anim.onfinish = () => wrap.remove();
}
