const secondsInput = document.getElementById("secondsInput");
const timeBtn = document.querySelector(".time-btn");
const timeResult = document.getElementById("timeResult");

timeBtn.addEventListener("click", function () {
  const totalSeconds = parseInt(secondsInput.value);

  if (isNaN(totalSeconds) || totalSeconds < 0) {
    timeResult.textContent = "0 дн. 00:00:00";
    return;
  }

  const days = Math.floor(totalSeconds / (24 * 3600));

  let remainder = totalSeconds % (24 * 3600);

  const hours = Math.floor(remainder / 3600);
  remainder %= 3600;

  const minutes = Math.floor(remainder / 60);
  const seconds = remainder % 60;

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  timeResult.textContent = `${days} дн. ${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
});

// Бонус: можливість натиснути Enter у полі введення замість кліку на лупу
secondsInput.addEventListener("keydown", function (e) {
  if (e.code === "Enter") {
    timeBtn.click();
  }
});
