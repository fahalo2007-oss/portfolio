// Snake game for the portfolio hero.
// The board is a 16 x 16 grid drawn on a canvas.

const canvas = document.getElementById("snake");
const ctx = canvas.getContext("2d");
const startButton = document.getElementById("game-start");
const scoreEl = document.getElementById("game-score");
const bestEl = document.getElementById("game-best");

const CELLS = 16;
const SIZE = canvas.width / CELLS;
const TICK_MS = 120;

const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const KEYS = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
};

let snake, dir, nextDir, food, score, timer;
let best = readBest();
bestEl.textContent = best;

// Read colors from CSS so the game matches light and dark mode
function color(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function readBest() {
  try {
    return Number(localStorage.getItem("snake-best")) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem("snake-best", String(value));
  } catch {
    // Storage can be blocked (private mode). The game still works.
  }
}

function reset() {
  snake = [{ x: 7, y: 8 }, { x: 6, y: 8 }, { x: 5, y: 8 }];
  dir = DIRECTIONS.right;
  nextDir = dir;
  score = 0;
  scoreEl.textContent = score;
  placeFood();
}

function placeFood() {
  // Pick a random empty cell
  do {
    food = {
      x: Math.floor(Math.random() * CELLS),
      y: Math.floor(Math.random() * CELLS),
    };
  } while (snake.some((part) => part.x === food.x && part.y === food.y));
}

function turn(name) {
  const wanted = DIRECTIONS[name];
  // The snake can't reverse straight into itself
  if (wanted.x === -dir.x && wanted.y === -dir.y) return;
  nextDir = wanted;
}

function step() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  const hitWall = head.x < 0 || head.y < 0 || head.x >= CELLS || head.y >= CELLS;
  const hitSelf = snake.some((part) => part.x === head.x && part.y === head.y);
  if (hitWall || hitSelf) {
    gameOver();
    return;
  }

  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreEl.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = color("--board");
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Faint checkerboard so the grid is visible
  ctx.fillStyle = color("--grid");
  for (let y = 0; y < CELLS; y++) {
    for (let x = (y % 2); x < CELLS; x += 2) {
      ctx.fillRect(x * SIZE, y * SIZE, SIZE, SIZE);
    }
  }

  ctx.fillStyle = color("--food");
  ctx.beginPath();
  ctx.arc(food.x * SIZE + SIZE / 2, food.y * SIZE + SIZE / 2, SIZE / 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color("--snake");
  snake.forEach((part, i) => {
    const pad = i === 0 ? 1 : 2;
    ctx.fillRect(part.x * SIZE + pad, part.y * SIZE + pad, SIZE - pad * 2, SIZE - pad * 2);
  });
}

function start() {
  reset();
  draw();
  startButton.hidden = true;
  clearInterval(timer);
  timer = setInterval(step, TICK_MS);
  canvas.focus();
}

function gameOver() {
  clearInterval(timer);
  timer = null;
  if (score > best) {
    best = score;
    bestEl.textContent = best;
    saveBest(best);
  }
  startButton.textContent = "Game over. Play again";
  startButton.hidden = false;
  startButton.focus();
}

startButton.addEventListener("click", start);

document.addEventListener("keydown", (event) => {
  const name = KEYS[event.key];
  if (!name || !timer) return;
  event.preventDefault(); // stop arrow keys from scrolling the page
  turn(name);
});

// On-screen buttons for phones
document.querySelectorAll(".pad button").forEach((button) => {
  button.addEventListener("click", () => {
    if (!timer) start();
    turn(button.dataset.dir);
  });
});

// Swipe on the board
let touchStart = null;
canvas.addEventListener("touchstart", (e) => {
  touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
canvas.addEventListener("touchend", (e) => {
  if (!touchStart || !timer) return;
  const dx = e.changedTouches[0].clientX - touchStart.x;
  const dy = e.changedTouches[0].clientY - touchStart.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
});

// Draw the first frame so the board isn't empty before play
reset();
draw();
