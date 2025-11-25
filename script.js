// Just to confirm the JS file is loaded
console.log("JS file is connected!");

// 1) Game state: secret number + attempts
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

console.log("Secret number (for testing):", secretNumber);

// 2) Grab elements from the page (DOM)
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsSpan = document.getElementById("attempts");

console.log("DOM elements:", {
  guessInput,
  checkBtn,
  resetBtn,
  message,
  attemptsSpan
});

// 3) Main function: runs when user clicks "Check"
function checkGuess() {
  const userGuess = Number(guessInput.value);

  // --- validation ---
  if (!userGuess) {
    message.textContent = "Please enter a number!";
    return;
  }

  if (userGuess < 1 || userGuess > 100) {
    message.textContent = "Number must be between 1 and 100.";
    return;
  }

  // valid guess -> increase attempts
  attempts++;
  attemptsSpan.textContent = attempts;

  // --- compare with secret number ---
  if (userGuess === secretNumber) {
    message.textContent = `🎉 Correct! The number was ${secretNumber}.`;
    checkBtn.disabled = true; // stop game after correct guess
  } else if (userGuess < secretNumber) {
    message.textContent = "Too low! Try a higher number.";
  } else {
    message.textContent = "Too high! Try a lower number.";
  }

  // clear input for next guess
  guessInput.value = "";
  guessInput.focus();
}

// 4) Reset function: starts a new game
function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  console.log("New secret number:", secretNumber);

  attempts = 0;
  attemptsSpan.textContent = attempts;

  message.textContent = "";
  guessInput.value = "";
  checkBtn.disabled = false;
  guessInput.focus();
}

// 5) Event listeners
checkBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);

// Allow pressing Enter key to submit
guessInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    checkGuess();
  }
});
