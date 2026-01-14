const menuBtn = document.getElementById("menu-btn");
const sideBar = document.getElementById("sidebar");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", (e) => {
  sideBar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  sideBar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});
