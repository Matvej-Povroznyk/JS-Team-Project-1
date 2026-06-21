const backdrop = document.querySelector(".backdrop");
const subscribeBackdrop = document.querySelector(".subscribe__backdrop");

const closeButton = document.querySelector(".modal__close");
const subscribeCloseButton = document.querySelector(".subscribe__modal-close");

const label = document.querySelector(".user__welcome-msg span");

closeButton.addEventListener("click", () => {
  backdrop.style.visibility = "hidden";
  backdrop.style.opacity = "0";
});

subscribeCloseButton.addEventListener("click", () => {
  subscribeBackdrop.style.visibility = "hidden";
  subscribeBackdrop.style.opacity = "0";
});

let userName = "User";
const modalButton = document.querySelector(".modal__button");
const modalInput = document.querySelector(".modal__input");

modalButton.addEventListener("click", (e) => {
  e.preventDefault();
  const inputValue = modalInput.value;
  if (inputValue || inputValue !== "") {
    userName = inputValue;
  }

  label.textContent = userName;
  backdrop.style.visibility = "hidden";
  backdrop.style.opacity = "0";
});

const subscribeButton = document.querySelector("#subscribe");
subscribeButton.addEventListener("click", (e) => {
  e.preventDefault()
  subscribeBackdrop.style.visibility = "visible";
  subscribeBackdrop.style.opacity = "1";
});
