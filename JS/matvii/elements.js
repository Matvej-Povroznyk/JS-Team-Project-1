/* ========== elements.js ========== */

const leapYearSection = document.querySelector(".leap-year-game");
const leapYearInput = leapYearSection.querySelector("input");
const leapYearButton = leapYearSection.querySelector(".leap-year-game__content #searchBtn");
const leapYearResult = leapYearSection.querySelector(
  "p.leap-year-game__result",
);

const rpsGameButtons = document.querySelectorAll("button.rps-game__button");
const rpsGameResult = document.querySelector("p.rps-game__result");
const rpsGameScore = document.querySelector("div.rps-game__score");
const rpsScoreYou = document.querySelector("span.rps-game__score--you span");
const rpsScoreComputer = document.querySelector(
  "span.rps-game__score--computer span",
);
const rpsGameComputerChoice = document.querySelector(
  "div.rps-game__computer-choice",
);

const calculatorSection = document.querySelector(".calculator");
const calculatorNumbers = calculatorSection.querySelectorAll(
  ".calculator__number",
);
const calculatorOperators = document.querySelectorAll(
  ".calculator__operator-button",
);
const calculateButton = calculatorSection.querySelector(
  "button.calculator__calculate-button",
);
const calculatorResult = calculatorSection.querySelector(
  "input.calculator__result",
);

const slides = document.querySelectorAll(".student__card");
const prevBtn = document.querySelector(".team-slider__btn--prev");
const nextBtn = document.querySelector(".team-slider__btn--next");
const barsContainer = document.querySelector(".team-slider__bars");

