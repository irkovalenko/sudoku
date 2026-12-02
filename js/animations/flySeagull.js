export function flySeagull(fromEl, targetEl, onLand, duration = 650) {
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

    const from = fromEl.getBoundingClientRect();
    const to = targetEl.getBoundingClientRect();

    const startX = from.left + from.width / 2 - size / 2;
    const startY = from.top + from.height / 2 - size / 2;
    const endX = to.left + to.width / 2 - size / 2;
    const endY = to.top + to.height / 2 - size / 2;

    const flip = endX < startX ? 1 : -1;

    const anim = seagull.animate(
        [
            {
                transform: `translate(${startX}px, ${startY}px) scale(${flip * 0.8}, 0.8)`,
            },
            {
                transform: `translate(${startX + (endX - startX) * 0.4}px, ${startY + (endY - startY) * 0.4}px) scale(${flip * 1.4}, 1.4)`,
                offset: 0.4,
            },
            {
                transform: `translate(${endX}px, ${endY}px) scale(${flip}, 1)`,
            },
        ],
        {
            duration,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards",
        }
    );

    anim.onfinish = () => {
        seagull.remove();
        onLand?.();
    };
}