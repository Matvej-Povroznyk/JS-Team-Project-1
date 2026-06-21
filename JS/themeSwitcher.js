const headerThemeSwitch = document.querySelector(".header__theme-switch");
headerThemeSwitch.addEventListener("click", () => {
  headerThemeSwitch.classList.toggle("header__theme-switch--dark");
  document.body.classList.toggle("dark-theme");
});
