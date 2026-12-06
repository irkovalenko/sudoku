
export function flySeagull(fromEl, targetEl, onLand, duration = 1500) {
    const size = 56;
    const seagull = document.createElement("img");
    seagull.src = "media/images/seagull.png";
    seagull.alt = "";

    Object.assign(seagull.style, {
        position: "fixed",
        left: "0",
        top: "0",
        width: `${size}px`,
        height: `${size}px`,
        pointerEvents: "none",
        zIndex: "9999",
        willChange: "transform",
        filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45))",
    });

    document.body.appendChild(seagull);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const to = targetEl.getBoundingClientRect();
    const from = fromEl?.getBoundingClientRect();


    const startX = vw + size;
    const startY = from ? from.top + from.height / 2 - size / 2 : vh * 0.3;
    const endX = to.left + to.width / 2 - size / 2;
    const endY = to.top + to.height / 2 - size / 2;


    const cX = (startX + endX) / 2;
    const cY = Math.max(-size, Math.min(startY, endY) - vh * 0.22);
    const bez = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    const dBez = (a, b, c, t) => 2 * (1 - t) * (b - a) + 2 * t * (c - b);

    const lerp = (a, b, t) => a + (b - a) * t;
    const smooth = (t) => t * t * (3 - 2 * t);
    const clampAngle = (a, m) => Math.max(-m, Math.min(m, a));


    const pace = (t) => 1 - Math.pow(1 - t, 2.2);

    const FLAPS = 5;
    const frames = [];
    const N = 48;
    for (let i = 0; i <= N; i++) {
        const t = i / N;
        const p = pace(t);

        const bob = Math.sin(t * Math.PI * 2 * FLAPS) * 9 * (1 - t) * Math.sin(Math.PI * Math.min(1, t * 1.5));
        const x = bez(startX, cX, endX, p);
        const y = bez(startY, cY, endY, p) + bob;


        const dx = dBez(startX, cX, endX, p);
        const dy = dBez(startY, cY, endY, p);
        const tilt = clampAngle((-Math.atan2(dy, -dx) * 180) / Math.PI, 22) * (1 - smooth((t - 0.75) / 0.25));

        const scale = t < 0.4 ? lerp(0.8, 1.4, smooth(t / 0.4)) : lerp(1.4, 1, smooth((t - 0.4) / 0.6));

        frames.push({
            transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${scale})`,
            offset: t,
        });
    }

    const anim = seagull.animate(frames, { duration, easing: "linear", fill: "forwards" });

    anim.onfinish = () => {
        seagull.remove();
        onLand?.();
    };
}