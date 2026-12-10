const FONT = 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';
const SEAGULL_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <!-- legs -->
  <path d="M47,66 L45,88 M45,88 L39,91 M45,88 L50,91" stroke="#e39a12" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M59,66 L59,88 M59,88 L53,91 M59,88 L64,91" stroke="#f0a91c" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- tail -->
  <path d="M80,52 L97,60 L83,63 Z" fill="#5b6168"/>
  <!-- body -->
  <path d="M24,30 C21,48 30,66 52,67 C66,68 78,62 86,56 C78,50 66,44 55,40 C47,37 43,32 43,26 Z" fill="#eef1f4"/>
  <path d="M27,48 C32,60 42,66 54,67 C68,67 78,62 86,56 C76,64 62,70 50,69 C38,68 30,60 27,48 Z" fill="#d9dee3"/>
  <!-- head -->
  <circle cx="34" cy="26" r="12" fill="#f6f8fa"/>
  <path d="M23,23.5 L9,28 L23,31.5 Z" fill="#f5b81f"/>
  <path d="M23,28 L9,28 L23,31.5 Z" fill="#e39a12"/>
  <g class="eye">
    <circle cx="30.5" cy="23" r="2.1" fill="#2f3337"/>
    <circle cx="29.9" cy="22.4" r="0.7" fill="#fff"/>
  </g>
  <!-- wing -->
  <path d="M44,41 C56,35 74,42 93,56 C80,61 64,63 53,59 C46,55 42,48 44,41 Z" fill="#c9d0d6"/>
  <path d="M77,46 C84,49 89,52 93,56 C88,58 83,59 79,59 C76,55 75,50 77,46 Z" fill="#4f565d"/>
  <path d="M50,47 C58,46 66,48 72,51" stroke="#b5bdc4" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</svg>`;

export function sneakySeagull(message = "Co, spodobało się?", { stay = 2600 } = {}) {
    const size = Math.min(window.innerWidth * 0.42, 260);

    const box = document.createElement("div");
    Object.assign(box.style, {
        position: "fixed",
        left: "50%",
        top: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        pointerEvents: "none",
        zIndex: "10001",
        willChange: "transform",
        transform: "translate(-50%, -50%)",
        width: "max-content",
        maxWidth: "95vw",
    });

    const bubble = document.createElement("div");
    bubble.className = "message-box";
    bubble.textContent = message;
    const bird = document.createElement("div");
    bird.setAttribute("aria-hidden", "true");
    bird.innerHTML = SEAGULL_SVG;
    Object.assign(bird.style, {
        width: `${size}px`,
        height: `${size}px`,
        flexShrink: "0",
        filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45))",
    });

    box.append(bubble, bird);
    document.body.append(box);

    return (async () => {

        const bob = bird.animate(
            [
                { transform: "translateY(0)" },
                { transform: "translateY(-9px)" },
                { transform: "translateY(0)" },
            ],
            { duration: 600, iterations: Infinity, easing: "ease-in-out" }
        );
        // occasional blink
        const eye = bird.querySelector(".eye");
        if (eye) Object.assign(eye.style, { transformBox: "fill-box", transformOrigin: "center" });
        const blink = eye?.animate(
            [
                { transform: "scaleY(1)" },
                { transform: "scaleY(1)", offset: 0.9 },
                { transform: "scaleY(0.1)", offset: 0.95 },
                { transform: "scaleY(1)" },
            ],
            { duration: 1800, iterations: Infinity }
        );
        await new Promise((r) => setTimeout(r, stay));
        bob.cancel();
        blink?.cancel();
        box.remove();
    })();
}

export function partyScreen(message = "Idź świętować") {
    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "10002",
        background: "rgba(11, 61, 122, 0.28)",
        backdropFilter: "blur(3px)",
        webkitBackdropFilter: "blur(3px)",
        cursor: "pointer",
        touchAction: "manipulation",
    });

    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });

    const label = document.createElement("div");
    label.textContent = message;
    const vw = window.innerWidth;
    Object.assign(label.style, {
        position: "absolute",
        inset: "0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        whiteSpace: "pre-line",
        font: `700 ${Math.min(vw * 0.2, 150)}px/1 ${FONT}`,
        letterSpacing: "0.04em",
        color: "#000",
        webkitTextStroke: `${Math.max(3, vw * 0.01)}px #fff`,
        paintOrder: "stroke fill",
        pointerEvents: "none",
    });
    if (message.includes(" ")) label.textContent = message.replace(" ", "\n");

    overlay.append(canvas, label);
    document.body.append(overlay);

    label.animate(
        [
            { transform: "scale(0.2) rotate(-8deg)", opacity: 0 },
            { transform: "scale(1.15) rotate(3deg)", opacity: 1, offset: 0.6 },
            { transform: "scale(1) rotate(-2deg)", opacity: 1 },
        ],
        { duration: 700, easing: "ease-out", fill: "forwards" }
    );

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    let W = 0, H = 0;
    const resize = () => {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = ["#e8504a", "#ffd24a", "#00BEEA", "#76DFFF", "#ffffff", "#7ad37a", "#ff8fc7"];
    const unit = Math.max(W, 360) / 360;
    const piece = (burst) => ({
        x: burst ? W / 2 : Math.random() * W,
        y: burst ? H / 2 : -20 * unit,
        vx: burst ? (Math.random() - 0.5) * 1100 : (Math.random() - 0.5) * 90,
        vy: burst ? -300 - Math.random() * 800 : 120 + Math.random() * 220,
        w: (10 + Math.random() * 14) * unit,
        h: (6 + Math.random() * 10) * unit,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 12,
        flip: Math.random() * 6.28,
        color: COLORS[(Math.random() * COLORS.length) | 0],
    });

    const pieces = Array.from({ length: 160 }, () => piece(true));
    let raf = 0;
    let last = performance.now();
    let closed = false;

    const frame = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < pieces.length; i++) {
            const p = pieces[i];
            p.vy += 500 * dt;
            p.vx *= 1 - 0.8 * dt;
            p.vy = Math.min(p.vy, 320 * unit);
            p.x += p.vx * dt + Math.sin(p.flip) * 30 * dt;
            p.y += p.vy * dt;
            p.rot += p.vr * dt;
            p.flip += 6 * dt;
            if (p.y > H + 30) pieces[i] = piece(false);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.scale(1, Math.cos(p.flip));
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        }

        if (pieces.length < 260 && Math.random() < 0.6) pieces.push(piece(false));
        if (!closed) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const close = () => {
        if (closed) return;
        closed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        overlay
            .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" })
            .finished.then(() => overlay.remove());
    };
    overlay.addEventListener("click", close);
    return close;
}