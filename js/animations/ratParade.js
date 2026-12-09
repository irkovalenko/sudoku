const SONG_SRC = "media/sounds/finish_song.mp3";
const SONG_MS = 15000;
const ENTER_MS = 1800;
const EXIT_MS = 650;

const findBoard = () =>
  document.getElementById("board") ?? document.getElementById("0-0")?.parentElement ?? null;

function blurBoard(board) {
  if (!board) return () => { };
  const prev = {
    filter: board.style.filter,
    transition: board.style.transition,
    pointerEvents: board.style.pointerEvents,
  };
  board.style.transition = "filter 0.4s ease";
  board.style.filter = "blur(6px)";
  board.style.pointerEvents = "none";
  return () => {
    board.style.filter = prev.filter;
    board.style.pointerEvents = prev.pointerEvents;
    setTimeout(() => (board.style.transition = prev.transition), 450);
  };
}

function playSong(src, ms) {
  return new Promise((resolve) => {
    let audio = null;
    try {
      if (src) audio = src instanceof HTMLMediaElement ? src : new Audio(src);
    } catch { }

    const FADE = 500;
    let fade = null;
    let done = false;

    const end = () => {
      if (done) return;
      done = true;
      clearTimeout(limit);
      clearTimeout(fadeStart);
      clearInterval(fade);
      if (audio) {
        audio.pause();
        audio.volume = 1;
      }
      resolve();
    };

    const limit = setTimeout(end, ms);
    const fadeStart = setTimeout(() => {
      if (!audio) return;
      const from = audio.volume;
      const t0 = performance.now();
      fade = setInterval(() => {
        audio.volume = Math.max(0, from * (1 - (performance.now() - t0) / FADE));
      }, 50);
    }, ms - FADE);

    if (audio) {
      audio.currentTime = 0;
      audio.addEventListener("ended", end, { once: true });
      audio.play?.().catch(() => { });
    }
  });
}

export async function ratParade({ board = findBoard(), song = SONG_SRC, songMs = SONG_MS } = {}) {
  const vw = window.innerWidth;
  const rect = board?.getBoundingClientRect();

  const B = rect ? rect.width : Math.min(vw * 0.92, 620);
  const u = B / 100;
  const size = B / 4.8;

  const FONT = 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';

  const blurOverlay = document.createElement("div");
  blurOverlay.id = "rat-parade-blur";
  document.body.appendChild(blurOverlay);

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
    transform: `translateX(${vw}px)`,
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
    webkitTextStroke: `${Math.max(2, u * 0.6)}px #fff`,
    paintOrder: "stroke fill",
    rotate: "-2deg",
    marginBottom: `${u * 5}px`, // clear gap above the sign (both are slightly rotated)
    position: "relative",
    zIndex: "1",
  });

  const text = document.createElement("span");
  text.textContent = "Nieźle jak na chlebka";

  const img = document.createElement("img");
  img.src = "media/images/chlebek.png";
  img.alt = "";
  Object.assign(img.style, { height: `${u * 8}px`, width: "auto" });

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
    marginTop: `${size * 0.25 + u * 5}px`, // hop height + clear gap: rats sit fully below the sign
    position: "relative",
    zIndex: "0",
  });
  const hops = [];
  [
    { emoji: "🎊" },
    { emoji: "🐀" },
    { emoji: "🐀" },
    { emoji: "🐀" },
  ].forEach(({ emoji, filter }, i) => {
    const el = document.createElement("span");
    el.textContent = emoji;
    if (filter) el.style.filter = filter;
    rats.appendChild(el);
    hops.push(
      el.animate(
        [
          { transform: "translateY(0)" },
          { transform: `translateY(${-size * 0.25}px)` },
          { transform: "translateY(0)" },
        ],
        { duration: 350, iterations: Infinity, delay: i * 90, easing: "ease-in-out" }
      )
    );
  });

  sign.append(title);
  wrap.append(caption, sign, rats);
  document.body.appendChild(wrap);

  const center = `calc(${vw / 2}px - 50%)`;

  // the song starts together with the parade
  const songDone = playSong(song, songMs);

  // 1) hop in to the centre
  const enter = wrap.animate(
    [{ transform: `translateX(${vw}px)` }, { transform: `translateX(${center})` }],
    { duration: ENTER_MS, easing: "ease-out", fill: "forwards" }
  );

  // 2) stay in the centre, bouncing, until the song is over
  await Promise.all([enter.finished, songDone]);

  // 3) song is over: the rats hop off to the left, fast
  hops.forEach((h) => (h.playbackRate = 2.6));
  const exit = wrap.animate(
    [{ transform: `translateX(${center})` }, { transform: "translateX(-100%)" }],
    { duration: EXIT_MS, easing: "cubic-bezier(0.6, 0, 1, 0.7)", fill: "forwards" }
  );
  await exit.finished;

  wrap.remove();
  blurOverlay.remove();
}