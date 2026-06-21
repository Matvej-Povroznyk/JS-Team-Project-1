const field = document.getElementById("field");
const ball = document.getElementById("ball");

const initialX = 100;
const initialY = 100;

field.addEventListener("click", (e) => {
  const rect = field.getBoundingClientRect();

  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  const targetX = Math.max(
    0,
    Math.min(
      mouseX - ball.offsetWidth / 2,
      field.clientWidth - ball.offsetWidth,
    ),
  );

  const targetY = Math.max(
    0,
    Math.min(
      mouseY - ball.offsetHeight / 2,
      field.clientHeight - ball.offsetHeight,
    ),
  );

  ball.style.left = `${targetX}px`;
  ball.style.top = `${targetY}px`;
});
