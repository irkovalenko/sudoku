export function ratParade(boardEl) {
  const vw = window.innerWidth;
  const rect = boardEl?.getBoundingClientRect();

  const B = rect ? rect.width : Math.min(vw * 0.92, 620);
  const u = B / 100;
  const size = B / 4.8;

  const enter = Math.max(2500, vw * 2.5);
  const hold = 3000;
  const exit = enter;
  const total = enter + hold + exit;

  const FONT = 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';

  const wrap = document.createElement("div");
  Object.assign(wrap.style, {
    position: "fixed",
    left: "0",
    top: rect ? `${Math.max(0, rect.top - u * 19)}px` : "20%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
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
    gap: `${u * 2}px`,
    fontFamily: FONT,
    fontSize: `${u * 6.5}px`,
    lineHeight: "1.1",
    letterSpacing: "0.04em",
    color: "#000",
    paintOrder: "stroke fill",
    rotate: "-2deg",
    marginBottom: `${-u * 4}px`,
    position: "relative",
    zIndex: "1",
  });

  const text = document.createElement("span");
  text.textContent = "Nieźle jak na chlebka";

  const img = document.createElement("img");
  img.src = "media/images/chlebek.png";
  img.alt = "";
  Object.assign(img.style, {
    height: `${u * 8}px`,
    width: "auto",
  });

  caption.append(text, img);

  const sign = document.createElement("div");
  Object.assign(sign.style, {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rotate: "2deg",
    padding: `${u * 1.5}px ${u * 5}px ${u * 2}px`,
    position: "relative",
    zIndex: "1",
    background: "linear-gradient(#fff8e6, #ffe9c4)",
    border: `${Math.max(3, u * 0.8)}px solid #0b3d7a`,
    borderRadius: `${u * 3}px`,
    boxShadow: `0 ${u}px ${u * 2.5}px rgba(0, 40, 90, 0.4)`,
  });

  const title = document.createElement("div");
  title.textContent = "100 LAT";
  Object.assign(title.style, {
    fontFamily: FONT,
    fontSize: `${u * 15}px`,
    lineHeight: "1.05",
    letterSpacing: "0.06em",
    color: "#000",
  });

  const rats = document.createElement("div");
  Object.assign(rats.style, {
    display: "flex",
    alignItems: "flex-end",
    gap: `${u * 0.8}px`,
    fontSize: `${size}px`,
    lineHeight: "1",
    marginTop: "0px",
    position: "relative",
    zIndex: "0",
  });

  const WHITE = "grayscale(1) brightness(2.4) drop-shadow(0 0 1.5px rgba(0, 0, 0, 0.55))";
  const BLACK = "grayscale(1) brightness(0.18)";
  [
    { emoji: "🎊" },
    { emoji: "🐀", filter: WHITE },
    { emoji: "🐀" },
    { emoji: "🐀", filter: BLACK },
  ].forEach(({ emoji, filter }, i) => {
    const el = document.createElement("span");
    el.textContent = emoji;
    if (filter) el.style.filter = filter;
    rats.appendChild(el);
    el.animate(
      [
        { transform: "translateY(0)" },
        { transform: `translateY(${-size * 0.2}px)` },
        { transform: "translateY(0)" },
      ],
      { duration: 350, iterations: Infinity, delay: i * 90, easing: "ease-in-out" }
    );
  });

  sign.append(title);
  wrap.append(caption, sign, rats);
  document.body.appendChild(wrap);

  const center = `calc(${vw / 2}px - 50%)`;

  const anim = wrap.animate(
    [
      { transform: `translateX(${vw}px)`, easing: "ease-out" },
      { transform: `translateX(${center})`, offset: enter / total },
      { transform: `translateX(${center})`, offset: (enter + hold) / total, easing: "ease-in" },
      { transform: "translateX(-100%)" },
    ],
    { duration: total, fill: "forwards" }
  );
  anim.onfinish = () => wrap.remove();
}