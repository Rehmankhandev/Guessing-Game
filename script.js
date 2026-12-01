
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 3;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");

guessBtn.addEventListener("click", function () {

  let guess = Number(guessInput.value);

  if (guessInput.value === "") {
    message.textContent = "Please enter a number!";
    return;
  }

  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    message.textContent = "Enter a number between 1 and 100!";
    return;
  }

  attempts--;

  if (guess === secretNumber) {
    message.textContent = "Congratulations! You won 🎉";
    endGame();
  }
  else if (attempts === 0) {
    message.textContent = "Game Over! Number was " + secretNumber;
    endGame();
  }
  else if (Math.abs(guess - secretNumber) === 1) {
    message.textContent = "You are very close!";
  }
  else if (guess < secretNumber) {
    message.textContent = "Wrong guess! Try a higher number.";
  }
  else {
    message.textContent = "Wrong guess! Try a lower number.";
  }

  attemptsText.textContent = "Attempts Left: " + attempts;

  guessInput.value = "";
});

function endGame() {
  guessInput.disabled = true;
  guessBtn.disabled = true;
}

restartBtn.addEventListener("click", function () {

  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 3;

  guessInput.value = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;

  message.textContent = "Good Luck!";
  attemptsText.textContent = "Attempts Left: 3";
});
