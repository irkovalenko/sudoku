import { board, loadPuzzle } from "./puzzle.js";
import { state, MAX_ERRORS } from "./state.js";
import { createTile } from "./tile.js";
import {
    renderErrors,
    selectNumber,
    selectTile,
    clearTile,
    clearAll,
    moveSelection,
    toggleNotesMode,
    giveHint,
    giveUp,
} from "./actions.js";
import { undo } from "./history.js";
import { openModal, isModalOpen } from "./modal.js";
import { helpTeasingMessages, retryMessage } from "./messages.js";
import { initIdleTurtle } from "./animations/idleTurtle.js";
import { washAway } from "./animations/washAway.js";
import { sneakySeagull, partyScreen } from "./animations/finale.js";
import { updateNumberPad } from "./numberpad.js";
import { resetProgress } from "./progress.js";
import { isSilent, toggleSilent, startMusic } from "./audio.js";

initIdleTurtle({
    canRun: () => !isModalOpen() && state.errors < MAX_ERRORS,
});

const arrows = {
    arrowup: [-1, 0],
    arrowdown: [1, 0],
    arrowleft: [0, -1],
    arrowright: [0, 1],
};

export function buildNumberPad() {
    const container = document.getElementById("numbers");
    for (let i = 1; i <= 9; i++) {
        const number = document.createElement("div");
        number.id = i;
        number.innerText = i;
        number.classList.add("number");
        number.addEventListener("click", () => selectNumber(number));
        container.appendChild(number);
    }
    updateNumberPad();
}

export function buildBoard() {
    const container = document.getElementById("board");
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const tile = createTile(r, c, board[r][c]);
            tile.addEventListener("click", () => selectTile(tile));
            container.append(tile);
        }
    }
    updateNumberPad({ celebrate: false });
}

function endGame() {
    washAway(() => {
        clearAll();
        restartGame();
    }).then(() => {
        openModal("Chlebek przegrał, ale kokosy były pyszne 🥥", [
            { label: "Jeszcze raz", onClick: () => { } },
            { label: "Wystarczy, Rysiu", onClick: () => { } },
        ]);
    });
}

document.addEventListener("game-over", endGame);

function winGame() {
    openModal("Chlebek wygrał! 🍞", [
        {
            label: "New round",
            onClick: () =>
                washAway(() => {
                    loadPuzzle(state.difficulty); // new puzzle, same difficulty
                    restartGame(); // rebuilds the board, resets score/errors/progress
                }).then(() => sneakySeagull("Co, spodobało się?")),
        },
        {
            label: "Nie, wystarczy",
            onClick: () => partyScreen("Idź świętować"),
        },
    ]);
}

document.addEventListener("game-won", winGame);

export function restartGame() {
    document.getElementById("board").replaceChildren();

    state.scores = 0;
    state.errors = 0;
    state.history = [];
    state.tileSelected = null;
    state.numSelected = null;
    document.getElementById("score").innerText = 0;
    renderErrors();
    document
        .querySelectorAll(".number-selected")
        .forEach((el) => el.classList.remove("number-selected"));

    resetProgress();
    buildBoard();
}

export function bindControls() {
    document.getElementById("undo").addEventListener("click", undo);
    document.getElementById("erase").addEventListener("click", () => {
        openModal(retryMessage[0], [
            {
                label: "Tak",
                onClick: () =>
                    washAway(() => {
                        clearAll();
                        restartGame();
                    }),
            },
            {
                label: "Nie, walczę dalej",
                onClick: () => { },
            },
        ]);
    });

    document.getElementById("notes").addEventListener("click", toggleNotesMode);
    document.getElementById("help").addEventListener("click", () => {
        openModal(helpTeasingMessages[0], [
            {
                label: "Tak, chlebek nie da rady",
                onClick: giveUp,
            },
            {
                label: "Nie, walczę dalej i chcę wskazówkę",
                onClick: giveHint,
            },
        ]);
    });

    document.addEventListener("keydown", (e) => {
        if (isModalOpen()) return;

        const key = e.key.toLowerCase();

        if ((e.ctrlKey || e.metaKey) && key === "z") {
            e.preventDefault();
            undo();
            return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        if (/^[1-9]$/.test(key)) {
            const btn = document.getElementById(key);
            if (btn.style.visibility !== "hidden") selectNumber(btn);
        } else if (key === "backspace" || key === "delete") {
            clearTile();
        } else if (arrows[key]) {
            e.preventDefault();
            moveSelection(...arrows[key]);
        }
    });

    const musicBtn = document.getElementById("music");
    const musicIcon = musicBtn.querySelector("img");

    const renderSilent = () => {
        const muted = isSilent();

        musicBtn.classList.toggle("tool-active", !muted);

        musicIcon.src = muted
            ? "media/images/newTools/silent-mode.png"
            : "media/images/newTools/music.svg";

        musicBtn.dataset.tooltip = muted ? "music off" : "music on";
        musicBtn.setAttribute(
            "aria-label",
            muted ? "Turn music on" : "Turn music off"
        );
    };

    renderSilent();

    musicBtn.addEventListener("click", () => {
        const muted = toggleSilent();

        renderSilent();

        if (!muted) {
            startMusic();
        }
    });
}