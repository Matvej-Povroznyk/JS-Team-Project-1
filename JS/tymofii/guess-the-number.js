let secretNumber = Math.floor(Math.random() * 10) + 1;

const guessInput = document.getElementById("userGuess");
const messageDiv = document.getElementById("message");
const checkButton = document.querySelector(".guess-btn");

checkButton.addEventListener("click", function () {
  const userGuess = parseInt(guessInput.value);
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
    messageDiv.style.color = "var(--bad-color)";
    messageDiv.textContent = "Будь ласка, введи число від 1 до 10!";
    return;
  }
  if (userGuess < secretNumber) {
    messageDiv.style.color = "#e67e22";
    messageDiv.textContent = `Не правильно`;
  } else if (userGuess > secretNumber) {
    messageDiv.style.color = "#e67e22";
    messageDiv.textContent = "Не правильно";
  } else {
    messageDiv.style.color = "var(--good-color)";
    messageDiv.textContent = ` Правильно! Це було число ${secretNumber}`;

    secretNumber = Math.floor(Math.random() * 10) + 1;
  }

  guessInput.value = "";
});
