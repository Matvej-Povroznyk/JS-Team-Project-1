/* ========== ourTeam.js =============== */

slides.forEach((slide, i) => {
  slide.classList.remove("student__card--active");

  if (i === 0) {
    slide.classList.add("student__card--active");
  }
});

let currentIndex = 0;

const bars = [];

slides.forEach((_, i) => {
  const bar = document.createElement("div");
  bar.classList.add("team-slider__bar");

  if (i === 0) {
    bar.classList.add("team-slider__bar--active");
  }

  barsContainer.appendChild(bar);
  bars.push(bar);

  bar.addEventListener("click", () => {
    currentIndex = i;
    updateSlider();
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }

  updateSlider();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }

  updateSlider();
});
