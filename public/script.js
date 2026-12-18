(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  var medir = function (evento, datos) { var o = { event: evento }; for (var k in datos || {}) o[k] = datos[k]; window.dataLayer.push(o); };
  window.cdMedir = medir;
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.cdQuieto = quieto;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  window.cdEsc = esc;

  const INDICE = [
  { t: "Aprendizaje: cápsulas de marketing en un minuto", u: "/aprendizaje", tipo: "Recurso", k: "aprendizaje capsulas videos video publicidad pagada resultados contenido redes sociales sitio web seo pymes" },
  { t: "Condado Gadgets: calculadoras y herramientas de marketing", u: "/calculadoras", tipo: "Recurso", k: "condado gadgets herramientas calculadora roas roi cpa cpl cac cpc cpm cpv ctr cvr frecuencia hook rate hold rate engagement seguidores guardados ticket ltv ltv/cac simulador embudo metricas" },
  { t: "Calculadora de ROAS", u: "/calculadoras/roas", tipo: "Recurso", k: "calculadora roas retorno inversion publicitaria formula" },
  { t: "Calculadora de ROI", u: "/calculadoras/roi", tipo: "Recurso", k: "calculadora roi retorno inversion rentabilidad formula" },
  { t: "Calculadora de CPA", u: "/calculadoras/cpa", tipo: "Recurso", k: "calculadora cpa costo por adquisicion conversion formula" },
  { t: "Calculadora de CPC", u: "/calculadoras/cpc", tipo: "Recurso", k: "calculadora cpc costo por clic formula" },
  { t: "Calculadora de CPM", u: "/calculadoras/cpm", tipo: "Recurso", k: "calculadora cpm costo mil impresiones formula" },
  { t: "Calculadora de CPV", u: "/calculadoras/cpv", tipo: "Recurso", k: "calculadora cpv costo por visualizacion video formula" },
  { t: "Calculadora de CPL", u: "/calculadoras/cpl", tipo: "Recurso", k: "calculadora cpl costo por lead prospecto formula" },
  { t: "Calculadora de CTR", u: "/calculadoras/ctr", tipo: "Recurso", k: "calculadora ctr tasa de clics click through rate formula" },
  { t: "Calculadora de CVR", u: "/calculadoras/cvr", tipo: "Recurso", k: "calculadora cvr tasa de conversion formula" },
  { t: "Calculadora de frecuencia", u: "/calculadoras/frecuencia", tipo: "Recurso", k: "calculadora frecuencia impresiones alcance formula" },
  { t: "Calculadora de hook rate", u: "/calculadoras/hook-rate", tipo: "Recurso", k: "calculadora hook rate enganche video formula" },
  { t: "Calculadora de hold rate", u: "/calculadoras/hold-rate", tipo: "Recurso", k: "calculadora hold rate retencion video thruplay formula" },
  { t: "Calculadora de ER por alcance", u: "/calculadoras/er-alcance", tipo: "Recurso", k: "calculadora engagement er alcance interaccion formula" },
  { t: "Calculadora de ER por seguidores", u: "/calculadoras/er-seguidores", tipo: "Recurso", k: "calculadora engagement er seguidores interaccion formula" },
  { t: "Calculadora de crecimiento de seguidores", u: "/calculadoras/seguidores", tipo: "Recurso", k: "calculadora seguidores crecimiento redes sociales formula" },
  { t: "Calculadora de guardados", u: "/calculadoras/guardados", tipo: "Recurso", k: "calculadora guardados tasa contenido redes formula" },
  { t: "Calculadora de CAC", u: "/calculadoras/cac", tipo: "Recurso", k: "calculadora cac costo adquisicion cliente formula" },
  { t: "Calculadora de LTV", u: "/calculadoras/ltv", tipo: "Recurso", k: "calculadora ltv lifetime value valor vida cliente formula" },
  { t: "Calculadora de LTV/CAC", u: "/calculadoras/ltv-cac", tipo: "Recurso", k: "calculadora ltv cac relacion formula" },
  { t: "Calculadora de ticket promedio", u: "/calculadoras/ticket", tipo: "Recurso", k: "calculadora ticket promedio aov valor pedido formula" },
  { t: "Panel de crecimiento", u: "/panel-de-crecimiento", tipo: "Recurso", k: "panel crecimiento dashboard metricas payback roas equilibrio herramienta gadget" },
  { t: "Planificar la inversión", u: "/planificar-inversion", tipo: "Recurso", k: "planificar inversion presupuesto punto de equilibrio tamano muestra herramienta gadget" },
  { t: "Pruebas de campañas", u: "/pruebas-de-campanas", tipo: "Recurso", k: "prueba ab test significancia fatiga creativa herramienta gadget" },
  { t: "Simulador de embudo", u: "/simulador-de-embudo", tipo: "Recurso", k: "simulador embudo funnel leads ventas herramienta gadget" },
  { t: "Simulador de Google Ads", u: "/simulador-google-ads", tipo: "Recurso", k: "simulador google ads anuncios busqueda pmax demand gen herramienta gadget" },
  { t: "Simulador de Meta Ads", u: "/simulador-meta-ads", tipo: "Recurso", k: "simulador meta ads facebook instagram anuncios reels stories herramienta gadget" },
  { t: "Simulador de TikTok Ads", u: "/simulador-tiktok-ads", tipo: "Recurso", k: "simulador tiktok ads anuncios video herramienta gadget" },
  { t: "Armador de nomenclaturas", u: "/armador-de-nomenclaturas", tipo: "Recurso", k: "nomenclatura nombres campanas naming convencion excel herramienta gadget" },
  { t: "Constructor de UTM", u: "/constructor-de-utm", tipo: "Recurso", k: "utm parametros enlaces seguimiento herramienta gadget" },
  { t: "Link de WhatsApp", u: "/link-de-whatsapp", tipo: "Recurso", k: "whatsapp link enlace mensaje wa.me herramienta gadget" },
  { t: "Plan de medición", u: "/plan-de-medicion", tipo: "Recurso", k: "plan medicion eventos ga4 meta tiktok conversiones herramienta gadget" },
  { t: "Checklist de píxel y API de conversiones", u: "/checklist-pixel-capi", tipo: "Recurso", k: "pixel capi api conversiones checklist deduplicacion herramienta gadget" },
  { t: "¿Qué es el CPA?", u: "/glosario-cpa", tipo: "Glosario", k: "cpa costo por adquisicion formula" },
  { t: "¿Qué es el CAC?", u: "/glosario-cac", tipo: "Glosario", k: "cac costo adquisicion cliente" },
  { t: "¿Qué es el LTV?", u: "/glosario-ltv", tipo: "Glosario", k: "ltv lifetime value valor vida cliente" },
  { t: "¿Qué es el CPC?", u: "/glosario-cpc", tipo: "Glosario", k: "cpc costo por clic" },
  { t: "¿Qué es el CPM?", u: "/glosario-cpm", tipo: "Glosario", k: "cpm costo mil impresiones" },
  { t: "¿Qué es el CTR?", u: "/glosario-ctr", tipo: "Glosario", k: "ctr tasa clics click through rate" },
  { t: "¿Qué es el CVR?", u: "/glosario-cvr", tipo: "Glosario", k: "cvr tasa conversion" },
  { t: "¿Qué es el CPL?", u: "/glosario-cpl", tipo: "Glosario", k: "cpl costo por lead" },
  { t: "¿Qué es AEO?", u: "/glosario-aeo", tipo: "Glosario", k: "aeo answer engine optimization respuestas" },
  { t: "¿Qué es GEO?", u: "/glosario-geo", tipo: "Glosario", k: "geo generative engine optimization ia chatgpt" },
  { t: "¿Qué es CRO?", u: "/glosario-cro", tipo: "Glosario", k: "cro optimizacion conversion tests ab" },
  { t: "¿Qué es un CRM?", u: "/glosario-crm", tipo: "Glosario", k: "crm gestion clientes hubspot pipedrive" },
  { t: "¿Qué es GA4?", u: "/glosario-ga4", tipo: "Glosario", k: "ga4 google analytics eventos medicion" },
  { t: "¿Qué es GTM?", u: "/glosario-gtm", tipo: "Glosario", k: "gtm google tag manager etiquetas" },
  { t: "¿Qué es la CAPI?", u: "/glosario-capi", tipo: "Glosario", k: "capi conversions api servidor meta" },
  { t: "¿Qué son las UTM?", u: "/glosario-utm", tipo: "Glosario", k: "utm parametros seguimiento campanas atribucion" },
  { t: "Enciclopedia de marketing digital", u: "/enciclopedia", tipo: "Sección", k: "enciclopedia articulos referencia conceptos marketing digital" },
  { t: "Marketing digital", u: "/que-es-el-marketing-digital", tipo: "Enciclopedia", k: "marketing digital que es canales pymes chile empezar presupuesto" },
  { t: "Marketing tradicional vs. marketing digital", u: "/marketing-tradicional-vs-digital", tipo: "Enciclopedia", k: "tradicional digital radio via publica tv ferias combinar diferencias" },
  { t: "Embudo de marketing", u: "/embudo-de-marketing", tipo: "Enciclopedia", k: "embudo funnel etapas metricas aida messy middle flywheel cpm ctr cpl cac ltv" },
  { t: "Publicidad pagada vs. orgánica", u: "/publicidad-pagada-vs-organica", tipo: "Enciclopedia", k: "pagada organica seo pauta efecto halo cyberday black friday" },
  { t: "Analítica digital", u: "/analitica-digital", tipo: "Enciclopedia", k: "analitica ga4 gtm pixel utm eventos clave medicion ley 21719 datos personales" },
  { t: "Marketing con inteligencia artificial", u: "/marketing-con-ia", tipo: "Enciclopedia", k: "ia inteligencia artificial performance max advantage aeo geo chatgpt" },
  { t: "Core update de Google de noviembre 2026", u: "/core-update-google-noviembre-2026", tipo: "Enciclopedia", k: "core update google noviembre 2026 actualizacion algoritmo seo black friday ranking" },
  { t: "ChatGPT Ads en Chile", u: "/chatgpt-ads-chile", tipo: "Enciclopedia", k: "chatgpt ads chile openai anuncios publicidad aleph target cpa target cpc ia" },
  { t: "Sitio web", u: "/sitio-web", tipo: "Enciclopedia", k: "sitio web pagina web dominio cl hosting wordpress shopify jumpseller tiendanube github pages cloudflare cuanto cuesta" },
  { t: "Tienda online en Chile", u: "/tienda-online", tipo: "Enciclopedia", k: "tienda online ecommerce comercio electronico shopify jumpseller tiendanube woocommerce marketplace mercado libre dropshipping retracto" },
  { t: "Crear un sitio web con inteligencia artificial", u: "/crear-sitio-web-con-ia", tipo: "Enciclopedia", k: "crear sitio web pagina web con ia inteligencia artificial lovable vibe coding wix hostinger constructor" },
  { t: "Perfil de Empresa de Google", u: "/perfil-de-empresa-google", tipo: "Enciclopedia", k: "perfil de empresa google mi negocio my business maps ficha resenas verificacion seo local" },
  { t: "WhatsApp Business", u: "/whatsapp-business", tipo: "Enciclopedia", k: "whatsapp business api catalogo respuestas rapidas mensajes costo por mensaje ventas" },
  { t: "Meta Ads vs Google Ads", u: "/meta-ads-vs-google-ads", tipo: "Enciclopedia", k: "meta ads google ads facebook instagram publicidad cpm cpc comparacion cual conviene" },
  { t: "Cómo investigar los anuncios de tu competencia", u: "/biblioteca-de-anuncios", tipo: "Enciclopedia", k: "biblioteca de anuncios meta ad library centro de transparencia google competencia espiar anuncios" },
  { t: "Fechas comerciales en Chile", u: "/fechas-comerciales-chile", tipo: "Enciclopedia", k: "fechas comerciales chile cyberday cybermonday black friday navidad calendario ccs" },
  { t: "Meta Andromeda", u: "/meta-andromeda", tipo: "Enciclopedia", k: "meta andromeda algoritmo facebook instagram anuncios creatividades diversificacion recuperacion gem advantage+" },
  { t: "Advantage+ de Meta", u: "/advantage-plus-meta", tipo: "Enciclopedia", k: "advantage+ advantage plus meta ads automatizacion campañas audiencia ubicaciones presupuesto leads" },
  { t: "AI Max para campañas de Búsqueda", u: "/ai-max-google-ads", tipo: "Enciclopedia", k: "ai max google ads busqueda concordancia amplia palabras clave smart bidding performance max ia" },
  { t: "Anuncios creados con IA", u: "/anuncios-con-ia", tipo: "Enciclopedia", k: "anuncios con ia creatividades generativa imagenes video meta google tiktok etiquetas" },
  { t: "Cómo usar la IA en el marketing de tu pyme", u: "/como-usar-ia-en-marketing", tipo: "Enciclopedia", k: "como usar ia inteligencia artificial marketing pyme prompts chatgpt gemini tareas" },
  { t: "Agentes de IA en marketing", u: "/agentes-de-ia-marketing", tipo: "Enciclopedia", k: "agentes de ia agente inteligencia artificial automatizacion marketing ads advisor chatbot" },
  { t: "IA para tu marca", u: "/ia-para-tu-marca", tipo: "Enciclopedia", k: "ia marca branding manual de voz logo pomelli identidad inapi" },
  { t: "IA para redes sociales", u: "/ia-para-redes-sociales", tipo: "Enciclopedia", k: "ia redes sociales contenido instagram tiktok publicaciones calendario autenticidad etiquetas" },
  { t: "Meta Business Agent", u: "/meta-business-agent", tipo: "Enciclopedia", k: "meta business agent whatsapp business ia agente atencion clientes mensajes ventas" },
  { t: "Cómo medir el tráfico de IA en GA4", u: "/trafico-de-ia-en-ga4", tipo: "Enciclopedia", k: "trafico ia ga4 google analytics chatgpt perplexity gemini canal ai assistant referencias geo aeo" },
  { t: "Agencia, freelance o equipo interno", u: "/agencia-freelance-o-equipo-interno", tipo: "Enciclopedia", k: "agencia freelance equipo interno contratar marketing digital community manager costo" },
  { t: "Asesoría de marketing digital", u: "/asesoria-de-marketing-digital", tipo: "Enciclopedia", k: "asesoria marketing digital asesor consultor mentoria pyme" },
  { t: "Cómo elegir una agencia de marketing digital", u: "/como-elegir-agencia-marketing-digital", tipo: "Enciclopedia", k: "como elegir agencia marketing digital preguntas señales de alerta propuestas" },
  { t: "Brief para una agencia de marketing", u: "/brief-para-agencia-de-marketing", tipo: "Enciclopedia", k: "brief agencia marketing plantilla objetivos presupuesto encargo" },
  { t: "Cuánto cuesta una agencia de marketing digital en Chile", u: "/precio-agencia-marketing-digital", tipo: "Enciclopedia", k: "precio agencia marketing digital cuanto cuesta fee tarifa cotizacion chile inversion medios" },
  { t: "Cuánto invertir en publicidad digital", u: "/cuanto-invertir-en-publicidad-digital", tipo: "Enciclopedia", k: "cuanto invertir publicidad digital presupuesto anuncios google meta cpa cac ltv" },
  { t: "Tus cuentas publicitarias, a tu nombre", u: "/cuentas-publicitarias-a-tu-nombre", tipo: "Enciclopedia", k: "cuentas publicitarias propiedad accesos business manager google ads ga4 gtm agencia" },
  { t: "Auditoría de campañas publicitarias", u: "/auditoria-de-campanas-publicitarias", tipo: "Enciclopedia", k: "auditoria campañas publicitarias revisar google ads meta ads checklist medicion" },
  { t: "Google Partner y Meta Business Partner", u: "/google-partner-meta-business-partner", tipo: "Enciclopedia", k: "google partner meta business partner insignia certificacion agencia" },
  { t: "KPIs para evaluar a tu agencia de marketing", u: "/kpis-para-evaluar-agencia-de-marketing", tipo: "Enciclopedia", k: "kpis evaluar agencia metricas informe cpl cpa cac ltv incrementalidad" },
  { t: "Marketing de Navidad para pymes", u: "/marketing-de-navidad", tipo: "Enciclopedia", k: "marketing navidad diciembre campañas despacho regalos tienda online" },
  { t: "Marketing de verano para pymes", u: "/marketing-de-verano", tipo: "Enciclopedia", k: "marketing verano temporada local google maps turismo anuncios por zona" },
  { t: "Plan de marketing 2027 para pymes", u: "/plan-de-marketing-2027", tipo: "Enciclopedia", k: "plan de marketing 2027 plantilla tendencias objetivos presupuesto calendario" },
  { t: "Retail media en Chile", u: "/retail-media-chile", tipo: "Enciclopedia", k: "retail media mercado ads falabella marketplace publicidad productos patrocinados" },
  { t: "TikTok Shop en Chile", u: "/tiktok-shop-chile", tipo: "Enciclopedia", k: "tiktok shop chile tienda creadores live shopping lanzamiento" },
  { t: "Conversiones medidas en el dispositivo del cliente (Meta Pixel)", u: "/conversiones-en-el-dispositivo-meta", tipo: "Enciclopedia", k: "meta pixel conversiones en el dispositivo medicion ajuste atribucion" },
  { t: "Google tag y Google Tag Manager se unifican", u: "/google-tag-y-tag-manager", tipo: "Enciclopedia", k: "google tag tag manager gtm contenedor etiqueta cambio enero 2027" },
  { t: "Cómo aparecer en las respuestas de la IA de Google", u: "/aparecer-en-respuestas-de-ia", tipo: "Enciclopedia", k: "aparecer ai overviews modo ia google respuestas geo aeo" },
  { t: "Comercio agéntico", u: "/comercio-agentico", tipo: "Enciclopedia", k: "comercio agentico agentes ia compras tienda online protocolo" },
  { t: "Anuncios de clic a WhatsApp", u: "/anuncios-clic-a-whatsapp", tipo: "Enciclopedia", k: "anuncios clic a whatsapp meta mensajes conversaciones ctwa leads compras" },
  { t: "Cómo crear tu primera campaña en Google Ads", u: "/como-crear-campana-google-ads", tipo: "Enciclopedia", k: "crear campaña google ads primera busqueda palabras clave presupuesto principiante" },
  { t: "Performance Max", u: "/performance-max", tipo: "Enciclopedia", k: "performance max pmax google ads ia feed shopping conversiones" },
  { t: "Las campañas de Display pasan a Demand Gen", u: "/google-display-a-demand-gen", tipo: "Enciclopedia", k: "display demand gen generacion de demanda google ads youtube discover migracion" },
  { t: "Google Shopping y Merchant Center", u: "/google-shopping-merchant-center", tipo: "Enciclopedia", k: "google shopping merchant center fichas gratuitas feed productos tienda online" },
  { t: "Cuenta publicitaria de Meta restringida: qué hacer", u: "/cuenta-publicitaria-meta-restringida", tipo: "Enciclopedia", k: "cuenta publicitaria meta restringida bloqueada inhabilitada apelacion revision calidad de la cuenta" },
  { t: "TikTok Ads para pymes", u: "/tiktok-ads-para-pymes", tipo: "Enciclopedia", k: "tiktok ads pymes smart+ videos anuncios presupuesto" },
  { t: "Pinterest Ads en Chile", u: "/pinterest-ads-chile", tipo: "Enciclopedia", k: "pinterest ads chile pines performance+ inspiracion" },
  { t: "Publicidad con influencers en Chile: qué exige la ley", u: "/publicidad-con-influencers-chile", tipo: "Enciclopedia", k: "influencers publicidad chile sernac ley creadores contenido pagado etiqueta" },
  { t: "ROAS y ROAS de equilibrio", u: "/roas-de-equilibrio", tipo: "Enciclopedia", k: "roas equilibrio retorno inversion publicitaria margen break even valor de conversion" },
  { t: "Palabras clave negativas y concordancias en Google Ads", u: "/palabras-clave-negativas", tipo: "Enciclopedia", k: "palabras clave negativas concordancia amplia frase exacta excluir busquedas google ads lista" },
  { t: "Nivel de calidad en Google Ads", u: "/nivel-de-calidad-google-ads", tipo: "Enciclopedia", k: "nivel de calidad quality score google ads ctr esperado relevancia del anuncio experiencia pagina de destino" },
  { t: "Smart Bidding: CPA objetivo, ROAS objetivo o maximizar conversiones", u: "/smart-bidding", tipo: "Enciclopedia", k: "smart bidding cpa objetivo roas objetivo maximizar conversiones valor pujas automaticas google ads" },
  { t: "Conversiones mejoradas en Google Ads", u: "/conversiones-mejoradas", tipo: "Enciclopedia", k: "conversiones mejoradas enhanced conversions google ads datos cifrados clientes potenciales medicion" },
  { t: "YouTube Ads para pymes", u: "/youtube-ads-pymes", tipo: "Enciclopedia", k: "youtube ads pymes anuncios video in-stream shorts bumper in-feed costo por vista" },
  { t: "Anuncios en Google Maps", u: "/anuncios-en-google-maps", tipo: "Enciclopedia", k: "anuncios google maps pines promocionados negocio local perfil de empresa" },
  { t: "Verificación de anunciante en Google Ads", u: "/verificacion-de-anunciante-google", tipo: "Enciclopedia", k: "verificacion de anunciante google ads documentos identidad cuenta pausada d-u-n-s" },
  { t: "Informe de términos de búsqueda en Google Ads", u: "/informe-de-terminos-de-busqueda", tipo: "Enciclopedia", k: "informe de terminos de busqueda google ads search terms negativas palabras clave" },
  { t: "Anuncios en el Modo IA de Google", u: "/anuncios-en-modo-ia", tipo: "Enciclopedia", k: "anuncios modo ia ai mode ai overviews google ads ai max" },
  { t: "Landing page que convierte", u: "/landing-page-que-convierte", tipo: "Enciclopedia", k: "landing page pagina de destino conversion formulario velocidad cro anuncios" },
  { t: "API de conversiones de Meta", u: "/api-de-conversiones-meta", tipo: "Enciclopedia", k: "api de conversiones meta capi servidor pixel deduplicacion eventos" },
  { t: "Categorías sensibles en Meta Ads", u: "/categorias-sensibles-meta", tipo: "Enciclopedia", k: "categorias especiales de anuncios meta credito empleo vivienda temas sociales restricciones" },
  { t: "Cómo crear anuncios en Meta paso a paso", u: "/como-crear-anuncios-en-meta", tipo: "Enciclopedia", k: "como crear anuncios en meta facebook instagram ads campaña objetivos administrador" },
  { t: "Formularios instantáneos de Meta", u: "/formularios-instantaneos-meta", tipo: "Enciclopedia", k: "formularios instantaneos meta lead ads clientes potenciales facebook instagram" },
  { t: "Instagram para negocios", u: "/instagram-para-negocios", tipo: "Enciclopedia", k: "instagram para negocios reels contenido perfil profesional metricas pymes" },
  { t: "Testing creativo en Meta", u: "/testing-creativo", tipo: "Enciclopedia", k: "testing creativo meta prueba ab anuncios creatividades variantes" },
  { t: "Chatbots de WhatsApp", u: "/chatbot-whatsapp", tipo: "Enciclopedia", k: "chatbot whatsapp automatizacion api business ia atencion" },
  { t: "Email marketing para pymes", u: "/email-marketing-pymes", tipo: "Enciclopedia", k: "email marketing pymes correos newsletter automatizacion tasa de apertura" },
  { t: "LinkedIn Ads para B2B", u: "/linkedin-ads-b2b", tipo: "Enciclopedia", k: "linkedin ads b2b campaign manager segmentacion empresas lead gen" },
  { t: "Micro-influencers para pymes", u: "/micro-influencers-pymes", tipo: "Enciclopedia", k: "micro influencers pymes creadores colaboraciones brief campañas" },
  { t: "Pinterest para negocios", u: "/pinterest-para-negocios", tipo: "Enciclopedia", k: "pinterest para negocios pines tableros perfil de empresa trends" },
  { t: "Pinterest Predicts 2027", u: "/pinterest-predicts-2027", tipo: "Enciclopedia", k: "pinterest predicts 2027 tendencias informe contenido" },
  { t: "Píxel de TikTok y eventos", u: "/pixel-de-tiktok", tipo: "Enciclopedia", k: "pixel de tiktok eventos api de eventos instalacion medicion" },
  { t: "Spark Ads en TikTok", u: "/spark-ads-tiktok", tipo: "Enciclopedia", k: "spark ads tiktok anuncios con publicaciones creadores codigo de autorizacion" },
  { t: "TikTok para negocios", u: "/tiktok-para-negocios", tipo: "Enciclopedia", k: "tiktok para negocios contenido organico videos algoritmo pymes" },
  { t: "Videos UGC para marcas", u: "/videos-ugc", tipo: "Enciclopedia", k: "videos ugc contenido generado por usuarios creadores anuncios marcas" },
  { t: "Carrito abandonado", u: "/carrito-abandonado", tipo: "Enciclopedia", k: "carrito abandonado ecommerce recuperar ventas correo recordatorio checkout pago" },
  { t: "Despacho para e-commerce en Chile", u: "/despacho-ecommerce-chile", tipo: "Enciclopedia", k: "despacho envios ecommerce chile courier transportista seguimiento retiro" },
  { t: "Fichas de producto que venden", u: "/fichas-de-producto", tipo: "Enciclopedia", k: "fichas de producto descripcion fotos tienda online seo merchant center" },
  { t: "Google Analytics 4 para principiantes", u: "/google-analytics-4-guia", tipo: "Enciclopedia", k: "google analytics 4 ga4 guia eventos clave informes principiantes" },
  { t: "Google Search Console para principiantes", u: "/google-search-console", tipo: "Enciclopedia", k: "google search console indexacion rendimiento consultas sitemap seo" },
  { t: "Ley del consumidor para e-commerce", u: "/ley-del-consumidor-ecommerce", tipo: "Enciclopedia", k: "ley del consumidor ecommerce derecho a retracto garantia sernac chile" },
  { t: "Medios de pago online en Chile", u: "/medios-de-pago-online-chile", tipo: "Enciclopedia", k: "medios de pago online chile webpay mercado pago flow transferencia comisiones" },
  { t: "SEO local para pymes", u: "/seo-local", tipo: "Enciclopedia", k: "seo local pymes perfil de empresa google maps reseñas negocio local" },
  { t: "Tasa de conversión en e-commerce", u: "/tasa-de-conversion-ecommerce", tipo: "Enciclopedia", k: "tasa de conversion ecommerce tienda online cvr mejorar ventas checkout" },
  { t: "Vender en Mercado Libre", u: "/vender-en-mercado-libre", tipo: "Enciclopedia", k: "vender en mercado libre marketplace comisiones envios publicaciones mercado ads" },
  { t: "SEO", u: "/que-es-el-seo", tipo: "Enciclopedia", k: "seo que es el seo posicionamiento organico google rastreo indexacion buscadores" },
  { t: "Sitemap", u: "/que-es-un-sitemap", tipo: "Enciclopedia", k: "sitemap que es un sitemap xml mapa del sitio search console indexacion" },
  { t: "Robots.txt", u: "/robots-txt", tipo: "Enciclopedia", k: "robots txt rastreadores googlebot gptbot google-extended bloquear ia" },
  { t: "AEO y GEO", u: "/aeo-y-geo", tipo: "Enciclopedia", k: "aeo geo optimizacion motores de respuesta generativos chatgpt ai overviews ia" },
  { t: "Meta Ads en 2027", u: "/meta-ads-2027", tipo: "Enciclopedia", k: "meta ads 2027 andromeda gem muse meta ai tendencias anuncios facebook instagram inteligencia artificial" },
  { t: "Ubicaciones en Meta Ads", u: "/ubicaciones-meta-ads", tipo: "Enciclopedia", k: "ubicaciones meta ads placements audience network excluir reglas de valor controles de cuenta stories reels" },
  { t: "Anuncios de colaboración en Meta", u: "/anuncios-de-colaboracion-meta", tipo: "Enciclopedia", k: "anuncios de colaboracion meta partnership ads creator marketing hub creadores influencers permisos whitelisting" },
  { t: "Live shopping", u: "/live-shopping", tipo: "Enciclopedia", k: "live shopping venta en vivo transmision instagram live tiktok live vender en vivo" },
  { t: "Social commerce", u: "/social-commerce", tipo: "Enciclopedia", k: "social commerce comercio social vender por redes sociales instagram whatsapp tiktok catalogo" },
  { t: "Datos propios (first-party data)", u: "/datos-propios", tipo: "Enciclopedia", k: "datos propios first party data ley 21719 datos personales consentimiento cookies base de clientes" },
  { t: "Alineación entre marketing y ventas", u: "/alineacion-marketing-y-ventas", tipo: "Enciclopedia", k: "alineacion marketing y ventas smarketing lead calificado mql sql sla crm" },
  { t: "Cuesta de enero", u: "/cuesta-de-enero", tipo: "Enciclopedia", k: "cuesta de enero vender en enero febrero verano ventas bajas liquidacion presupuesto" },
  { t: "Marketing para la vuelta a clases", u: "/marketing-vuelta-a-clases", tipo: "Enciclopedia", k: "vuelta a clases 2027 temporada escolar utiles escolares uniformes mochilas marzo campanas" },
  { t: "Marketing de verano para turismo", u: "/marketing-turismo-verano", tipo: "Enciclopedia", k: "marketing turismo verano 2027 cabanas hostales tours restaurantes sernatur reservas resenas" },
  { t: "Glosario de Marketing (168 términos)", u: "/glosario", tipo: "Sección", k: "glosario diccionario terminos cpc cpm ctr cac ltv roas mer ymyl pujas audiencias formatos" },
  { t: "Preguntas frecuentes", u: "/preguntas-frecuentes", tipo: "Sección", k: "faq preguntas que es paid media seo sem aeo geo pixel capi" },
  { t: "Herramientas de Marketing", u: "/herramientas", tipo: "Sección", k: "herramientas google ads meta ga4 gtm looker ahrefs semrush claude chatgpt" },
  { t: "Quiénes somos", u: "/acerca", tipo: "Página", k: "acerca de condado digital quienes somos principios sobre mi esleyter conde creador" },
  { t: "Servicios", u: "/servicios", tipo: "Página", k: "servicios asesorias asesoria seo posicionamiento paid media social media mentorias mentoria diseno web campanas gestion medicion" },
  { t: "Asesoría de Paid Media", u: "/paid-media", tipo: "Servicio", k: "asesoria paid media gestion campanas google ads meta ads tiktok linkedin pinterest x ads costo por lead cpa" },
  { t: "Asesoría de Social Media", u: "/social-media", tipo: "Servicio", k: "asesoria social media redes sociales estrategia parrilla contenidos guiones reporteria instagram facebook tiktok linkedin" },
  { t: "Mentorías de Paid Media y analítica", u: "/mentorias", tipo: "Servicio", k: "mentorias mentoria sesiones en vivo aprender google ads meta ads tiktok ads ga4 gtm" },
  { t: "Posicionamiento SEO", u: "/seo", tipo: "Servicio", k: "seo posicionamiento web google buscadores ia aeo geo search console palabras clave seo local perfil de empresa" },
  { t: "Diseño web", u: "/diseno-web", tipo: "Servicio", k: "diseno web sitio web landing page pagina rapida gtm ga4 cookies seo ia" },
  { t: "Contacto", u: "/contacto", tipo: "Página", k: "contacto colaboraciones consultoria asesoria" }
];

  (function menu() {
    var b = $(".k-burger"), m = $("#k-menu-movil");
    if (b && m) {
      var poner = function (abierto) {
        m.hidden = !abierto;
        b.setAttribute("aria-expanded", abierto ? "true" : "false");
        b.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      };
      b.addEventListener("click", function () { poner(m.hidden); });
      m.addEventListener("click", function (e) { if (e.target.closest("a")) poner(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) { poner(false); b.focus(); } });
      window.addEventListener("resize", function () { if (window.innerWidth > 860 && !m.hidden) poner(false); });
    }
    var actual = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    $$(".k-nav-l a").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h === actual || (actual.indexOf("/glosario-") === 0 && h === "/glosario") || (document.body.classList.contains("es-articulo") && h === "/enciclopedia")) a.setAttribute("aria-current", "page");
    });
  })();

  (function buscador() {
    var q = $("#buscar-q"), out = $("#buscar-res");
    if (!q || !out) return;
    var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var pintar = function () {
      var v = norm(q.value.trim());
      out.innerHTML = "";
      if (v.length < 2) return;
      var hits = INDICE.filter(function (i) { return norm(i.t + " " + i.k).indexOf(v) !== -1; });
      if (!hits.length) { out.innerHTML = '<p class="bs-vacio">Sin resultados para «' + esc(q.value) + '». Prueba con otra palabra o revisa el listado completo.</p>'; return; }
      out.innerHTML = hits.map(function (i) { return '<a class="bs-hit" href="' + i.u + '"><span>' + esc(i.tipo) + "</span><b>" + esc(i.t) + "</b></a>"; }).join("");
    };
    q.addEventListener("input", pintar);
    var p = new URLSearchParams(location.search).get("q");
    if (p) { q.value = p; pintar(); }
  })();

  (function cookies() {
    var CLAVE = "cd_consentimiento", VERSION = 1, DURACION = 182 * 24 * 60 * 60 * 1000;
    var leer = function () {
      try { var c = JSON.parse(localStorage.getItem(CLAVE)); if (c && c.v === VERSION && c.exp > Date.now()) return c; } catch (e) {}
      return null;
    };
    var guardar = function (an, pu) {
      var c = { v: VERSION, analitica: !!an, publicidad: !!pu, fecha: Date.now(), exp: Date.now() + DURACION };
      try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch (e) {}
      var gtag = function () { window.dataLayer.push(arguments); };
      var ads = c.publicidad ? "granted" : "denied";
      gtag("consent", "update", { analytics_storage: c.analitica ? "granted" : "denied", ad_storage: ads, ad_user_data: ads, ad_personalization: ads });
      window.dataLayer.push({ event: "consent_update", analytics: c.analitica, ads: c.publicidad });
      return c;
    };
    var ICO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1512" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z"></path><circle cx="8.5" cy="12" r=".8" fill="#0B1512"></circle><circle cx="12" cy="16" r=".8" fill="#0B1512"></circle><circle cx="15.5" cy="13" r=".8" fill="#0B1512"></circle></svg>';
    var tabla = function (filas) {
      return '<table class="ck-tab"><thead><tr><th scope="col">Cookie</th><th scope="col">Proveedor</th><th scope="col">Para qué</th><th scope="col">Duración</th></tr></thead><tbody>' +
        filas.map(function (f) { return "<tr><td>" + f[0] + "</td><td>" + f[1] + "</td><td>" + f[2] + "</td><td>" + f[3] + "</td></tr>"; }).join("") + "</tbody></table>";
    };
    var CATS = [
      { k: "nec", n: "Necesarias", d: "Hacen que el sitio funcione: guardar tus preferencias de cookies y proteger el sitio. No se pueden desactivar.", f: [
        ["cd_consentimiento", "Condado Digital (almacenamiento local)", "Recordar tu elección de cookies", "6 meses"],
        ["cd_enciclopedia_leidos", "Condado Digital (almacenamiento local)", "Recordar qué artículos marcaste como leídos en la Enciclopedia", "Hasta que lo borres"],
        ["cd_conde_aviso", "Condado Digital (almacenamiento de sesión)", "No repetir el aviso de El Conde en la misma visita", "Hasta que cierres la pestaña"],
        ["cd_intro", "Condado Digital (almacenamiento de sesión)", "Mostrar la animación de entrada del inicio solo una vez por visita", "Hasta que cierres la pestaña"],
        ["__cf_bm", "Cloudflare", "Distinguir personas de bots y proteger el sitio (solo si se activan sus protecciones)", "30 minutos de inactividad"],
        ["—", "Google Tag Manager", "Cargar las demás herramientas solo según tu elección (no guarda cookies propias)", "—"]] },
      { k: "an", n: "Analítica", d: "Nos dicen cuántas personas visitan el sitio y qué páginas sirven más, de forma agregada. Usamos Google Analytics 4.", f: [
        ["_ga, _ga_&lt;id&gt;", "Google Analytics 4", "Contar visitas y saber qué contenidos se usan", "2 años"]] },
      { k: "ad", n: "Publicidad", d: "Permiten medir si nuestros anuncios funcionan y mostrar anuncios a quien ya visitó el sitio en Google, Meta, TikTok y LinkedIn. También miden los anuncios en ChatGPT.", f: [
        ["_gcl_au", "Google Ads", "Medir conversiones y remarketing", "90 días"],
        ["_fbp", "Meta", "Medir campañas y remarketing en Facebook e Instagram", "Hasta 90 días"],
        ["_ttp, ttclid", "TikTok", "Medir campañas y remarketing en TikTok", "13 meses desde el último uso"],
        ["li_fat_id", "LinkedIn", "Medir campañas y remarketing en LinkedIn", "30 días"],
        ["__oppref, __obref", "OpenAI (píxel de ChatGPT Ads)", "Medir visitas y leads de los anuncios en ChatGPT", "30 días (__oppref) y 365 días (__obref)"]] }
    ];
    var tarjeta = null, over = null, re = null, foco = null, est = { an: false, ad: false };
    var toast = function (t) {
      var v = $(".ck-toast"); if (v) v.remove();
      v = document.createElement("div"); v.className = "ck-toast"; v.setAttribute("role", "status"); v.textContent = t;
      document.body.appendChild(v); setTimeout(function () { if (v.parentNode) v.remove(); }, 3200);
    };
    var reabrir = function () {
      if (re) return;
      re = document.createElement("button"); re.type = "button"; re.className = "ck-re";
      re.innerHTML = ICO.replace('width="24" height="24"', 'width="18" height="18"') + " Preferencias de cookies";
      re.addEventListener("click", abrirPanel);
      document.body.appendChild(re);
      setTimeout(function () { if (re && document.activeElement !== re) { re.remove(); re = null; } }, 9000);
    };
    var cerrarTarjeta = function () { if (tarjeta) { tarjeta.remove(); tarjeta = null; document.dispatchEvent(new CustomEvent("cd:cookies")); } };
    var crearTarjeta = function () {
      tarjeta = document.createElement("section");
      tarjeta.className = "ck-card"; tarjeta.setAttribute("aria-label", "Aviso de cookies");
      tarjeta.innerHTML = '<div style="display:flex;gap:14px;align-items:flex-start"><span class="ck-ico">' + ICO + '</span><div><h2 style="margin:0;font-family:\'Fraunces\',serif;font-size:23px;line-height:1.2">Usamos cookies</h2>' +
        '<p style="margin:8px 0 0;font-size:15px;line-height:1.6;color:#55635B">Usamos las necesarias para que el sitio funcione y, si nos dejas, otras para medir visitas y saber si nuestros anuncios sirven. Tú eliges. <a href="/privacidad#cookies" style="color:#0B1512;font-weight:700">Política de privacidad</a></p></div></div>' +
        '<div class="ck-btns"><button type="button" class="ck-b ol" data-ck="rechazar">Rechazar</button><button type="button" class="ck-b dk" data-ck="aceptar">Aceptar todas</button><button type="button" class="ck-link" data-ck="configurar" aria-haspopup="dialog">Configurar cookies</button></div>';
      document.body.appendChild(tarjeta);
    };
    var pintarTg = function () {
      ["an", "ad"].forEach(function (k) {
        var b = over.querySelector('[data-tg="' + k + '"]'), on = est[k];
        b.className = "ck-tg" + (on ? " on" : ""); b.setAttribute("aria-checked", on ? "true" : "false");
        over.querySelector('[data-st="' + k + '"]').textContent = on ? "Activadas" : "Desactivadas";
      });
    };
    var cerrarPanel = function () {
      if (!over) return;
      over.remove(); over = null;
      document.removeEventListener("keydown", teclaPanel);
      if (foco && document.contains(foco)) foco.focus();
    };
    var teclaPanel = function (e) {
      if (e.key === "Escape") { cerrarPanel(); return; }
      if (e.key !== "Tab" || !over) return;
      var f = $$("button:not([disabled]), a[href], summary", over).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    var abrirPanel = function () {
      if (over) return;
      var c = leer(); est.an = c ? c.analitica : false; est.ad = c ? c.publicidad : false;
      foco = document.activeElement;
      over = document.createElement("div"); over.className = "ck-over";
      over.innerHTML = '<div class="ck-panel" role="dialog" aria-modal="true" aria-labelledby="ck-t">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:8px"><div><p class="pg-kick" style="margin-bottom:8px">Preferencias</p><h2 id="ck-t" style="margin:0;font-family:\'Fraunces\',serif;font-size:32px;line-height:1.1">Configura tus cookies</h2></div><button type="button" data-ck="cerrar" aria-label="Cerrar" style="flex:none;width:44px;height:44px;border-radius:50%;border:1.5px solid #0B1512;background:#FFFFFF;cursor:pointer;font-size:16px;color:#0B1512">✕</button></div>' +
        '<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#55635B">Activa solo lo que quieras. Puedes cambiarlo cuando quieras desde "Configurar cookies" en el pie de página.</p>' +
        CATS.map(function (c) {
          var ctrl = c.k === "nec"
            ? '<button type="button" class="ck-tg lock" role="switch" aria-checked="true" aria-label="Necesarias: siempre activas" disabled></button><span style="font-size:12px;font-weight:700;color:#55635B">Siempre activas</span>'
            : '<button type="button" class="ck-tg" role="switch" aria-checked="false" data-tg="' + c.k + '" aria-label="' + c.n + '"></button><span data-st="' + c.k + '" style="font-size:12px;font-weight:700;color:#55635B"></span>';
          return '<div class="ck-cat"><div class="ck-row"><div style="flex:1"><b style="display:block;font-family:\'Fraunces\',serif;font-size:21px">' + c.n + '</b><span style="font-size:14.5px;line-height:1.55;color:#55635B">' + c.d + '</span></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">' + ctrl + '</div></div><details><summary>Ver cookies (' + c.f.length + ')</summary><div class="ck-tabw">' + tabla(c.f) + '</div></details></div>';
        }).join("") +
        '<div class="ck-btns ck-btns3" style="grid-template-columns:1fr 1fr 1fr;border-top:1.5px solid #E4E0D5;padding-top:20px"><button type="button" class="ck-b ol" data-ck="rechazar">Rechazar todo</button><button type="button" class="ck-b ol" data-ck="guardar">Guardar selección</button><button type="button" class="ck-b dk" data-ck="aceptar">Aceptar todas</button></div></div>';
      over.addEventListener("click", function (e) { if (e.target === over) cerrarPanel(); });
      document.body.appendChild(over);
      pintarTg();
      document.addEventListener("keydown", teclaPanel);
      over.querySelector('[data-ck="cerrar"]').focus();
    };
    var terminar = function (msg) { cerrarTarjeta(); cerrarPanel(); toast(msg); reabrir(); };
    document.addEventListener("click", function (e) {
      var a = e.target.closest(".abrir-cookies");
      if (a) { e.preventDefault(); abrirPanel(); return; }
      var t = e.target.closest("[data-tg]");
      if (t && over) { est[t.getAttribute("data-tg")] = !est[t.getAttribute("data-tg")]; pintarTg(); return; }
      var b = e.target.closest("[data-ck]");
      if (!b) return;
      var acc = b.getAttribute("data-ck");
      if (acc === "aceptar") { guardar(true, true); terminar("Listo: aceptaste todas las cookies."); }
      else if (acc === "rechazar") { guardar(false, false); terminar("Listo: solo usamos las cookies necesarias."); }
      else if (acc === "guardar") { var an = est.an, ad = est.ad; guardar(an, ad); terminar("Guardado: " + (an && ad ? "analítica y publicidad activas." : an ? "solo analítica activa." : ad ? "solo publicidad activa." : "solo las necesarias.")); }
      else if (acc === "configurar") abrirPanel();
      else if (acc === "cerrar") cerrarPanel();
    });
    window.cdCookiesPendiente = function () { return !!tarjeta; };
    if (!leer()) crearTarjeta();
  })();

  (function formulario() {
    var ENDPOINT = "https://formspree.io/f/mvkkjakn";
    var EJ = "Qué vendes, en qué plataformas inviertes y cuánto, más o menos, al mes";
    var SV = {
      "paid-media": ["Paid Media", "Qué vendes, en qué plataformas inviertes y cuánto, más o menos, al mes"],
      "social-media": ["Social Media", "Qué vendes, en qué redes estás hoy y qué quieres lograr con ellas"],
      "mentorias": ["Mentorías", "Qué quieres aprender y si es para ti o para tu equipo"],
      "diseno-web": ["Diseño web", "Qué necesitas (sitio nuevo, landing o rediseño) y si ya tienes dominio"],
      "seo": ["SEO", "Tu sitio web, qué vendes y en qué zona o país quieres que te encuentren"],
      "diagnostico": ["No lo sé, quiero un diagnóstico", "Qué vendes, qué has probado hasta ahora y qué te gustaría mejorar"]
    };
    window.cdServicios = SV;
    var campos = function (pre) {
      var lab = function (t, inp) { return '<label class="k-f">' + t + inp + "</label>"; };
      return '<input type="hidden" name="formulario" value="asesoria"><input type="hidden" name="origen" value="">' +
        '<label class="k-hp" aria-hidden="true">No completar<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>' +
        '<div class="k-two">' + lab("Nombre y apellido", '<input class="k-in" type="text" name="nombre" required autocomplete="name" placeholder="Ej: Camila Rojas">') +
        lab("Nombre de la empresa", '<input class="k-in" type="text" name="empresa" required autocomplete="organization">') + "</div>" +
        '<div class="k-two">' + lab("Correo electrónico", '<input class="k-in" type="email" name="email" required autocomplete="email" placeholder="tu@correo.com">') +
        lab("Teléfono o WhatsApp (opcional)", '<input class="k-in" type="tel" name="telefono" autocomplete="tel" placeholder="+56 9 1234 5678">') + "</div>" +
        '<label class="wa-sw"><input type="checkbox" name="autoriza_whatsapp" value="si"><span class="wa-tg" aria-hidden="true"></span><span><b style="display:block;font-size:14px">Autorizo que me contacten por WhatsApp</b><span style="font-size:13px;font-weight:400;color:#55635B">Si no lo marcas, te escribimos solo por correo.</span></span></label>' +
        lab("¿Qué servicio te interesa?", '<select class="k-in" name="servicio" required><option value="">Elige una opción</option>' +
          Object.keys(SV).map(function (k) { return '<option value="' + k + '">' + SV[k][0] + "</option>"; }).join("") + "</select>") +
        lab("Sitio web o redes (opcional)", '<input class="k-in" type="text" name="sitio" inputmode="url" autocomplete="url" placeholder="https://">') +
        lab("Cuéntanos tu caso", '<textarea class="k-in" name="mensaje" rows="4" required placeholder="' + EJ + '"></textarea>') +
        '<button type="submit" class="k-send">' + (pre || "Enviar") + ' <span aria-hidden="true">→</span></button>' +
        '<p class="k-err" role="alert" hidden></p>' +
        '<p class="k-legal">Al enviar, aceptas que usemos tus datos para responder tu consulta y hacer su seguimiento. El formulario lo procesa Formspree, fuera de Chile. Puedes acceder a tus datos, corregirlos o pedir que los eliminemos escribiendo a hola@condadodigital.cl. Más detalles en la <a href="/privacidad">política de privacidad</a>.</p>';
    };
    window.cdCamposFormulario = campos;
    var ponerServicio = function (form, id) {
      var sel = form.querySelector('[name="servicio"]');
      sel.value = SV[id] ? id : "";
      form.querySelector('[name="mensaje"]').placeholder = SV[id] ? SV[id][1] : EJ;
    };
    var preparar = function (form) {
      if (form.dataset.listo) return;
      form.dataset.listo = "1";
      var iniciado = false;
      var marcar = function (e) {
        if (iniciado || !e.target.matches("input, select, textarea")) return;
        iniciado = true;
        medir("formulario_iniciado", { formulario: "asesoria", motivo: form.servicio.value || "sin-elegir" });
      };
      form.addEventListener("focusin", marcar);
      form.addEventListener("input", marcar);
      form.servicio.addEventListener("change", function () { ponerServicio(form, form.servicio.value); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var err = form.querySelector(".k-err"), btn = form.querySelector('[type="submit"]');
        err.hidden = true;
        if (!form.checkValidity()) { form.reportValidity(); return; }
        form.origen.value = location.pathname;
        var motivo = form.servicio.value || "sin-elegir";
        var txt = btn.innerHTML;
        btn.disabled = true; btn.textContent = "Enviando…";
        fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(); })
          .then(function () {
            var destino = "/gracias" + (form.servicio.value ? "?servicio=" + encodeURIComponent(form.servicio.value) : "");
            var ido = false, ir = function () { if (ido) return; ido = true; location.href = destino; };
            window.dataLayer.push({ event: "generate_lead", formulario: "asesoria", motivo: motivo, autoriza_whatsapp: form.autoriza_whatsapp.checked ? "si" : "no", eventCallback: ir, eventTimeout: 1500 });
            setTimeout(ir, 1700);
          })
          .catch(function () {
            err.textContent = "No se pudo enviar. Inténtalo de nuevo o escríbenos a hola@condadodigital.cl.";
            err.hidden = false; btn.disabled = false; btn.innerHTML = txt;
          });
      });
    };
    $$("form.k-form").forEach(function (f) {
      preparar(f);
      var p = new URLSearchParams(location.search).get("servicio");
      if (p && SV[p]) ponerServicio(f, p);
    });
    var dlg = null, foco = null;
    var crear = function () {
      dlg = document.createElement("dialog");
      dlg.className = "k-dlg"; dlg.setAttribute("aria-labelledby", "k-dlg-t");
      dlg.innerHTML = '<div class="k-dlg-in"><button type="button" class="k-dlg-x" aria-label="Cerrar formulario">×</button>' +
        '<p class="k-kick" style="margin:0 0 8px">Hablemos</p><h2 id="k-dlg-t">Cuéntanos tu proyecto</h2>' +
        '<p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#55635B">Te respondemos en menos de 24 horas.</p>' +
        '<form class="k-form" novalidate>' + campos("Enviar") + "</form></div>";
      document.body.appendChild(dlg);
      preparar(dlg.querySelector("form"));
      dlg.querySelector(".k-dlg-x").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) {
        if (e.target !== dlg) return;
        var r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
      });
      dlg.addEventListener("close", function () { document.documentElement.style.overflow = ""; if (foco && document.contains(foco)) foco.focus(); });
    };
    var abrir = function (servicio, desde) {
      if (typeof HTMLDialogElement !== "function") { location.href = "/contacto" + (servicio ? "?servicio=" + servicio : ""); return; }
      if (!dlg) crear();
      foco = desde || document.activeElement;
      ponerServicio(dlg.querySelector("form"), servicio || "");
      dlg.showModal();
      document.documentElement.style.overflow = "hidden";
      dlg.querySelector('[name="nombre"]').focus();
    };
    window.cdAbrirFormulario = abrir;
    document.addEventListener("click", function (e) {
      var a = e.target.closest(".abrir-contacto");
      if (!a) return;
      e.preventDefault();
      abrir(a.getAttribute("data-servicio") || "", a);
    });
  })();

  if (document.body.classList.contains("es-gracias")) {
    var sv = new URLSearchParams(location.search).get("servicio");
    medir("gracias_vista", { servicio: sv && window.cdServicios && window.cdServicios[sv] ? sv : "sin-elegir" });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-servicio-click]");
    if (t) medir("servicio_click", { servicio: t.getAttribute("data-servicio-click"), ubicacion: t.getAttribute("data-ubicacion") || location.pathname });
  });

  (function compartir() {
    var avisar = function (b, txt) {
      var o = b.getAttribute("data-txt") || b.textContent;
      b.setAttribute("data-txt", o); b.textContent = txt;
      setTimeout(function () { b.textContent = o; }, 2200);
    };
    var copiar = function (b) {
      var url = location.href.split("#")[0];
      var ok = function () { avisar(b, "¡Enlace copiado!"); medir("compartir", { metodo: "copiar_enlace", pagina: location.pathname }); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok, function () { window.prompt("Copia este enlace:", url); });
      else { var i = document.createElement("textarea"); i.value = url; document.body.appendChild(i); i.select(); try { document.execCommand("copy"); ok(); } catch (er) {} i.remove(); }
    };
    document.addEventListener("click", function (e) {
      var s = e.target.closest("[data-compartir]");
      if (s) {
        if (navigator.share) navigator.share({ title: document.title, url: location.href.split("#")[0] }).then(function () { medir("compartir", { metodo: "web_share", pagina: location.pathname }); }, function () {});
        else copiar(s);
        return;
      }
      var c = e.target.closest("[data-copiar]");
      if (c) copiar(c);
    });
  })();

  (function util() {
    var box = $(".ar-fb");
    if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-util]");
      if (!b || box.dataset.hecho) return;
      box.dataset.hecho = "1";
      var si = b.getAttribute("data-util") === "si";
      $$("[data-util]", box).forEach(function (x) { x.disabled = true; x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $(".ar-fb-t", box).textContent = si ? "¡Gracias! Nos alegra que te sirviera." : "Gracias. Escríbenos qué te faltó a hola@condadodigital.cl.";
      medir("articulo_util", { util: si ? "si" : "no", articulo: location.pathname });
    });
  })();

  (function video() {
    // Videos con portada: <button data-video="/img/x.mp4" data-video-titulo="…" data-video-ajuste="contain">
    $$("[data-video]").forEach(function (b) {
      b.addEventListener("click", function () {
        var src = b.getAttribute("data-video");
        var v = document.createElement("video");
        v.src = src;
        v.poster = b.querySelector("img") ? b.querySelector("img").getAttribute("src") : "";
        v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", "");
        v.preload = "auto";
        v.setAttribute("aria-label", b.getAttribute("data-video-titulo") || "Video de Condado Digital: dudas reales de pymes");
        v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:" + (b.getAttribute("data-video-ajuste") || "cover") + ";background:#000";
        v.setAttribute("data-cd-video", "");
        v.addEventListener("play", function () {   // si había otro video sonando, se pausa
          $$("video[data-cd-video]").forEach(function (o) { if (o !== v && !o.paused) o.pause(); });
        });
        b.replaceWith(v);
        medir("video_reproducido", { video: src.split("/").pop().replace(/\.[^.]+$/, "") });
        var p = v.play(); if (p && p.catch) p.catch(function () {});
        v.focus();
      });
    });
  })();

  (function tactil() {
    var sel = "[data-toca]";
    document.addEventListener("click", function (e) {
      var t = e.target.closest(sel);
      if (!t || e.target.closest("a, button:not([data-toca])")) return;
      var on = !t.classList.contains("on");
      $$(sel + ".on").forEach(function (x) { if (x !== t && x.getAttribute("data-toca") === t.getAttribute("data-toca")) { x.classList.remove("on"); x.setAttribute("aria-expanded", "false"); } });
      t.classList.toggle("on", on);
      t.setAttribute("aria-expanded", on ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var t = e.target.closest && e.target.closest(sel);
      if (!t || t !== e.target) return;
      e.preventDefault(); t.click();
    });
  })();

  (function conde() {
    if (document.body.classList.contains("sin-conde")) return;
    var URL_CONDE = "/conde.js?v=20261216a", CLAVE = "cd_conde_aviso";
    var visto = function () { try { return sessionStorage.getItem(CLAVE); } catch (e) { return "1"; } };
    var btn, hint, ping, mod = null, cargando = null;
    var quitarAviso = function () { if (hint) { hint.remove(); hint = null; } if (ping) { ping.remove(); ping = null; } try { sessionStorage.setItem(CLAVE, "1"); } catch (e) {} };
    var cargar = function () {
      if (!cargando) cargando = import(URL_CONDE).then(function (m) {
        mod = m.iniciar({ boton: btn, medir: medir, abrirFormulario: function (s) { window.cdAbrirFormulario(s || ""); } });
        return mod;
      }).catch(function () { cargando = null; location.href = "/glosario"; });
      return cargando;
    };
    var crear = function () {
      btn = document.createElement("button");
      btn.type = "button"; btn.className = "ec-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Abrir El Conde, asistente de Condado Digital");
      btn.innerHTML = '<img src="/img/conde/conde-frente-cabeza.webp" alt="" width="135" height="143" decoding="async">';
      if (!visto()) {
        hint = document.createElement("span"); hint.className = "ec-hint"; hint.setAttribute("aria-hidden", "true"); hint.textContent = "¿Te ayudo?";
        ping = document.createElement("span"); ping.className = "ec-ping"; ping.setAttribute("aria-hidden", "true");
        document.body.appendChild(hint); document.body.appendChild(ping);
        setTimeout(function () { if (hint) { hint.remove(); hint = null; } }, 9000);
      }
      document.body.appendChild(btn);
      btn.addEventListener("click", function () { quitarAviso(); cargar().then(function (m) { if (m) m.alternar(); }); });
      ["pointerenter", "focus", "touchstart"].forEach(function (t) { btn.addEventListener(t, function () { var l = document.createElement("link"); l.rel = "modulepreload"; l.href = URL_CONDE; document.head.appendChild(l); }, { once: true, passive: true }); });
      var mover = function () { document.body.classList.toggle("ck-pendiente", !!(window.cdCookiesPendiente && window.cdCookiesPendiente())); };
      mover(); document.addEventListener("cd:cookies", mover);
    };
    var despues = function () { setTimeout(function () { (window.requestIdleCallback || setTimeout)(crear, { timeout: 2500 }); }, 600); };
    if (document.readyState === "complete") despues(); else window.addEventListener("load", despues, { once: true });
  })();
})();
