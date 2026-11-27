const visor = document.getElementById("visor");
const imagen = document.getElementById("visor-img");
const descripcion = document.getElementById("visor-desc");
const cerrar = document.getElementById("visor-cerrar");
let ultimo = null;

function abrir(boton) {
  ultimo = boton;
  imagen.src = boton.dataset.src;
  imagen.alt = boton.querySelector("img").alt;
  descripcion.textContent = boton.dataset.desc;
  visor.hidden = false;
  document.body.style.overflow = "hidden";
  cerrar.focus();
}

function cerrarVisor() {
  visor.hidden = true;
  document.body.style.overflow = "";
  if (ultimo) {
    ultimo.focus();
  }
}

document.querySelectorAll(".marco").forEach(function (b) {
  b.addEventListener("click", function () {
    abrir(b);
  });
});

cerrar.addEventListener("click", cerrarVisor);

visor.addEventListener("click", function (e) {
  if (e.target === visor) {
    cerrarVisor();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !visor.hidden) {
    cerrarVisor();
  }
});
