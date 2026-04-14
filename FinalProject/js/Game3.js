document.addEventListener("DOMContentLoaded", () => {
const shapes = ["circle", "triangle", "square", "star", "hex", "diamond"];

let sequence = [];
let playerSequence = [];
let round = 1;
let mistakes = 0;
let acceptingInput = false;

const roundDisplay = document.getElementById("round");
const mistakesDisplay = document.getElementById("mistakes");
const progressBar = document.getElementById("progress");
const sequenceDisplay = document.getElementById("sequenceDisplay");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetButton");

if (resetBtn) {
    resetBtn.addEventListener("click", resetGame);
}

startBtn.addEventListener("click", startGame);

function startGame() {
    resetGame();
    nextRound();
}

function nextRound() {
    acceptingInput = false;
    playerSequence = [];

    roundDisplay.textContent = round;

    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    sequence.push(randomShape);

    showSequence();
}

function showSequence() {
    sequenceDisplay.innerHTML = "<p>Watch carefully...</p>";

    let i = 0;

    const interval = setInterval(() => {
        if (i >= sequence.length) {
            clearInterval(interval);
            sequenceDisplay.innerHTML = "<p>Your turn!</p>";
            acceptingInput = true;
            return;
        }

        displayShape(sequence[i]);
        i++;

    }, 800);
}

function displayShape(shape) {
    sequenceDisplay.innerHTML = "";

    const div = document.createElement("div");
    div.classList.add("shape", shape);

    sequenceDisplay.appendChild(div);
}


document.querySelectorAll(".shape-grid .shape").forEach(shape => {
    shape.addEventListener("click", () => {
        if (!acceptingInput) return;

        const selectedShape = [...shape.classList].find(c =>
            shapes.includes(c)
        ); 
        handlePlayerInput(selectedShape);
    });
});

    function handlePlayerInput(shape) {
        const clickedElement = document.querySelector(
            `.shape-grid .${shape}`
        );

        if (clickedElement) {
            clickedElement.classList.add("clicked");

            setTimeout(() => {
                clickedElement.classList.remove("clicked");
            }, 300);
        }
    playerSequence.push(shape);

    const currentIndex = playerSequence.length - 1;

    if (playerSequence[currentIndex] !== sequence[currentIndex]) {
        mistakes++;
        mistakesDisplay.textContent = mistakes;

        sequenceDisplay.innerHTML = "<p>Wrong! Try again.</p>";

        setTimeout(() => {
            showSequence();
            playerSequence = [];
        }, 1000);

        return;
    }

    if (playerSequence.length === sequence.length) {
        acceptingInput = false;

        updateProgress();

        setTimeout(() => {
            round++;
            nextRound();
        }, 1000);
    }
}

function updateProgress() {
    const progress = (round / 5) * 100;
    progressBar.style.width = progress + "%";
}

function resetGame() {
    sequence = [];
    playerSequence = [];
    round = 1;
    mistakes = 0;
    acceptingInput = false;

    roundDisplay.textContent = round;
    mistakesDisplay.textContent = mistakes;
    progressBar.style.width = "0%";
    sequenceDisplay.innerHTML = "<p>Press Start to play</p>";
}
});