const menuBtn = document.getElementById("menu-btn");
const sideBar = document.getElementById("sidebar");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("overlay");
const learnBtn = document.getElementById("learn-btn");
const aboutUs = document.getElementById("about-us");
const book = document.getElementById("book-now");

menuBtn.addEventListener("click", (e) => {
  sideBar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  sideBar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});

learnBtn.addEventListener("click", () => {
  aboutUs.scrollIntoView({
    behavior: "smooth",
  });
});

book.addEventListener("click", () => {
  aboutUs.scrollIntoView({
    behavior: "smooth",
  });
});

const firstName = document.getElementById("first-name");
const firstnameError = document.getElementById("firstname-error");
const secondName = document.getElementById("second-name");
const secondnameError = document.getElementById("secondname-error");
const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const submitBtn = document.getElementById("submit-btn");

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (firstName.value === "") {
    firstnameError.innerHTML = `ⓘ Enter a first name`;
  } else firstnameError.innerHTML = "";

  if (secondName.value === "") {
    secondnameError.innerHTML = `ⓘ Enter a second name`;
  } else secondnameError.innerHTML = "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value === "") {
    emailError.innerHTML = `ⓘ Enter an email address`;
  } else if (!emailPattern.test(email.value)) {
    emailError.innerHTML = `ⓘ Enter a valid address`;
  } else {
    emailError.innerHTML = "";
  }
});
