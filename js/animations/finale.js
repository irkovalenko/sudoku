// What happens after the rat parade: a sneaky seagull for "New round",
// and a full-screen confetti screen for "Nie, wystarczy".

const FONT = 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';

// ---------------------------------------------------------------- sneaky seagull

// Peeks in from the bottom-right corner, teases the player, and slips away again.
export function sneakySeagull(message = "Co, spodobało się?", { stay = 2600 } = {}) {
    const size = 96;

    const box = document.createElement("div");
    Object.assign(box.style, {
        position: "fixed",
        right: "0",
        bottom: "14%",
        display: "flex",
        alignItems: "flex-end",
        gap: "4px",
        pointerEvents: "none",
        zIndex: "10001",
        willChange: "transform",
        transform: `translateX(${size * 4}px)`, // hidden until the animation starts
    });

    const bubble = document.createElement("div");
    bubble.textContent = message;
    Object.assign(bubble.style, {
        marginBottom: `${size * 0.55}px`,
        padding: "10px 14px",
        font: `700 20px/1.15 ${FONT}`,
        letterSpacing: "0.03em",
        color: "#000",
        background: "#fff8e6",
        border: "3px solid #0b3d7a",
        borderRadius: "16px 16px 4px 16px",
        boxShadow: "0 4px 10px rgba(0, 40, 90, 0.35)",
        whiteSpace: "nowrap",
    });

    const bird = document.createElement("img");
    bird.src = "media/images/seagull.png"; // faces left
    bird.alt = "";
    Object.assign(bird.style, {
        width: `${size}px`,
        height: `${size}px`,
        filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45))",
    });

    box.append(bubble, bird);
    document.body.append(box);

    const hidden = size * 4;
    const peek = size * 0.45; // the seagull sticks out half-hidden behind the screen edge

    return (async () => {
        // creep in, slowly, as if it hopes nobody notices
        await box.animate(
            [
                { transform: `translateX(${hidden}px) rotate(8deg)` },
                { transform: `translateX(${peek}px) rotate(-6deg)` },
            ],
            { duration: 700, easing: "ease-out", fill: "forwards" }
        ).finished;

        // little head-bob while the message is showing
        const bob = bird.animate(
            [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }],
            { duration: 500, iterations: Infinity, easing: "ease-in-out" }
        );
        await new Promise((r) => setTimeout(r, stay));
        bob.cancel();

        // and gone
        await box.animate(
            [
                { transform: `translateX(${peek}px) rotate(-6deg)` },
                { transform: `translateX(${hidden}px) rotate(8deg)` },
            ],
            { duration: 450, easing: "ease-in", fill: "forwards" }
        ).finished;
        box.remove();
    })();
}

// ---------------------------------------------------------------- confetti screen

// Large, full-screen confetti with a big message. Tap anywhere to close it.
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
    // keep long messages on two lines so they can be big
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
    const unit = Math.max(W, 360) / 360; // confetti is big: scales with the screen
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
            p.vy += 500 * dt; // gravity
            p.vx *= 1 - 0.8 * dt; // air drag
            p.vy = Math.min(p.vy, 320 * unit); // terminal velocity: flutters down
            p.x += p.vx * dt + Math.sin(p.flip) * 30 * dt;
            p.y += p.vy * dt;
            p.rot += p.vr * dt;
            p.flip += 6 * dt;
            if (p.y > H + 30) pieces[i] = piece(false); // endless rain
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.scale(1, Math.cos(p.flip)); // tumbling in 3D
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        }
        // keep topping up the rain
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