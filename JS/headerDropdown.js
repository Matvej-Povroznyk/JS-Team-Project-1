const dropdownMenu = document.querySelector(".game-types-menu");
const dropdownToggle = document.querySelector(".nav__item--dropdown");

dropdownToggle.addEventListener("click", () => {
    dropdownMenu.classList.toggle("active");
});
