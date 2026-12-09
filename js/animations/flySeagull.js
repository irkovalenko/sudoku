
export function flySeagull(fromEl, targetEl, onLand, duration = 1500) {
    const size = 56;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const mistakesBird =
        document.querySelector("#errors")?.parentElement?.querySelector("img");

    mistakesBird?.animate(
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

    const anim = seagull.animate(
        [
            {
                transform: `translate(${vw + size}px, ${y}px)`,
            },
            {
                transform: `translate(${-size}px, ${y}px)`,
            },
        ],
        {
            duration,
            easing: "linear",
            fill: "forwards",
        }
    );

    anim.onfinish = () => {
        seagull.remove();
        onLand?.();
    };
}
