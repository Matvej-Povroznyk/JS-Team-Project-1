/* ========== calculator.js =============== */

let currentOP = "";

calculatorOperators.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentOP = btn.dataset.op;
  });
});

calculateButton.addEventListener("click", () => {
  if (!currentOP) {
    calculatorResult.value = "Оператор не вибрано.";
    return;
  }
  const firstNum = Number(calculatorNumbers[0].value);
  const secondNum = Number(calculatorNumbers[1].value);
  const result = calculate(firstNum, secondNum, currentOP);
  calculatorResult.value = result;
});