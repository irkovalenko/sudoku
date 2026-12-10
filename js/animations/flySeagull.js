const SEAGULL_SVG = `
<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <!-- back wing (behind body) -->
  <g class="wing-back">
    <path d="M52,42 C54,24 68,10 92,6 C86,18 78,31 72,43 Z" fill="#b9c1c8"/>
    <path d="M80,11 L92,6 C89,12 86,16 83,20 Z" fill="#4f565d"/>
  </g>

  <!-- tail -->
  <path d="M90,40 L114,35 L110,47 L90,47 Z" fill="#d3d9de"/>
  <path d="M106,36 L114,35 L110,47 L104,47 Z" fill="#4f565d"/>

  <!-- tucked feet -->
  <path d="M74,52 L86,55" stroke="#f0a91c" stroke-width="3" stroke-linecap="round"/>

  <!-- body -->
  <path d="M30,42 C34,32 60,30 80,36 C92,39 100,42 104,44
           C96,50 80,54 60,54 C42,54 30,50 30,42 Z" fill="#eef1f4"/>
  <path d="M34,46 C46,53 74,54 98,47 C88,52 74,55 60,55 C46,55 38,51 34,46 Z"
        fill="#d9dee3"/>

  <!-- head -->
  <circle cx="28" cy="36" r="11" fill="#f4f6f8"/>
  <polygon points="19,33 5,37 19,40" fill="#f5b81f"/>
  <circle cx="24" cy="33" r="1.9" fill="#3b3f44"/>

  <!-- front wing -->
  <g class="wing-front">
    <path d="M48,42 C50,22 64,8 88,2 C82,15 74,29 68,43 Z" fill="#d3d9de"/>
    <path d="M76,7 L88,2 C85,9 82,13 79,17 Z" fill="#5b6168"/>
  </g>
</svg>`;

export function flySeagull(fromEl, targetEl, onLand, duration = 1500) {
    const size = 56;
    const width = size * 1.5;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const mistakesBird =
        document.querySelector("#errors")?.parentElement?.querySelector("img");

    const bounceMistakesBird = () => mistakesBird?.animate(
        [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-14px) scale(1.12)" },
            { transform: "translateY(0) scale(1)" },
        ],
        {
            duration: 420,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        }
    );

    const anchor = targetEl?.getBoundingClientRect()
        ?? mistakesBird?.getBoundingClientRect();

    const y = anchor
        ? anchor.top + anchor.height / 2 - size / 2 + 300
        : vh * 0.3 + 300;

    const seagull = document.createElement("div");
    seagull.setAttribute("aria-hidden", "true");
    seagull.innerHTML = SEAGULL_SVG;

    Object.assign(seagull.style, {
        position: "fixed",
        left: "0",
        top: "0",
        width: `${width}px`,
        height: `${size}px`,
        pointerEvents: "none",
        zIndex: "9999",
        willChange: "transform",
        filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45))",
    });

    document.body.appendChild(seagull);


    const flap = (el, amount, delay) => {
        if (!el) return null;
        Object.assign(el.style, {
            transformBox: "fill-box",
            transformOrigin: "50% 100%",
        });
        return el.animate(
            [
                { transform: "scaleY(1)" },
                { transform: `scaleY(${amount})` },
            ],
            {
                duration: 240,
                delay,
                direction: "alternate",
                iterations: Infinity,
                easing: "ease-in-out",
            }
        );
    };

    const reducedMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const wingAnims = reducedMotion ? [] : [
        flap(seagull.querySelector(".wing-front"), -0.75, 0),
        flap(seagull.querySelector(".wing-back"), -0.55, 30),
    ];


    const steps = 24;
    const startX = vw + width;
    const endX = -width;
    const bobs = 3;
    const bobHeight = reducedMotion ? 0 : 10;

    const frames = Array.from({ length: steps + 1 }, (_, i) => {
        const t = i / steps;
        const x = startX + (endX - startX) * t;
        const wave = Math.sin(t * Math.PI * 2 * bobs);
        const dy = wave * bobHeight;

        const tilt = Math.cos(t * Math.PI * 2 * bobs) * (reducedMotion ? 0 : -5);
        return {
            transform: `translate(${x}px, ${y + dy}px) rotate(${tilt}deg)`,
        };
    });

    const anim = seagull.animate(frames, {
        duration,
        easing: "linear",
        fill: "forwards",
    });


    const counterX = anchor ? anchor.left + anchor.width / 2 : vw / 2;
    const birdX = counterX - width / 2;
    const progress = Math.min(
        Math.max((startX - birdX) / (startX - endX), 0.1),
        0.9
    );

    let landed = false;
    const land = () => {
        if (landed) return;
        landed = true;
        bounceMistakesBird();
        onLand?.();
    };

    const impactTimer = setTimeout(land, duration * progress);

    anim.onfinish = () => {
        clearTimeout(impactTimer);
        land();
        wingAnims.forEach((a) => a?.cancel());
        seagull.remove();
    };
}