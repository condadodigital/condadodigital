/* Condado Gadgets: medición y conversión (asesoría + plantilla a cambio del correo) */
(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  var gadget = document.body.getAttribute("data-gadget") || location.pathname.replace(/^\/|\.html$/g, "") || "calculadoras";
  var medir = function (evento, datos) { var o = { event: evento, gadget: gadget }; for (var k in datos || {}) o[k] = datos[k]; window.dataLayer.push(o); };
  window.cdGxMedir = medir;
  var ENDPOINT = "https://formspree.io/f/mvkkjakn";

  /* 1. Primer uso real de la herramienta (una vez por página) */
  var usado = false;
  var zonaCv = function (el) { return el.closest(".gx-cv, header, footer, nav, .k-head, .gx-hub"); };
  var marcarUso = function (e) {
    if (usado || !e.target.closest("#contenido") || zonaCv(e.target)) return;
    if (!e.target.closest("input, select, textarea, button, [role=tab], [role=button]")) return;
    usado = true;
    medir("gadget_usado", { accion: e.type });
  };
  document.addEventListener("input", marcarUso, true);
  document.addEventListener("change", marcarUso, true);
  document.addEventListener("click", marcarUso, true);

  /* 2. Clics en llamados a la acción y descargas */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-gx-cta]");
    if (c) medir("gadget_cta_click", { cta: c.getAttribute("data-gx-cta"), destino: c.getAttribute("href") || "" });
    var d = e.target.closest("[data-gx-dl]");
    if (d) medir("plantilla_descarga", { archivo: d.getAttribute("data-gx-dl") });
  });
  window.addEventListener("cd:gx-descarga", function (e) { medir("gadget_descarga", { archivo: (e.detail && e.detail.archivo) || "" }); });

  /* 3. Plantilla a cambio del correo */
  Array.prototype.forEach.call(document.querySelectorAll("form.gx-lm"), function (form) {
    var caja = form.parentNode, ok = caja.querySelector(".cv-ok"), err = form.querySelector(".cv-err"), btn = form.querySelector('[type="submit"]');
    var iniciado = false;
    form.addEventListener("focusin", function () { if (!iniciado) { iniciado = true; medir("formulario_iniciado", { formulario: "plantilla_nomenclatura" }); } });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); err.hidden = true;
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Revisa tu correo: parece que falta algo."; err.hidden = false; form.email.focus(); return; }
      if (!form.acepta.checked) { err.textContent = "Marca la casilla para poder enviarte la plantilla."; err.hidden = false; return; }
      form.origen.value = location.pathname;
      var txt = btn.textContent; btn.disabled = true; btn.textContent = "Enviando…";
      fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error(); })
        .then(function () {
          window.dataLayer.push({ event: "generate_lead", formulario: "plantilla_nomenclatura", gadget: gadget });
          form.hidden = true; ok.hidden = false;
        })
        .catch(function () {
          err.textContent = "No se pudo enviar. Inténtalo de nuevo o escríbenos a hola@condadodigital.cl.";
          err.hidden = false; btn.disabled = false; btn.textContent = txt;
        });
    });
  });
})();
