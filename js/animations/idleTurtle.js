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

    if (!lane) {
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
            arm(retryMs);
            return;
        }

        const numbers = document.getElementById("numbers");

        if (!numbers) {
            arm(retryMs);
            return;
        }

        const rect = numbers.getBoundingClientRect();

        turtle = document.createElement("div");
        turtle.className = "turtle";

        turtle.innerHTML = `
    <div class="message-box">
        Coś wolno Ci idzie ...
    </div>
    <span class="turtle-emoji">🐢</span>
`;

        Object.assign(turtle.style, {
            position: "fixed",
            left: "0",
            top: `${rect.top - 90}px`,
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
}