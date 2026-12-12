(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = window.cdEsc;
  var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
  var DQ=[["¿En qué etapa está tu negocio?", [["Recién partiendo, todavía sin web", [["que-es-el-marketing-digital", "Para entender el mapa completo antes de gastar un peso."], ["sitio-web", "Porque vas a necesitar una base propia donde llegue la gente."], ["perfil-de-empresa-google", "Es lo más rápido para aparecer en Google sin web."]]], ["Ya vendo, pero sin marketing ordenado", [["plan-de-marketing-2027", "Para decidir en una página qué hacer primero el próximo año."], ["que-es-el-marketing-digital", "Para ordenar qué canales usar y en qué orden."], ["embudo-de-marketing", "Para ver en qué etapa se te están perdiendo clientes."]]], ["Ya invierto en publicidad", [["analitica-digital", "Para saber si lo que pagas realmente vende."], ["meta-ads-vs-google-ads", "Para decidir dónde rinde más cada peso que inviertes."]]]]], ["¿Dónde vendes principalmente?", [["Tienda online", [["tienda-online", "Plataformas, costos reales y cómo medir tu tienda."], ["fechas-comerciales-chile", "Para preparar CyberDay y Black Friday a tiempo."], ["marketing-de-navidad", "Diciembre es la temporada que más vende online."], ["retail-media-chile", "Si también vendes en marketplaces, ahí se paga por aparecer."], ["google-shopping-merchant-center", "Para mostrar tus productos gratis en Google antes de pagar por Shopping."]]], ["Local físico o servicio en mi zona", [["perfil-de-empresa-google", "Tu ficha de Google es tu vitrina local."], ["whatsapp-business", "Para atender y cerrar ventas por chat."], ["marketing-de-verano", "Para no desaparecer del mapa cuando cambia la temporada."]]], ["Por WhatsApp y redes sociales", [["anuncios-clic-a-whatsapp", "Para traer conversaciones con anuncios y medir si terminan en ventas."], ["publicidad-pagada-vs-organica", "Para saber cuándo conviene pagar y cuándo basta lo orgánico."], ["whatsapp-business", "Para conectar tus anuncios con WhatsApp y medir si vende."], ["tiktok-shop-chile", "Para preparar tu contenido antes de que TikTok Shop llegue a Chile."]]], ["A otras empresas (B2B)", [["embudo-de-marketing", "El ciclo de venta B2B es largo: el embudo te ordena."], ["meta-ads-vs-google-ads", "Para elegir entre intención de búsqueda y descubrimiento."]]]]], ["¿Qué te preocupa más hoy?", [["No me llegan clientes", [["como-crear-campana-google-ads", "Para lanzar una primera campaña de Búsqueda que mida desde el primer día."], ["publicidad-pagada-vs-organica", "Para elegir entre pagar o construir alcance propio."], ["meta-ads-vs-google-ads", "Para partir por la plataforma que calza con tu cliente."]]], ["Gasto y no sé si funciona", [["roas-de-equilibrio", "Para saber con tu margen si tus campañas ganan o pierden plata."], ["embudo-de-marketing", "Para encontrar en qué etapa se cae la venta."], ["analitica-digital", "Para medir ventas y no solo clics."]]], ["No tengo web o la que tengo no sirve", [["sitio-web", "Qué tipo de sitio necesitas y cuánto cuesta."], ["crear-sitio-web-con-ia", "Para ver si puedes hacerla tú con IA y dónde están los límites."]]], ["Mi competencia me está ganando", [["meta-ads-vs-google-ads", "Para encontrar dónde competir con mejor costo."], ["biblioteca-de-anuncios", "Para ver qué anuncios está corriendo tu competencia."]]]]], ["¿Cómo mides tus resultados hoy?", [["No mido nada", [["analitica-digital", "Es el primer paso: sin medición, todo es intuición."]]], ["Miro likes y seguidores", [["marketing-tradicional-vs-digital", "Para entender qué se puede medir en digital."], ["analitica-digital", "Para pasar de métricas de vanidad a ventas."]]], ["Lo anoto a mano, en una libreta o Excel", [["embudo-de-marketing", "Para ordenar esos datos según la etapa de compra."], ["analitica-digital", "Para pasar del registro a mano a una medición que se haga sola."]]], ["Tengo GA4 o píxel instalado", [["google-tag-y-tag-manager", "Para revisar tus etiquetas antes del cambio de enero de 2027."], ["conversiones-en-el-dispositivo-meta", "Porque el píxel de Meta cambió cómo cuenta conversiones."], ["marketing-con-ia", "Ya tienes datos: la IA puede sacarles más provecho."], ["chatgpt-ads-chile", "Para probar un canal nuevo con tu medición lista."]]]]], ["¿Y la inteligencia artificial?", [["No la uso, pero me da curiosidad", [["marketing-con-ia", "Qué tareas acelera de verdad la IA y qué promesas son humo."], ["comercio-agentico", "Para entender cómo la IA empieza a comprar por las personas."]]], ["La uso, pero poco", [["marketing-con-ia", "Para pasar de preguntas sueltas a usarla en tu marketing."], ["chatgpt-ads-chile", "Para conocer el canal nuevo que está abriendo ChatGPT."], ["aparecer-en-respuestas-de-ia", "Para que la IA de Google te muestre como respuesta."]]], ["La uso seguido para analizar", [["analitica-digital", "La IA analiza bien solo si tus datos están bien medidos."], ["marketing-con-ia", "Para sumar Performance Max, Advantage+ y otras herramientas con IA."]]], ["La uso para diseñar mis redes", [["publicidad-pagada-vs-organica", "Para decidir qué publicaciones vale la pena pautar."], ["marketing-con-ia", "Dónde la IA ahorra tiempo en contenido y dónde se nota."], ["biblioteca-de-anuncios", "Para inspirarte en anuncios reales sin copiar."]]]]]];
  var DQART={"que-es-el-marketing-digital": {"t": "Marketing digital", "cat": "Fundamentos"}, "marketing-tradicional-vs-digital": {"t": "Marketing tradicional vs. marketing digital", "cat": "Fundamentos"}, "embudo-de-marketing": {"t": "Embudo de marketing", "cat": "Estrategia"}, "publicidad-pagada-vs-organica": {"t": "Publicidad pagada vs. orgánica", "cat": "Publicidad"}, "analitica-digital": {"t": "Analítica digital", "cat": "Medición"}, "marketing-con-ia": {"t": "Marketing con inteligencia artificial", "cat": "IA y buscadores"}, "core-update-google-noviembre-2026": {"t": "Core update de Google de noviembre 2026", "cat": "IA y buscadores"}, "chatgpt-ads-chile": {"t": "ChatGPT Ads en Chile", "cat": "IA y buscadores"}, "sitio-web": {"t": "Sitio web", "cat": "Fundamentos"}, "tienda-online": {"t": "Tienda online en Chile", "cat": "Estrategia"}, "crear-sitio-web-con-ia": {"t": "Crear un sitio web con inteligencia artificial", "cat": "IA y buscadores"}, "perfil-de-empresa-google": {"t": "Perfil de Empresa de Google", "cat": "IA y buscadores"}, "whatsapp-business": {"t": "WhatsApp Business", "cat": "Estrategia"}, "meta-ads-vs-google-ads": {"t": "Meta Ads vs Google Ads", "cat": "Publicidad"}, "biblioteca-de-anuncios": {"t": "Cómo investigar los anuncios de tu competencia", "cat": "Publicidad"}, "fechas-comerciales-chile": {"t": "Fechas comerciales en Chile", "cat": "Estrategia"}, "meta-andromeda": {"t": "Meta Andromeda", "cat": "Publicidad"}, "advantage-plus-meta": {"t": "Advantage+ de Meta", "cat": "Publicidad"}, "ai-max-google-ads": {"t": "AI Max para campañas de Búsqueda", "cat": "Publicidad"}, "anuncios-con-ia": {"t": "Anuncios creados con IA", "cat": "Publicidad"}, "como-usar-ia-en-marketing": {"t": "Cómo usar la IA en el marketing de tu pyme", "cat": "IA y buscadores"}, "agentes-de-ia-marketing": {"t": "Agentes de IA en marketing", "cat": "IA y buscadores"}, "ia-para-tu-marca": {"t": "IA para tu marca", "cat": "IA y buscadores"}, "ia-para-redes-sociales": {"t": "IA para redes sociales", "cat": "Estrategia"}, "meta-business-agent": {"t": "Meta Business Agent", "cat": "Estrategia"}, "trafico-de-ia-en-ga4": {"t": "Cómo medir el tráfico de IA en GA4", "cat": "Medición"}, "agencia-freelance-o-equipo-interno": {"t": "Agencia, freelance o equipo interno", "cat": "Estrategia"}, "asesoria-de-marketing-digital": {"t": "Asesoría de marketing digital", "cat": "Estrategia"}, "como-elegir-agencia-marketing-digital": {"t": "Cómo elegir una agencia de marketing digital", "cat": "Estrategia"}, "brief-para-agencia-de-marketing": {"t": "Brief para una agencia de marketing", "cat": "Estrategia"}, "precio-agencia-marketing-digital": {"t": "Cuánto cuesta una agencia de marketing digital en Chile", "cat": "Estrategia"}, "cuanto-invertir-en-publicidad-digital": {"t": "Cuánto invertir en publicidad digital", "cat": "Estrategia"}, "cuentas-publicitarias-a-tu-nombre": {"t": "Tus cuentas publicitarias, a tu nombre", "cat": "Publicidad"}, "auditoria-de-campanas-publicitarias": {"t": "Auditoría de campañas publicitarias", "cat": "Publicidad"}, "google-partner-meta-business-partner": {"t": "Google Partner y Meta Business Partner", "cat": "Publicidad"}, "kpis-para-evaluar-agencia-de-marketing": {"t": "KPIs para evaluar a tu agencia de marketing", "cat": "Medición"}, "marketing-de-navidad": {"t": "Marketing de Navidad para pymes", "cat": "Estrategia"}, "marketing-de-verano": {"t": "Marketing de verano para pymes", "cat": "Estrategia"}, "plan-de-marketing-2027": {"t": "Plan de marketing 2027 para pymes", "cat": "Estrategia"}, "retail-media-chile": {"t": "Retail media en Chile", "cat": "Publicidad"}, "tiktok-shop-chile": {"t": "TikTok Shop en Chile", "cat": "Publicidad"}, "conversiones-en-el-dispositivo-meta": {"t": "Conversiones medidas en el dispositivo del cliente (Meta Pixel)", "cat": "Medición"}, "google-tag-y-tag-manager": {"t": "Google tag y Google Tag Manager se unifican", "cat": "Medición"}, "aparecer-en-respuestas-de-ia": {"t": "Cómo aparecer en las respuestas de la IA de Google", "cat": "IA y buscadores"}, "comercio-agentico": {"t": "Comercio agéntico", "cat": "IA y buscadores"}, "anuncios-clic-a-whatsapp": {"t": "Anuncios de clic a WhatsApp", "cat": "Publicidad"}, "como-crear-campana-google-ads": {"t": "Cómo crear tu primera campaña en Google Ads", "cat": "Publicidad"}, "performance-max": {"t": "Performance Max", "cat": "Publicidad"}, "google-display-a-demand-gen": {"t": "Las campañas de Display pasan a Demand Gen", "cat": "Publicidad"}, "google-shopping-merchant-center": {"t": "Google Shopping y Merchant Center", "cat": "Publicidad"}, "cuenta-publicitaria-meta-restringida": {"t": "Cuenta publicitaria de Meta restringida: qué hacer", "cat": "Publicidad"}, "tiktok-ads-para-pymes": {"t": "TikTok Ads para pymes", "cat": "Publicidad"}, "pinterest-ads-chile": {"t": "Pinterest Ads en Chile", "cat": "Publicidad"}, "publicidad-con-influencers-chile": {"t": "Publicidad con influencers en Chile: qué exige la ley", "cat": "Publicidad"}, "roas-de-equilibrio": {"t": "ROAS y ROAS de equilibrio", "cat": "Medición"}};
  (function lista() {
    var grid = $("#en-grid"); if (!grid) return;
    // Tarjetas por tanda. Si lo cambias, cambia también TANDA en scripts/enciclopedia.py y :nth-child(n+25) en styles.css.
    var TANDA = 24, CLAVE = "en-lista";
    var cards = $$(".ef", grid), chips = $$(".pg-chip[data-cat]"), q = $("#en-q"), vacio = $("#en-vacio");
    var caja = $("#en-mas"), btn = $("#en-mas-btn"), cuenta = $("#en-cuenta");
    var cat = "todas", limite = TANDA, txt = cards.map(function (c) { return norm(c.textContent); });
    var pintar = function () {
      var v = norm(q ? q.value.trim() : ""), n = 0;
      cards.forEach(function (c, i) {
        var ok = (cat === "todas" || c.getAttribute("data-cat") === cat) && (!v || txt[i].indexOf(v) !== -1);
        c.hidden = !ok;
        c.classList.toggle("en-fuera", ok && n >= limite);
        if (ok) n++;
      });
      vacio.hidden = n > 0;
      if (caja) {
        caja.hidden = n === 0;
        cuenta.textContent = "Mostrando " + Math.min(limite, n) + " de " + n;
        btn.hidden = limite >= n;
      }
      grid.classList.add("en-listo");
    };
    var filtrar = function () { limite = TANDA; pintar(); };
    var guardar = function () {
      try { sessionStorage.setItem(CLAVE, JSON.stringify({ limite: limite, cat: cat, q: q ? q.value : "", y: window.scrollY })); } catch (e) {}
    };
    var slug = function (t) { return norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
    var activar = function (b) {
      cat = b.getAttribute("data-cat");
      chips.forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
      filtrar();
    };
    var desdeHash = function () {
      var h = slug(decodeURIComponent(location.hash.slice(1))), b = null;
      chips.forEach(function (x) { if (x.getAttribute("data-cat") !== "todas" && slug(x.getAttribute("data-cat")) === h) b = x; });
      activar(b || chips[0]);
      return b;
    };
    chips.forEach(function (b) {
      b.addEventListener("click", function () {
        activar(b);
        var c = b.getAttribute("data-cat");
        history.replaceState(history.state, "", location.pathname + location.search + (c === "todas" ? "" : "#" + slug(c)));
      });
    });
    if (q) q.addEventListener("input", filtrar);
    if (btn) btn.addEventListener("click", function () {
      var antes = limite, nueva = null, k = 0;
      limite += TANDA; pintar();
      cards.forEach(function (c) { if (!c.hidden) { if (k === antes) nueva = c; k++; } });
      if (nueva) nueva.focus();
      window.cdMedir && window.cdMedir("enciclopedia_ver_mas", { mostrando: Math.min(limite, k), total: k, categoria: cat });
    });
    var conHash = location.hash && desdeHash();
    if (!conHash) pintar();
    // Al volver atrás desde un artículo, recupera cuántas tarjetas había abiertas y la posición.
    var nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
    var previo = null;
    try { previo = JSON.parse(sessionStorage.getItem(CLAVE) || "null"); } catch (e) {}
    if (previo && nav && nav.type === "back_forward" && previo.cat === cat && (!q || previo.q === q.value) && previo.limite > TANDA) {
      limite = previo.limite; pintar();
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, previo.y || 0);
    } else if (conHash && chips[0].scrollIntoView) chips[0].parentNode.scrollIntoView({ block: "start" });
    grid.addEventListener("click", function (e) { if (e.target.closest(".ef")) guardar(); });
    window.addEventListener("pagehide", guardar);
    window.addEventListener("hashchange", function () { if (desdeHash()) chips[0].parentNode.scrollIntoView({ block: "start" }); });
    var tactil = window.matchMedia("(hover: none)");
    grid.addEventListener("click", function (e) {
      var c = e.target.closest(".ef"); if (!c || !tactil.matches) return;
      if (!c.classList.contains("on")) { e.preventDefault(); cards.forEach(function (x) { x.classList.toggle("on", x === c); }); }
    });
  })();
  (function diagnostico() {
    var abrir = $("#dq-abrir"); if (!abrir) return;
    var ov = null, paso = 0, resp = [], foco = null;
    var cerrar = function () { if (!ov) return; ov.remove(); ov = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", tecla); if (foco) foco.focus(); };
    var tecla = function (e) {
      if (e.key === "Escape") { cerrar(); return; }
      if (e.key !== "Tab" || !ov) return;
      var f = $$("button, a[href]", ov); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    var resultado = function () {
      var sc = {}, why = {}, ord = [];
      resp.forEach(function (ai, qi) { var m = DQ[qi][1][ai][1], w = 2; m.forEach(function (p) { var k = String(p[0]); sc[k] = (sc[k] || 0) + w; w = 1; if (!why[k]) { why[k] = p[1]; ord.push(k); } }); });
      return ord.slice().sort(function (a, b) { return (sc[b] - sc[a]) || (ord.indexOf(a) - ord.indexOf(b)); }).slice(0, 3).map(function (k) { var a = DQART[k]; return { t: a.t, href: "/" + k, cat: a.cat, why: why[k] }; });
    };
    var pintar = function () {
      var box = $(".dq", ov), h;
      if (paso < 5) {
        var q = DQ[paso];
        h = '<div class="dq-q"><p class="dq-k">Pregunta ' + (paso + 1) + ' de 5</p><div class="dq-bar"><i style="width:' + paso * 20 + '%"></i></div><h3 id="dq-t" tabindex="-1">' + esc(q[0]) + '</h3><div class="dq-ops">' +
          q[1].map(function (o, i) { return '<button type="button" class="dq-o" data-o="' + i + '" style="animation-delay:' + (0.06 * i + 0.1) + 's"><b>' + String.fromCharCode(65 + i) + "</b><span>" + esc(o[0]) + "</span><i aria-hidden=\"true\">→</i></button>"; }).join("") +
          '</div><div class="dq-foot">' + (paso > 0 ? '<button type="button" class="dq-lnk" data-dq="volver">← Volver</button>' : "") + '<span style="margin-left:auto">Toma menos de 1 minuto</span></div></div>';
      } else {
        var r = resultado();
        h = '<div class="dq-res"><p class="dq-k">Tu ruta de lectura</p><div class="dq-bar"><i style="width:100%"></i></div><h3 id="dq-t" tabindex="-1">Esto te conviene leer primero</h3><p>Según tus respuestas, este es el orden que te recomendamos.</p>' +
          r.map(function (a, i) { return '<a href="' + a.href + '" class="dq-r' + (i === 0 ? " first" : "") + '" style="animation-delay:' + (0.15 * i + 0.2) + 's"><span><small>' + (i === 0 ? "Empieza por aquí" : "Después") + " · " + esc(a.cat) + "</small><strong>" + esc(a.t) + "</strong><em>" + esc(a.why) + '</em></span><span class="go" aria-hidden="true">→</span></a>'; }).join("") +
          '<div class="dq-foot"><button type="button" class="dq-lnk" data-dq="otra">↻ Repetir el diagnóstico</button><button type="button" class="dq-lnk" data-dq="cerrar">Ver todas las guías</button></div></div>';
        window.cdMedir("diagnostico_completado", { recomendado: r[0] ? r[0].href.slice(1) : "ninguno", guias: r.map(function (a) { return a.href.slice(1); }).join(","), respuestas: resp.map(function (x) { return String.fromCharCode(65 + x); }).join("") });
      }
      box.querySelector(".dq-cuerpo").innerHTML = h;
      var t = $("#dq-t", ov); if (t) t.focus();
    };
    abrir.addEventListener("click", function () {
      paso = 0; resp = []; foco = abrir;
      ov = document.createElement("div"); ov.className = "dq-ov";
      ov.innerHTML = '<div class="dq" role="dialog" aria-modal="true" aria-label="Autodiagnóstico"><button type="button" class="dq-x" aria-label="Cerrar" data-dq="cerrar">✕</button><div class="dq-cuerpo"></div></div>';
      document.body.appendChild(ov);
      document.documentElement.style.overflow = "hidden";
      document.addEventListener("keydown", tecla);
      ov.addEventListener("click", function (e) {
        if (e.target === ov) { cerrar(); return; }
        var o = e.target.closest("[data-o]");
        if (o) { resp = resp.slice(0, paso); resp.push(+o.getAttribute("data-o")); paso++; pintar(); return; }
        var d = e.target.closest("[data-dq]"); if (!d) return;
        var a = d.getAttribute("data-dq");
        if (a === "cerrar") cerrar();
        else if (a === "volver") { paso--; resp = resp.slice(0, paso); pintar(); }
        else if (a === "otra") { paso = 0; resp = []; pintar(); }
      });
      pintar();
    });
  })();
})();
