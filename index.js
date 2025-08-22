const gameContainer = document.querySelector(".main-container");
const startButton = document.querySelector(".start-button");
const restartButton = document.querySelector(".Restart-button");
let currentIndex = null;
let playerScoreEl = document.querySelector(".playerscore");
let playerTimerEl = document.querySelector(".playerTimer");

let score = 0;
let timeLeft = 30;
let moleInterval = null;
let timerInterval = null;
let gameRunning = false;

function createBoard() {
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");
    hole.id = i.toString();

    const mole = document.createElement("div");
    mole.classList.add("mole");
    mole.style.display = "none";
    mole.addEventListener("click", hitMole);

    hole.appendChild(mole);
    gameContainer.appendChild(hole);
  }
}

function hitMole() {
  score++;
  playerScoreEl.textContent = score;
  randomMole();
}

function randomMole() {
  if (currentIndex !== null) {
    document.getElementById(currentIndex).querySelector(".mole").style.display =
      "none";
  }

  const randomNumber = Math.floor(Math.random() * 9);
  const mole = document.getElementById(randomNumber).querySelector(".mole");
  mole.style.display = "block";
  currentIndex = randomNumber;
}

function startGame() {
  if (gameRunning) return;
  gameRunning = true;

  score = 0;
  timeLeft = 30;
  playerScoreEl.textContent = score;
  playerTimerEl.textContent = timeLeft;

  randomMole();
  moleInterval = setInterval(randomMole, 800);
  timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  playerTimerEl.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame();
  }
}

function endGame() {
  clearInterval(moleInterval);
  clearInterval(timerInterval);

  if (currentIndex !== null) {
    document.getElementById(currentIndex).querySelector(".mole").style.display =
      "none";
  }

  gameRunning = false;
  alert(`Game over! Your score: ${score}`);
}

function restartGame() {
  endGame();
  score = 0;
  timeLeft = 30;
  playerScoreEl.textContent = score;
  playerTimerEl.textContent = timeLeft;
  gameRunning = false;
}

restartButton.addEventListener("click", restartGame);
startButton.addEventListener("click", startGame);
window.onload = createBoard;
