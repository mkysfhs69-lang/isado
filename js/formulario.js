const form = document.getElementById("consulta");
const ok = document.getElementById("ok");

function marcar(campo, mensaje) {
  document.getElementById("e-" + campo.id).textContent = mensaje;
  campo.classList.toggle("invalido", mensaje !== "");
  campo.setAttribute("aria-invalid", mensaje !== "" ? "true" : "false");
  return mensaje === "";
}

function validarNombre() {
  const c = form.nombre;
  const v = c.value.trim();
  if (v === "") return marcar(c, "Escriba su nombre.");
  if (v.length < 3) return marcar(c, "El nombre debe tener al menos 3 letras.");
  return marcar(c, "");
}

function validarCorreo() {
  const c = form.correo;
  const v = c.value.trim();
  if (v === "") return marcar(c, "Escriba su correo electrónico.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return marcar(c, "Escriba un correo válido, por ejemplo nombre@dominio.com.");
  return marcar(c, "");
}

function validarMensaje() {
  const c = form.mensaje;
  const v = c.value.trim();
  if (v === "") return marcar(c, "Escriba su consulta.");
  if (v.length < 10) return marcar(c, "La consulta debe tener al menos 10 caracteres.");
  return marcar(c, "");
}

form.nombre.addEventListener("blur", validarNombre);
form.correo.addEventListener("blur", validarCorreo);
form.mensaje.addEventListener("blur", validarMensaje);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  ok.textContent = "";
  const resultados = [validarNombre(), validarCorreo(), validarMensaje()];
  const primero = resultados.indexOf(false);
  if (primero !== -1) {
    [form.nombre, form.correo, form.mensaje][primero].focus();
    return;
  }
  ok.textContent = "Consulta registrada. Este formulario es de demostración y no envía datos.";
  form.reset();
});
