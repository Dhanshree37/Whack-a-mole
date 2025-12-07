const moles = document.querySelectorAll(".mole");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("time");

let score = 0;
let timeLeft = 30;
let gameInterval;
let moleInterval;

function randomMole() {
    moles.forEach(m => m.classList.remove("up"));

    const random = Math.floor(Math.random() * moles.length);
    moles[random].classList.add("up");

    setTimeout(() => {
        moles[random].classList.remove("up");
    }, 600); // mole stays up for 600ms
}

function startGame() {
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;

    // mole keeps popping every 800ms
    moleInterval = setInterval(randomMole, 800);

    // timer
    gameInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(moleInterval);
            clearInterval(gameInterval);
            alert("Game Over! Your score: " + score);
        }
    }, 1000);
}

moles.forEach(mole => {
    mole.addEventListener("click", () => {
        if (mole.classList.contains("up")) {
            score++;
            scoreDisplay.textContent = score;
            mole.classList.remove("up");
        }
    });
});

startGame();
