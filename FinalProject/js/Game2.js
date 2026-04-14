const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let isGameOver = false;
let statusText = document.getElementById("status");

let running = false;
let score = 0;

let obstacles = [];
let hits = 0;
let maxHits = 3;

let player = {
    x: 50,
    y: 50,
    size: 20,
    speed: 4
};

let target = {
    x: 200,
    y: 150,
    size: 20,
    targetX: 200,
    targetY: 150,
    speed: 2
};

let keys = {};

document.addEventListener("keydown", (e) => {
    if (["Space", "ArrowUp", "ArrowDown"].includes(e.code)) {
        e.preventDefault();
    }

    keys[e.key.toLowerCase()] = true;

    if (e.code === "Space") {
        attemptGrab();
    }
});

document.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

function startGame() {
    score = 0;
    hits = 0;
    obstacles = [];
    running = true;
    statusText.innerText = "Chase the fairy!";

    moveTarget();
    spawnObstacle();
    gameLoop();
}

function gameLoop() {
    if (!running) return;

    update();
    draw();

    requestAnimationFrame(gameLoop);
}

function update() {
    if (keys["w"]) player.y -= player.speed;
    if (keys["s"]) player.y += player.speed;
    if (keys["a"]) player.x -= player.speed;
    if (keys["d"]) player.x += player.speed;

    player.x = Math.max(0, Math.min(player.x, canvas.width - player.size));
    player.y = Math.max(0, Math.min(player.y, canvas.height - player.size));

    let dx = target.targetX - target.x;
    let dy = target.targetY - target.y;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 1) {
        target.x += (dx / distance) * target.speed;
        target.y += (dy / distance) * target.speed;

    }
    obstacles.forEach(ob => {
        if (ob.alpha < 1) {
            ob.alpha += ob.fadeSpeed;

            if (ob.alpha >= 1) {
                ob.alpha = 1;
                ob.active = true;
            }
        }
    });
    for (let i = obstacles.length - 1; i >= 0; i--) {
        let ob = obstacles[i];
        if (!ob.active) continue;

        let dx = player.x - ob.x;
        let dy = player.y - ob.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < player.size + ob.size) {
            obstacles.splice(i, 1);
            hits++;

            if (hits >= maxHits) {
                gameOver();
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#3cff88";
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(80, 0, 140, 0.9)";
    ctx.beginPath();
    ctx.arc(target.x, target.y, target.size, 0, Math.PI * 2);
    ctx.fill();

    statusText.innerText = "Score: " + score;
    obstacles.forEach(ob => {
        ctx.globalAlpha = ob.alpha;

        ctx.fillStyle = "red";
        ctx.beginPath();
        ctx.arc(ob.x, ob.y, ob.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
    });
    ctx.fillStyle = "white";
    ctx.font = "18px MedievalSharp";
    ctx.fillText("Hits: " + hits + "/" + maxHits, 10, 50);

    if (isGameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "white";
        ctx.font = "40px MedievalSharp";
        ctx.textAlign = "center";
        ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 20);

        ctx.font = "20px MedievalSharp";
        ctx.fillText("Final Score: " + score, canvas.width / 2, canvas.height / 2 + 20);
    }
}

function moveTarget() {
    if (!running) return;

    target.targetX = Math.random() * (canvas.width - target.size);
    target.targetY = Math.random() * (canvas.height - target.size);

    setTimeout(moveTarget, 1200);
}

function attemptGrab() {
    if (!running) return;

    let dx = player.x - target.x;
    let dy = player.y - target.y;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < player.size + target.size + 5) {
        score++;
    }
}
function spawnObstacle() {
    if (!running) return;

    obstacles.push({
        x: Math.random() * (canvas.width - 40),
        y: Math.random() * (canvas.height - 40),
        size: 20,
        alpha: 0,
        fadeSpeed: 0.02,
        active: false
    });

    setTimeout(spawnObstacle, 3000);
}
function gameOver() {
    running = false;
    isGameOver = true;

    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "40px MedievalSharp";
    ctx.textAlign = "center";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 20);

    ctx.font = "20px MedievalSharp";
    ctx.fillText("Final Score: " + score, canvas.width / 2, canvas.height / 2 + 20);
}
document.getElementById("forfeitButton").addEventListener("click", () => {
    running = false;
    statusText.innerText = "You gave up! Final Score: " + score;
});
document.getElementById("resetButton").addEventListener("click", () => {
    running = false;
    isGameOver = false;
    obstacles = [];
    hits = 0;

    player.x = 50;
    player.y = 50;
    score = 0;

    statusText.innerText = "Game reset. Click Start!";
    draw();
});