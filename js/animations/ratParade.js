
const SONG_SRC = "media/sounds/finish_song.mp3";
const SONG_MS = 15000;
const ENTER_MS = 1800;
const EXIT_MS = 650;

const findBoard = () =>
  document.getElementById("board") ??
  document.getElementById("0-0")?.parentElement ??
  null;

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
        audio.volume = Math.max(
          0,
          from * (1 - (performance.now() - t0) / FADE)
        );
      }, 50);
    }, ms - FADE);

    if (audio) {
      audio.currentTime = 0;
      audio.addEventListener("ended", end, { once: true });
      audio.play?.().catch(() => { });
    }
  });
}

export async function ratParade({
  board = findBoard(),
  song = SONG_SRC,
  songMs = SONG_MS,
} = {}) {
  const vw = window.innerWidth;
  const B = Math.min(vw * 0.92, 620);
  const u = B / 100;
  const size = B / 4.8;

  const FONT =
    'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';


  const blurOverlay = document.createElement("div");
  blurOverlay.id = "rat-parade-blur";
  document.body.appendChild(blurOverlay);


  const wrap = document.createElement("div");

  Object.assign(wrap.style, {
    position: "fixed",
    left: "0",
    top: "50%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: "9999",
    willChange: "transform",
    transform: `translate(${vw}px, -50%)`,
  });

  // Message box
  const messageBox = document.createElement("div");
  messageBox.className = "message-box";

  Object.assign(messageBox.style, {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: `${u * 1.5}px`,
    maxWidth: "90vw",
    position: "relative",
    zIndex: "1",
  });

  // Caption
  const caption = document.createElement("div");

  Object.assign(caption.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: `${u * 2}px`,
  });

  const text = document.createElement("span");
  text.textContent = "Nieźle jak na chlebka";

  const img = document.createElement("img");
  img.src = "media/images/chlebek.png";
  img.alt = "";

  Object.assign(img.style, {
    height: `${u * 8}px`,
    width: "auto",
    objectFit: "contain",
  });

  caption.append(text, img);

  // 100 LAT title
  const title = document.createElement("div");
  title.textContent = "100 LAT";

  Object.assign(title.style, {
    fontFamily: FONT,
    fontSize: `${u * 12}px`,
    lineHeight: "1.05",
    letterSpacing: "0.06em",
    color: "#000",
  });

  messageBox.append(caption, title);

  // Rats
  const rats = document.createElement("div");

  Object.assign(rats.style, {
    display: "flex",
    alignItems: "flex-end",
    gap: `${u * 0.8}px`,
    fontSize: `${size}px`,
    lineHeight: "1",
    marginTop: `${u * 3}px`,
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
        {
          duration: 350,
          iterations: Infinity,
          delay: i * 90,
          easing: "ease-in-out",
        }
      )
    );
  });

  wrap.append(messageBox, rats);
  document.body.appendChild(wrap);

  // Horizontal center position
  const center = `calc(${vw / 2}px - 50%)`;

  // Start the song
  const songDone = playSong(song, songMs);

  // 1. Enter from the right and stop in the screen center
  const enter = wrap.animate(
    [
      { transform: `translate(${vw}px, -50%)` },
      { transform: `translate(${center}, -50%)` },
    ],
    {
      duration: ENTER_MS,
      easing: "ease-out",
      fill: "forwards",
    }
  );

  // 2. Stay centered while the song plays
  await Promise.all([enter.finished, songDone]);

  // 3. Speed up the rats and leave to the left
  hops.forEach((h) => {
    h.playbackRate = 2.6;
  });

  const exit = wrap.animate(
    [
      { transform: `translate(${center}, -50%)` },
      { transform: "translate(-100%, -50%)" },
    ],
    {
      duration: EXIT_MS,
      easing: "cubic-bezier(0.6, 0, 1, 0.7)",
      fill: "forwards",
    }
  );

  await exit.finished;

  wrap.remove();
  blurOverlay.remove();
}
