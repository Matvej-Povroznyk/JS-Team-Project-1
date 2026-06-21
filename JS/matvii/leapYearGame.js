/* ========== leapYearGame.js =============== */

leapYearButton.addEventListener("click", () => {
  const year = Number(leapYearInput.value);
  leapYearResult.textContent = isLeapYear(year)
    ? "Ви народилися у високосний рік!"
    : "Ви народилися не у високосний рік!";

  leapYearResult.classList.remove("is-leap-year", "is-not-leap-year");
  leapYearResult.classList.add(
    isLeapYear(year) ? "is-leap-year" : "is-not-leap-year",
  );

  leapYearInput.value = "";
});

leapYearInput.addEventListener("keydown", (e) => {  
  if (e.key === "Enter") {
    leapYearButton.click();
  }
})