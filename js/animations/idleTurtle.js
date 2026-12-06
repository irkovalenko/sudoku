const EVENTS = ["pointerdown", "keydown"];

export function initIdleTurtle({
    idleMs = 30000,
    walkMs = 45000,
    retryMs = 5000,
    canRun = () => true,
    onArrive,
    debug = true,
} = {}) {
    const lane = document.getElementById("turtle-lane");
    const log = (...a) => debug && console.log("[idleTurtle]", ...a);

    if (!lane) {
        console.warn("[idleTurtle] #turtle-lane not found");
        return;
    }

    let timer = null;
    let walk = null;
    let turtle = null;

    function stopWalk() {
        walk?.cancel();
        walk = null;
        turtle?.remove();
        turtle = null;
    }

    function arm(delay = idleMs) {
        clearTimeout(timer);
        timer = setTimeout(startWalk, delay);
    }

    function startWalk() {
        if (!canRun()) {
            log("blocked by canRun, retrying");
            arm(retryMs);
            return;
        }

        const rect = lane.getBoundingClientRect();
        log("walking, lane rect:", rect);

        turtle = document.createElement("div");
        turtle.className = "turtle";
        turtle.innerHTML = `
  <div class="turtle-message">
    Coś wolno Ci idzie ...
  </div>
  <span class="turtle-emoji">🐢</span>
`;
        Object.assign(turtle.style, {
            position: "fixed",
            left: "0",
            top: `${rect.top + rect.height / 2 - 24}px`,
        });
        document.body.append(turtle);

        walk = turtle.animate(
            [
                { transform: `translateX(${window.innerWidth}px)` },
                { transform: "translateX(-60px)" },
            ],
            { duration: walkMs, easing: "linear", fill: "forwards" }
        );

        walk.onfinish = () => {
            stopWalk();
            onArrive?.();
            arm();
        };
    }

    function onActivity() {
        stopWalk();
        arm();
    }

    EVENTS.forEach((e) => document.addEventListener(e, onActivity));
    arm();
    log("armed, first walk in", idleMs, "ms");
}