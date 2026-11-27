const botones = document.querySelectorAll("[data-filtro]");
const fichas = document.querySelectorAll("#lista .ficha");

botones.forEach(function (b) {
  b.addEventListener("click", function () {
    const filtro = b.dataset.filtro;
    botones.forEach(function (o) {
      o.setAttribute("aria-pressed", String(o === b));
    });
    fichas.forEach(function (f) {
      f.hidden = filtro !== "todos" && f.dataset.tipo !== filtro;
    });
  });
});
