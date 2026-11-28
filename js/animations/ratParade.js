export function ratParade() {
  const w = window.innerWidth;
  const size = Math.max(32, Math.min(64, w * 0.12));

  const enter = Math.max(2500, w * 2.5);
  const hold = 3000;
  const exit = enter;
  const total = enter + hold + exit;

  const FONT = 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';

  const wrap = document.createElement("div");
  Object.assign(wrap.style, {
    position: "fixed",
    left: "0",
    top: "20%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: `${size * 0.15}px`,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: "9999",
    willChange: "transform",
  });


  const caption = document.createElement("div");
  Object.assign(caption.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: `${size * 0.15}px`,
    fontFamily: FONT,
    fontSize: `${size * 0.5}px`,
    lineHeight: "1.1",
    letterSpacing: "0.04em",
    color: "#fff8e6",
    webkitTextStroke: `${Math.max(3, size * 0.09)}px #0b3d7a`,
    paintOrder: "stroke fill",
    textShadow: "0 4px 8px rgba(0, 40, 90, 0.45)",
    rotate: "-2deg",
  });

  const text = document.createElement("span");
  text.textContent = "Nieźle jak na chlebka";

  const img = document.createElement("img");
  img.src = "media/images/chlebek.png";
  img.alt = "";
  Object.assign(img.style, {
    height: `${size * 0.8}px`,
    width: "auto",
    webkitTextStroke: "0",
  });

  caption.append(text, img);


  const stage = document.createElement("div");
  Object.assign(stage.style, {
    position: "relative",
    paddingTop: `${size * 0.9}px`,
  });

  const sign = document.createElement("div");
  sign.textContent = "100 LAT";
  Object.assign(sign.style, {
    position: "absolute",
    top: "0",
    left: "50%",
    translate: "-50% 0",
    rotate: "2deg",
    padding: `${size * 0.05}px ${size * 0.5}px ${size * 0.9}px`,
    fontFamily: FONT,
    fontSize: `${size * 0.8}px`,
    lineHeight: "1.1",
    letterSpacing: "0.06em",
    color: "#e8504a",
    webkitTextStroke: `${Math.max(2, size * 0.04)}px #7a1f1a`,
    paintOrder: "stroke fill",
    background: "linear-gradient(#fff8e6, #ffe9c4)",
    border: `${Math.max(3, size * 0.07)}px solid #0b3d7a`,
    borderRadius: `${size * 0.25}px`,
    boxShadow: "0 8px 18px rgba(0, 40, 90, 0.4)",
  });

  const rats = document.createElement("div");
  Object.assign(rats.style, {
    position: "relative",
    display: "flex",
    gap: `${size * 0.08}px`,
    fontSize: `${size}px`,
    lineHeight: "1",
  });

  ["🎊", "🐀", "🐀", "🐀"].forEach((emoji, i) => {
    const el = document.createElement("span");
    el.textContent = emoji;
    rats.appendChild(el);
    el.animate(
      [
        { transform: "translateY(0)" },
        { transform: `translateY(${-size * 0.25}px)` },
        { transform: "translateY(0)" },
      ],
      { duration: 350, iterations: Infinity, delay: i * 90, easing: "ease-in-out" }
    );
  });

  stage.append(sign, rats);
  wrap.append(caption, stage);
  document.body.appendChild(wrap);

  const center = `calc(${w / 2}px - 50%)`;

  const anim = wrap.animate(
    [
      { transform: `translateX(${w}px)`, easing: "ease-out" },
      { transform: `translateX(${center})`, offset: enter / total },
      { transform: `translateX(${center})`, offset: (enter + hold) / total, easing: "ease-in" },
      { transform: "translateX(-100%)" },
    ],
    { duration: total, fill: "forwards" }
  );
  anim.onfinish = () => wrap.remove();
}