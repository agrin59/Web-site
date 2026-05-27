const menuButton = document.querySelector("#menuButton");
const closeMenu = document.querySelector("#closeMenu");
const drawer = document.querySelector("#siteMenu");

function setMenu(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(true));
closeMenu.addEventListener("click", () => setMenu(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
