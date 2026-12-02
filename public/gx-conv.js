/* Condado Gadgets: medición y conversión (asesoría + descarga de la plantilla) */
(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  var gadget = document.body.getAttribute("data-gadget") || location.pathname.replace(/^\/|\.html$/g, "") || "calculadoras";
  var medir = function (evento, datos) { var o = { event: evento, gadget: gadget }; for (var k in datos || {}) o[k] = datos[k]; window.dataLayer.push(o); };
  window.cdGxMedir = medir;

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

})();
