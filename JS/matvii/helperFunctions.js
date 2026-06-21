/* ========== helperFunctions.js =============== */

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * choices.length)];
}

function getRPSResult(userChoice, computerChoice) {
  if (userChoice === computerChoice) {
    return "draw";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    return "win";
  } else {
    return "lose";
  }
}

function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        return "На нуль ділити не можна!";
      }
      return a / b;
  }
}


function updateSlider() {
  slides.forEach((slide) => {
    slide.classList.remove("student__card--active")
  });
  slides[currentIndex].classList.add("student__card--active");

  updateBars();
}

function updateBars() {
  bars.forEach(bar => bar.classList.remove("team-slider__bar--active"))
  bars[currentIndex].classList.add("team-slider__bar--active");
}