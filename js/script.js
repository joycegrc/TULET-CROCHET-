/* TULET - comportamiento de la web: formularios de citas/contacto y fecha minima. */

document.addEventListener("DOMContentLoaded", function () {

  /* ---- Fecha minima: hoy ---- */
  var hoy = new Date();
  var yyyy = hoy.getFullYear();
  var mm = String(hoy.getMonth() + 1).padStart(2, "0");
  var dd = String(hoy.getDate()).padStart(2, "0");
  document.querySelectorAll('input[type="date"]').forEach(function (campo) {
    campo.min = yyyy + "-" + mm + "-" + dd;
  });

  /* ---- Formularios (cita y contacto) ---- */
  document.querySelectorAll("form[data-local-form]").forEach(function (formulario) {

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      var aviso = formulario.querySelector(".aviso-envio");
      if (!aviso) {
        aviso = document.createElement("p");
        aviso.className = "aviso-envio";
        aviso.setAttribute("role", "status");
        aviso.style.cssText = "margin-top:16px;padding:12px 16px;border-radius:8px;" +
          "background:#fdf1f7;color:#3b2a35;font-weight:600;border-left:4px solid #eb60a1;";
        formulario.appendChild(aviso);
      }

      aviso.textContent = "¡Gracias! Recibimos tu solicitud. Te contactaremos por WhatsApp para confirmar los detalles.";
      formulario.reset();
    });

  });

});
