const boton = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");

function alternarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  boton.setAttribute("aria-expanded", String(abrir));
  boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

boton.addEventListener("click", function () {
  alternarMenu(!menu.classList.contains("abierto"));
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && menu.classList.contains("abierto")) {
    alternarMenu(false);
    boton.focus();
  }
});

menu.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    alternarMenu(false);
  }
});
