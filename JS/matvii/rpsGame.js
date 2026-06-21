/* ========== rpsGame.js =============== */

rpsGameButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const userChoice = e.target.closest("[data-choice]").dataset.choice;
    const computerChoice = getComputerChoice();

    const result = getRPSResult(userChoice, computerChoice);
    if (result === "draw") {
      rpsGameResult.textContent = "Нічия!";
      rpsGameResult.classList.remove(
        "rps-game__result--win",
        "rps-game__result--lose",
      );
      rpsGameResult.classList.add("rps-game__result--draw");
      rpsGameComputerChoice.textContent = computerChoice;
    } else if (result === "win") {
      rpsGameResult.textContent = "Ви виграли!";
      rpsGameResult.classList.remove(
        "rps-game__result--draw",
        "rps-game__result--lose",
      );
      rpsGameResult.classList.add("rps-game__result--win");
      rpsScoreYou.textContent = parseInt(rpsScoreYou.textContent) + 1;
      rpsGameComputerChoice.textContent = computerChoice;
    } else {
      rpsGameResult.textContent = "Ви програли!";
      rpsGameResult.classList.remove(
        "rps-game__result--draw",
        "rps-game__result--win",
      );
      rpsGameResult.classList.add("rps-game__result--lose");
      rpsScoreComputer.textContent = parseInt(rpsScoreComputer.textContent) + 1;
      rpsGameComputerChoice.textContent = computerChoice;
    }
  });
});