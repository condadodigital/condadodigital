// Auditoría de clics de condadodigital.cl. Verificación obligatoria antes de cada publicación.
//
// Uso (desde la raíz del repositorio):
//   cd scripts && npm install && cd ..      # solo la primera vez; instala playwright-core (no descarga navegadores)
//   node scripts/auditar-enlaces.mjs        # sirve public/ con las reglas de Cloudflare Pages
//   node scripts/auditar-enlaces.mjs --base https://<rama>.condadodigital.pages.dev
//   Opciones: --solo /ruta,/otra   --hilos 4   --chrome <ruta al ejecutable de Chrome>
//
// En cada página, a 1440 px y a 390 px (táctil; en 390 px también los enlaces del menú móvil):
//   a) clic real en cada enlace visible; un listener en window (fase de burbuja, corre después de los de
//      document) anota si quedó cancelado y luego lo cancela para no salir de la página;
//   b) ERROR si el clic quedó cancelado, salvo lo que abre algo a propósito, que se verifica:
//      .abrir-contacto (modal), .abrir-cookies (preferencias), [data-copiar]/[data-compartir],
//      [data-ir-calc] (cambia la calculadora), las tarjetas [data-calc] de #calc en /calculadoras (abren la
//      ventana flotante de la calculadora: se verifica que abra la correcta y se cierra con Esc),
//      «Cambiar» del simulador de Meta ([data-go-set], cambia el nivel), pestañas de letra del glosario (filtran) y tarjetas de la Enciclopedia en pantalla táctil
//      (el primer toque la destapa y el segundo debe navegar);
//   c) que nada tape el enlace (elementFromPoint en su centro), con el banner de cookies cerrado y abierto;
//   d) que cada href interno responda 200 y que cada #ancla exista (o que el JS abra su pestaña o, en /enciclopedia, active ese filtro);
//   e) que botones, pestañas, sliders, campos y selectores de #contenido hagan algo;
//   f) errores de consola y desborde horizontal a 390 px.
//   g) la ventana de calculadoras de /calculadoras (probarVentanaCalc), a 1440 y 390 px: cada una de las 20
//      tarjetas abre su calculadora (role="dialog", aria-modal, URL #<x>, foco dentro y atrapado con Tab),
//      se cierra con la X, clic fuera (1440), Esc y atrás (el foco vuelve a la tarjeta y se quita el #),
//      /calculadoras#<x> la abre directo, nada desborda, «Ver la guía completa de <nombre>» mide al menos 44 px
//      y su clic lleva a /calculadoras/<x> (navegación real) y mide gadget_cta_click con cta "ver_guia".
// Escribe scripts/reporte-enlaces.md y .json y sale con código 1 si hay errores.

import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.resolve(DIR, '../public');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const CHROME = arg('--chrome', process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const HILOS = Number(arg('--hilos', 4));
const SOLO = arg('--solo', '');
let BASE = (arg('--base', '') || '').replace(/\/$/, '');

// ---------- servidor local con las reglas de Cloudflare Pages ----------
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
const REDIR = fs.existsSync(path.join(PUBLIC, '_redirects')) ? fs.readFileSync(path.join(PUBLIC, '_redirects'), 'utf8').split('\n')
  .map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => { const [de, a, c] = l.split(/\s+/); return { de, a, c: +(c || 302) }; }) : [];
const esArchivo = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
function resolver(ruta) {
  for (const r of REDIR) {   // _redirects va antes que los archivos estáticos
    const re = new RegExp('^' + r.de.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/:([a-z]+)/g, '(?<$1>[^/]+)').replace(/\*/g, '(?<splat>.*)') + '$');
    const m = ruta.match(re);
    if (m) return { redir: r.a.replace(/:([a-z]+)/g, (_, k) => (m.groups || {})[k] || ''), c: r.c };
  }
  if (ruta.endsWith('.html')) return { redir: ruta.replace(/(\/index)?\.html$/, '') || '/', c: 308 };
  if (ruta.length > 1 && ruta.endsWith('/')) {
    if (esArchivo(path.join(PUBLIC, ruta, 'index.html'))) return { file: path.join(PUBLIC, ruta, 'index.html') };
    return { redir: ruta.slice(0, -1), c: 308 };
  }
  const f = path.join(PUBLIC, ruta);
  if (!f.startsWith(PUBLIC)) return { file: null };
  if (ruta === '/') return { file: path.join(PUBLIC, 'index.html') };
  if (esArchivo(f)) return { file: f };
  if (esArchivo(f + '.html')) return { file: f + '.html' };
  if (esArchivo(path.join(f, 'index.html'))) return { redir: ruta + '/', c: 308 };
  return { file: null };
}
const servidor = () => new Promise(ok => {
  const s = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x'); let ruta;
    try { ruta = decodeURIComponent(u.pathname); } catch { res.writeHead(400).end(); return; }
    const r = resolver(ruta);
    if (r.redir) { res.writeHead(r.c, { Location: r.redir + u.search }).end(); return; }
    if (!r.file) { res.writeHead(404, { 'Content-Type': TIPOS['.html'] }); res.end(fs.readFileSync(path.join(PUBLIC, '404.html'))); return; }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(r.file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(r.file));
  });
  s.listen(0, '127.0.0.1', () => ok(s));
});

// ---------- páginas ----------
function listaUrls() {
  if (SOLO) return SOLO.split(',').map(s => s.trim());
  const sm = fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
  const set = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname));
  set.add('/calculadoras'); set.add('/calculadoras/guardados');
  for (const f of fs.readdirSync(path.join(PUBLIC, 'calculadoras'))) if (f.endsWith('.html')) set.add('/calculadoras/' + f.slice(0, -5));
  for (const f of fs.readdirSync(PUBLIC)) {   // páginas de Condado Gadgets: llevan data-gadget en el <body>
    if (f.endsWith('.html') && /<body[^>]*data-gadget=/.test(fs.readFileSync(path.join(PUBLIC, f), 'utf8'))) set.add('/' + f.slice(0, -5));
  }
  return [...set].sort();
}

// ---------- utilidades ----------
const errores = [], avisos = [];
const err = (pagina, vp, enlace, tipo) => errores.push({ pagina, vp, enlace, tipo });
const aviso = (pagina, vp, enlace, tipo) => avisos.push({ pagina, vp, enlace, tipo });
const espera = ms => new Promise(r => setTimeout(r, ms));
const CONSENT = JSON.stringify({ v: 1, analitica: false, publicidad: false, fecha: 0, exp: 4102444800000 });

// Se inyecta en cada página antes que sus scripts
function instalar() {
  window.__clics = [];
  window.__real = h => !!h && h.trim() !== '#' && !/^(javascript:|mailto:|tel:|sms:)/i.test(h.trim());
  window.addEventListener('click', e => {   // window, fase de burbuja: corre después de los listeners de document
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.__real(a.getAttribute('href'))) return;
    window.__clics.push({ id: a.getAttribute('data-aud'), prev: e.defaultPrevented });
    e.preventDefault();
  }, false);
  window.__acc = 0;   // llamadas a compartir/copiar: en headless no muestran nada visible
  if (navigator.share) navigator.share = () => { window.__acc++; return Promise.resolve(); };
  if (navigator.clipboard) { const w = navigator.clipboard.writeText.bind(navigator.clipboard); navigator.clipboard.writeText = s => { window.__acc++; return w(s).catch(() => {}); }; }
  const ex = document.execCommand.bind(document); document.execCommand = (c, ...r) => { if (c === 'copy') window.__acc++; return ex(c, ...r); };
  window.__mut = 0;
  const obs = new MutationObserver(l => { for (const m of l) if (!(m.target.closest && m.target.closest('[data-aud-ign]'))) window.__mut++; });
  const ini = () => obs.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
  if (document.documentElement) ini(); else document.addEventListener('readystatechange', ini, { once: true });
}

async function abrir(ctx, url, cookies) {
  const p = await ctx.newPage();
  p.__errs = [];
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR_/.test(m.text())) p.__errs.push(m.text()); });
  p.on('pageerror', e => p.__errs.push('pageerror: ' + e.message));
  p.on('response', r => { if (r.url().startsWith(BASE) && r.status() >= 400) p.__errs.push(`HTTP ${r.status()} ${r.url().replace(BASE, '')}`); });
  p.on('dialog', d => d.dismiss().catch(() => {}));
  await p.addInitScript(([c, consent]) => { try { if (c === 'cerrado') localStorage.setItem('cd_consentimiento', consent); else localStorage.removeItem('cd_consentimiento'); } catch {} }, [cookies, CONSENT]);
  await p.addInitScript(instalar);
  await p.goto(BASE + url, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts && document.fonts.ready);
  await espera(250);
  p.__tactil = !!(ctx.__tactil);
  return p;
}

// Marca los enlaces reales visibles (fuera o dentro del menú móvil)
const enlacesVisibles = (p, enMenu) => p.evaluate(enMenu => {
  const menu = document.getElementById('k-menu-movil');
  const out = [];
  document.querySelectorAll('a[href]').forEach((a, i) => {
    if (!window.__real(a.getAttribute('href'))) return;
    if (!!(menu && menu.contains(a)) !== enMenu) return;
    if (a.closest('.ck-card, .ck-over, dialog')) return;   // el banner y los modales no son parte de la página
    if (!a.hasAttribute('data-aud')) a.setAttribute('data-aud', 'a' + i);
    const r = a.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || !a.checkVisibility({ visibilityProperty: true })) return;
    out.push({ id: a.getAttribute('data-aud'), href: a.getAttribute('href'), texto: (a.textContent || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 60) });
  });
  return out;
}, enMenu);

// Centra el elemento, espera sus animaciones de entrada y dice qué hay en su centro. Si el centro está
// tapado busca otro punto del mismo elemento que reciba el clic (tarjetas que se solapan a propósito).
const centro = (p, sel) => p.evaluate(async ([sel, tactil]) => {
  const a = document.querySelector(sel); if (!a) return { no: 'desapareció' };
  if (!a.checkVisibility({ visibilityProperty: true })) return { no: 'oculto' };
  a.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const anims = [];
  for (let e = a; e; e = e.parentElement) for (const an of e.getAnimations()) {
    const t = an.effect && an.effect.getComputedTiming();
    if (t && t.iterations !== Infinity && an.playState === 'running') anims.push(an.finished.catch(() => {}));
  }
  if (anims.length) await Promise.race([Promise.all(anims), new Promise(r => setTimeout(r, 2000))]);
  if (!a.checkVisibility({ opacityProperty: true })) return { no: 'transparente' };   // paneles que se abren con hover
  const dentro = r => r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  let rs = [...a.getClientRects()].filter(r => r.width > 0 && r.height > 0);
  if (rs.length && !rs.some(dentro) && !tactil) { window.__enfocado = true; a.focus({ preventScroll: true }); rs = [...a.getClientRects()].filter(r => r.width > 0 && r.height > 0); }  // «Saltar al contenido»
  if (!rs.length || !rs.some(dentro)) return { no: 'fuera de pantalla' };
  let clip = { l: 0, t: 0, r: innerWidth, b: innerHeight };   // recorte de contenedores con overflow
  for (let e = a.parentElement; e && e !== document.body; e = e.parentElement) {
    const s = getComputedStyle(e);
    if (s.overflowX !== 'visible' || s.overflowY !== 'visible') { const q = e.getBoundingClientRect(); clip = { l: Math.max(clip.l, q.left), t: Math.max(clip.t, q.top), r: Math.min(clip.r, q.right), b: Math.min(clip.b, q.bottom) }; }
    if (s.position === 'fixed') break;
  }
  const vis = rs.map(r => ({ l: Math.max(r.left, clip.l), t: Math.max(r.top, clip.t), r: Math.min(r.right, clip.r), b: Math.min(r.bottom, clip.b) })).filter(r => r.r - r.l >= 1 && r.b - r.t >= 1);
  if (!vis.length) return { no: 'recortado' };
  const desc = e => !e ? 'nada' : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const quien = (x, y) => { const h = document.elementFromPoint(x, y); return h && (h === a || a.contains(h)) ? null : (h && h.closest('.ck-card') ? 'banner' : desc(h && (h.closest('a,button,[class]') || h))); };
  const r = vis[0], x = (r.l + r.r) / 2, y = (r.t + r.b) / 2;
  const tapa = quien(x, y);
  if (!tapa) return { x, y };
  for (const v of vis) for (let i = 1; i < 6; i++) for (let k = 1; k < 6; k++) {
    const px = v.l + (v.r - v.l) * i / 6, py = v.t + (v.b - v.t) * k / 6;
    if (!quien(px, py)) return { x: px, y: py, parcial: tapa };
  }
  return { x, y, tapa };
}, [sel, !!p.__tactil]);
// Enlaces en el reverso de una tarjeta que se voltea (.pg-term del glosario): primero se voltea con un clic real
async function voltear(p, sel, mob) {
  const tarjeta = await p.evaluate(sel => { const a = document.querySelector(sel); const t = a && a.closest('.pg-term[aria-expanded="false"]'); if (!t || !a.closest('.pg-tb')) return null; t.setAttribute('data-aud-v', ''); return true; }, sel);
  if (!tarjeta) return;
  const c = await centro(p, '[data-aud-v]');
  if (!c.no && !c.tapa) { if (mob) await p.touchscreen.tap(c.x, c.y); else await p.mouse.click(c.x, c.y); await espera(800); }
  await p.evaluate(() => document.querySelectorAll('[data-aud-v]').forEach(e => e.removeAttribute('data-aud-v')));
}
async function centroEstable(p, sel) {   // reintenta si está tapado o transparente (animaciones, transiciones)
  let c = await centro(p, sel);
  for (let i = 0; i < 2 && (c.no === 'transparente' || c.tapa); i++) { await espera(700); c = await centro(p, sel); }
  return c;
}

// Qué excepción es un enlace (o null si es un enlace normal)
const tipoExcepcion = (p, id) => p.evaluate(id => {
  const a = document.querySelector(`[data-aud="${id}"]`);
  if (a.closest('.abrir-contacto')) return 'contacto';
  if (a.closest('.abrir-cookies')) return 'cookies';
  if (a.closest('[data-copiar], [data-compartir]')) return 'copiar';
  if (a.closest('[data-ir-calc]')) return 'calc';
  if (location.pathname === '/calculadoras' && a.closest('#calc [data-calc]')) return 'calc';
  if (a.closest('[data-go-set]')) return 'nivel';   // simulador de Meta: «Cambiar» pasa al nivel de conjunto sin recargar
  if (a.matches('.gt-tab[data-letra]')) return 'letra';
  if (a.closest('.ef') && matchMedia('(hover: none)').matches) return 'tarjeta';
  return null;
}, id);
const estado = p => p.evaluate(() => ({
  dlg: !!document.querySelector('dialog[open]'), ck: !!document.querySelector('.ck-over'),
  calc: (document.querySelector('.tl-h') || {}).textContent || '', mut: window.__mut,
  sim: ((document.querySelector('#contenido') || document.body).innerText || '').length + ':' + ((document.querySelector('#contenido') || document.body).innerText || '').slice(0, 4000), hash: location.hash,
  url: location.href, dl: (window.dataLayer || []).length, acc: window.__acc }));

async function tocar(p, mob, x, y) { if (mob) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await espera(40); await desenfocar(p); }
const desenfocar = p => p.evaluate(() => { if (window.__enfocado) { window.__enfocado = false; document.activeElement && document.activeElement.blur(); } }).catch(() => {});

// a), b), c) con el banner cerrado, y f)
async function probarEnlaces(ctx, url, vp, mob) {
  let p = await abrir(ctx, url, 'cerrado');
  const sinHash = u => u.split('#')[0];
  const base = sinHash(p.url());
  const abrirMenu = async () => {
    if (await p.evaluate(() => { const m = document.getElementById('k-menu-movil'); return !!m && m.checkVisibility(); })) return true;
    const c = await centroEstable(p, '.k-burger');
    if (c.no || c.tapa) { err(url, vp, 'botón del menú móvil', 'no se puede tocar' + (c.tapa ? ` (tapado por ${c.tapa})` : '')); return false; }
    await tocar(p, mob, c.x, c.y); await espera(350);
    const v = await p.evaluate(() => document.getElementById('k-menu-movil').checkVisibility());
    if (!v) err(url, vp, 'botón del menú móvil', 'no abre el menú');
    return v;
  };
  const recargar = async enMenu => { await p.close(); p = await abrir(ctx, url, 'cerrado'); if (enMenu) await abrirMenu(); await enlacesVisibles(p, enMenu); };
  for (const enMenu of mob ? [false, true] : [false]) {
    if (enMenu && !(await abrirMenu())) continue;
    const links = await enlacesVisibles(p, enMenu);
    for (const l of links) {
      const nom = `${l.texto || '(sin texto)'} → ${l.href}`;
      if (enMenu && !(await abrirMenu())) break;
      const sel = `[data-aud="${l.id}"]`;
      await voltear(p, sel, mob);
      const c = await centroEstable(p, sel);
      if (c.no) continue;                                   // otro clic lo ocultó (filtros, pestañas) o no se ve
      if (c.tapa) { err(url, vp, nom, `tapado por ${c.tapa}`); continue; }
      if (c.parcial) aviso(url, vp, nom, `el centro lo tapa ${c.parcial}, pero el resto del enlace recibe el clic`);
      const exc = await tipoExcepcion(p, l.id);
      const antes = await estado(p);
      const n0 = await p.evaluate(() => window.__clics.length);
      await tocar(p, mob, c.x, c.y);
      if (exc) await espera(350);
      if (sinHash(p.url()) !== base) { err(url, vp, nom, 'navegó sin pasar por window (stopPropagation)'); await recargar(enMenu); continue; }
      const r = await p.evaluate(([n0, id]) => window.__clics.slice(n0).find(x => x.id === id), [n0, l.id]);
      let r2 = r;
      if (!r2) {                                            // reintento: animaciones o cambios de layout entre medir y tocar
        await espera(600); const c2 = await centroEstable(p, sel); const n2 = await p.evaluate(() => window.__clics.length);
        if (!c2.no && !c2.tapa) { await tocar(p, mob, c2.x, c2.y); r2 = await p.evaluate(([n2, id]) => window.__clics.slice(n2).find(x => x.id === id), [n2, l.id]); }
      }
      if (!r2) { err(url, vp, nom, 'el clic no llegó al enlace'); continue; }
      if (!exc) { if (r2.prev) err(url, vp, nom, 'clic cancelado (preventDefault)'); continue; }
      if (!r2.prev) continue;                                // la excepción no canceló el clic: navega como un enlace normal
      const d = await estado(p);
      if (exc === 'contacto' && !d.dlg) err(url, vp, nom, 'no abrió el formulario de contacto');
      if (exc === 'cookies' && !d.ck) err(url, vp, nom, 'no abrió las preferencias de cookies');
      if (exc === 'copiar' && !(d.mut > antes.mut || d.dl > antes.dl || d.acc > antes.acc)) err(url, vp, nom, 'no copió ni compartió');
      if (exc === 'calc' && d.calc === antes.calc && d.hash === antes.hash) err(url, vp, nom, 'no cambió la calculadora');
      if (exc === 'calc' && d.dlg) {                        // /calculadoras: la tarjeta abre la ventana flotante
        const ok = await p.evaluate(id => { const a = document.querySelector(`[data-aud="${id}"]`), s = a.getAttribute('data-calc'), v = document.querySelector('#calc-dlg[open]');
          return !!v && location.hash === '#' + s && v.querySelector('.tl-guia').getAttribute('href') === '/calculadoras/' + s; }, l.id);
        if (!ok) err(url, vp, nom, 'no abrió la ventana de su calculadora');
        await p.keyboard.press('Escape'); await espera(250);
        if (await p.evaluate(() => !!document.querySelector('#calc-dlg[open]') || !!location.hash)) err(url, vp, nom, 'Esc no cerró la ventana de la calculadora');
        else continue;
      }
      if (exc === 'nivel' && d.sim === antes.sim) err(url, vp, nom, 'no cambió el nivel del simulador');
      if (exc === 'letra') {
        const ok = await p.evaluate(id => { const a = document.querySelector(`[data-aud="${id}"]`); return a.classList.contains('on') && location.hash === a.getAttribute('href'); }, l.id);
        if (!ok) err(url, vp, nom, 'la pestaña de letra no filtró');
      }
      if (exc === 'tarjeta') {                              // primer toque: destapa; segundo: debe navegar
        const ok1 = await p.evaluate(id => !!document.querySelector(`[data-aud="${id}"]`).closest('.ef.on'), l.id);
        const c2 = await centro(p, sel);
        const n1 = await p.evaluate(() => window.__clics.length);
        if (!c2.no && !c2.tapa) await tocar(p, mob, c2.x, c2.y);
        const r2 = await p.evaluate(([n1, id]) => window.__clics.slice(n1).find(x => x.id === id), [n1, l.id]);
        if (!ok1) err(url, vp, nom, 'el primer toque no destapó la tarjeta');
        else if (!r2 || r2.prev) err(url, vp, nom, 'el segundo toque no navega');
      }
      if (d.dlg || d.ck) await recargar(enMenu);
    }
  }
  if (mob) { const ow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (ow > 0) err(url, vp, '(página)', `desborde horizontal de ${ow}px`); }
  for (const e of new Set(p.__errs)) err(url, vp, '(consola)', e.slice(0, 160));
  await p.close();
}

// c) con el banner de cookies abierto: solo es error lo que tape un enlace y no sea el propio banner
async function probarConBanner(ctx, url, vp, mob) {
  const p = await abrir(ctx, url, 'abierto');
  if (!(await p.evaluate(() => !!document.querySelector('.ck-card')))) err(url, vp, '(banner de cookies)', 'no aparece sin consentimiento guardado');
  for (const l of await enlacesVisibles(p, false)) {
    const sel = `[data-aud="${l.id}"]`;
    await voltear(p, sel, mob);
    let c = await centro(p, sel);
    if (!c.no && c.tapa && c.tapa !== 'banner') c = await centroEstable(p, sel);
    await desenfocar(p);
    if (!c.no && c.tapa && c.tapa !== 'banner') err(url, vp, `${l.texto} → ${l.href}`, `con el banner abierto, tapado por ${c.tapa}`);
  }
  const propios = await p.evaluate(() => [...document.querySelectorAll('.ck-card a, .ck-card button')].map((b, i) => { b.setAttribute('data-aud-ck', i); return [i, b.textContent.trim()]; }));
  for (const [i, t] of propios) { const c = await centro(p, `[data-aud-ck="${i}"]`); if (!c.no && c.tapa) err(url, vp, `banner: «${t}»`, `tapado por ${c.tapa}`); }
  await p.close();
}

// e) botones sin href, pestañas, sliders, campos y selectores dentro de #contenido
async function probarControles(ctx, url, vp, mob) {
  let p = await abrir(ctx, url, 'cerrado');
  const base = p.url().split('#')[0];
  const marcar = () => p.evaluate(() => {
    const out = [];
    document.querySelectorAll('#contenido button, #contenido [role=tab], #contenido input, #contenido select, #contenido textarea').forEach((b, i) => {
      if (b.closest('.ck-card, dialog, .gx-cv') || b.matches('input[type=hidden], input[type=file]')) return;
      b.setAttribute('data-aud-b', i);
      if (!b.checkVisibility({ visibilityProperty: true }) || b.disabled) return;
      out.push({ i, tipo: b.tagName === 'INPUT' ? 'input:' + b.type : b.tagName.toLowerCase(), texto: (b.textContent || b.getAttribute('aria-label') || b.name || b.id || '').replace(/\s+/g, ' ').trim().slice(0, 50) });
    });
    return out;
  });
  for (const b of await marcar()) {
    const sel = `[data-aud-b="${b.i}"]`, nom = `${b.tipo} «${b.texto}»`;
    const c = await centroEstable(p, sel);
    if (c.no) continue;
    if (c.tapa) { err(url, vp, nom, `tapado por ${c.tapa}`); continue; }
    if (await p.evaluate(sel => { const e = document.querySelector(sel); return !e || e.disabled; }, sel)) continue;   // p. ej. «No» tras votar «Sí»
    const val0 = await p.evaluate(sel => document.querySelector(sel).value, sel);
    const enForm = await p.evaluate(sel => !!document.querySelector(sel).closest('form'), sel);
    const activo = await p.evaluate(sel => { const e = document.querySelector(sel); return ['aria-pressed', 'aria-selected', 'aria-checked', 'aria-current'].some(k => e.getAttribute(k) === 'true'); }, sel);
    const antes = await estado(p);
    await p.evaluate(sel => { const e = document.querySelector(sel); e && e.setAttribute('data-aud-ign', ''); }, sel);   // su propio value/foco no cuenta
    if (b.tipo === 'input:range') { await p.focus(sel); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowRight']) await p.keyboard.press(k); }
    else if (/^input:(month|date|week|time|datetime-local|color)$/.test(b.tipo)) { const v = { month: '2027-03', date: '2027-03-15', week: '2027-W11', time: '10:30', 'datetime-local': '2027-03-15T10:30', color: '#1e6b47' }[b.tipo.slice(6)]; await p.fill(sel, v); await p.keyboard.press('Tab'); }
    else if (/^input:(text|number|email|url|search|tel)$/.test(b.tipo) || b.tipo === 'textarea') { await tocar(p, mob, c.x, c.y); await p.keyboard.press('End'); await p.keyboard.type('7'); await p.keyboard.press('Tab'); }
    else if (b.tipo === 'select') { const v = await p.evaluate(sel => { const s = document.querySelector(sel); return s.options[(s.selectedIndex + 1) % s.options.length].value; }, sel); await p.selectOption(sel, v); }
    else await tocar(p, mob, c.x, c.y);
    await espera(350);
    let d = await estado(p).catch(() => null);
    if (!d || !d.url.startsWith(base)) { await p.close(); p = await abrir(ctx, url, 'cerrado'); await marcar(); continue; }   // navegó (p. ej. «Siguiente»)
    const cambio = d => d.mut > antes.mut || d.dl > antes.dl || d.acc > antes.acc || d.dlg || d.ck || d.url !== antes.url;
    if (!cambio(d)) { await espera(800); d = (await estado(p).catch(() => null)) || d; }
    const val1 = await p.evaluate(sel => (document.querySelector(sel) || {}).value, sel);
    const hizo = cambio(d) || (enForm && val1 !== val0);   // en un formulario basta con que el campo acepte el valor
    if (!hizo && !activo) err(url, vp, nom, 'el control no hizo nada (sin cambios en la página ni eventos)');
    await p.evaluate(sel => { const e = document.querySelector(sel); e && e.removeAttribute('data-aud-ign'); }, sel);
    if (d.dlg || d.ck) { await p.close(); p = await abrir(ctx, url, 'cerrado'); await marcar(); }
  }
  for (const e of new Set(p.__errs)) err(url, vp, '(consola, controles)', e.slice(0, 160));
  await p.close();
}

// d) destinos internos: 200 y anclas
async function probarDestinos(ctx, urls) {
  const p = await abrir(ctx, urls[0], 'cerrado');
  const todos = new Map();
  const propios = new Set([new URL(BASE).origin, 'https://www.condadodigital.cl', 'https://condadodigital.cl']);
  for (const u of urls) {
    await p.goto(BASE + u, { waitUntil: 'domcontentloaded' });
    const hs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => window.__real(h)).map(h => new URL(h, location.href).href));
    for (const h of hs) {
      const x = new URL(h); if (!propios.has(x.origin)) continue;
      const loc = BASE + x.pathname + x.search + x.hash;
      if (!todos.has(loc)) todos.set(loc, new Set()); todos.get(loc).add(u);
    }
  }
  const estados = new Map();
  const sinFrag = [...new Set([...todos.keys()].map(l => l.split('#')[0]))];
  await Promise.all(Array.from({ length: 8 }, async () => { while (sinFrag.length) { const l = sinFrag.shift(); try { estados.set(l, (await fetch(l, { redirect: 'follow' })).status); } catch { estados.set(l, 'sin respuesta'); } } }));
  for (const [loc, pags] of todos) {
    const sin = loc.split('#')[0], frag = loc.includes('#') ? decodeURIComponent(loc.split('#')[1]) : '';
    const desde = [...pags].slice(0, 3).join(', ') + (pags.size > 3 ? ` y ${pags.size - 3} más` : '');
    if (estados.get(sin) !== 200) { err(desde, '-', loc.replace(BASE, ''), `responde ${estados.get(sin)}`); continue; }
    if (!frag) continue;
    await p.goto(sin, { waitUntil: 'load' }); await espera(80);
    if (await p.evaluate(f => !!(document.getElementById(f) || document.getElementsByName(f).length), frag)) continue;
    await p.goto(loc, { waitUntil: 'load' }); await espera(500);   // anclas que el JS traduce a una pestaña
    const ok = await p.evaluate(f => {
      if (document.getElementById(f)) return true;
      if ([...document.querySelectorAll('[aria-selected="true"]')].some(t => [t.dataset.t, t.id, t.getAttribute('aria-controls')].includes(f))) return true;
      const slug = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if ([...document.querySelectorAll('.pg-chip[data-cat][aria-pressed="true"]')].some(t => slug(t.dataset.cat) === f)) return true;   // filtro por hash de /enciclopedia
      const lista = [...document.querySelectorAll('[role=tablist]')].find(l => { const t = l.getBoundingClientRect().top; return l.querySelector('[aria-selected="true"]') && t > -8 && t < 200; });
      return !!lista && scrollY > 0;
    }, frag);
    if (!ok) err(desde, '-', loc.replace(BASE, ''), `ancla #${frag} inexistente`);
  }
  await p.close();
  return todos.size;
}

// g) Ventana flotante de /calculadoras: abrir y cerrar las 20 calculadoras y seguir «Ver la guía completa»
async function probarVentanaCalc(ctx, vp, mob) {
  const U = '/calculadoras';
  let p = await abrir(ctx, U, 'cerrado');
  const tarjetas = await p.evaluate(() => [...document.querySelectorAll('#calc [data-calc]')].map(a => [a.getAttribute('data-calc'), a.querySelector('b').textContent.trim(), a.getAttribute('href')]));
  if (tarjetas.length !== 20) err(U, vp, '(ventana)', `hay ${tarjetas.length} tarjetas y no 20`);
  const metodos = mob ? ['x', 'esc', 'atras'] : ['x', 'fuera', 'esc', 'atras'];
  const estadoV = s => p.evaluate(s => {
    const v = document.querySelector('#calc-dlg'), g = v && v.querySelector('.tl-guia'), act = document.activeElement;
    return v ? { open: v.open, role: v.getAttribute('role'), modal: v.getAttribute('aria-modal'), hash: location.hash, path: location.pathname,
      titulo: (v.querySelector('.tl-h') || {}).textContent || '', guia: g && g.getAttribute('href'), gtxt: g && g.textContent, galto: g ? g.offsetHeight : 0,
      dentro: v.contains(act), tarjeta: act && act.getAttribute('data-calc') === s, desb: v.open && (v.scrollWidth > v.clientWidth + 1 || document.documentElement.scrollWidth > innerWidth),
      ov: document.documentElement.style.overflow } : null; }, s);
  let k = 0;
  for (const [s, nom, href] of tarjetas) {
    const tag = `ventana ${nom}`;
    if (href !== '/calculadoras/' + s) err(U, vp, tag, `la tarjeta lleva a ${href} y no a /calculadoras/${s}`);
    const m = metodos[k++ % metodos.length];
    const card = p.locator(`#calc [data-calc="${s}"]`);
    await card.scrollIntoViewIfNeeded();
    if (mob) await card.tap(); else await card.click();
    await espera(450);
    const a = await estadoV(s);
    if (!a || !a.open) { err(U, vp, tag, 'la tarjeta no abrió la ventana'); await p.close(); p = await abrir(ctx, U, 'cerrado'); continue; }
    if (a.role !== 'dialog' || a.modal !== 'true') err(U, vp, tag, 'falta role="dialog" o aria-modal="true"');
    if (a.hash !== '#' + s) err(U, vp, tag, `la URL queda en ${a.hash || '(sin #)'} y no en #${s}`);
    if (!a.titulo.startsWith(nom)) err(U, vp, tag, `abrió «${a.titulo}»`);
    if (a.guia !== '/calculadoras/' + s) err(U, vp, tag, `«Ver la guía completa» lleva a ${a.guia}`);
    if (a.gtxt !== `Ver la guía completa de ${nom} →`) err(U, vp, tag, `el enlace de la guía dice «${a.gtxt}»`);
    if (a.galto < 44) err(U, vp, tag, `el enlace de la guía mide ${a.galto}px de alto (mínimo 44)`);
    if (!a.dentro) err(U, vp, tag, 'el foco no quedó dentro de la ventana');
    if (a.desb) err(U, vp, tag, 'la ventana desborda');
    if (a.ov !== 'hidden') err(U, vp, tag, 'la página de fondo no queda bloqueada');
    for (let i = 0; i < 30; i++) await p.keyboard.press('Tab');
    if (!(await p.evaluate(() => document.querySelector('#calc-dlg').contains(document.activeElement)))) err(U, vp, tag, 'el foco se escapa de la ventana con Tab');
    if (m === 'x') { const x = p.locator('#calc-dlg .cl-x'); if (mob) await x.tap(); else await x.click(); }
    if (m === 'fuera') await p.mouse.click(6, 450);
    if (m === 'esc') await p.keyboard.press('Escape');
    if (m === 'atras') await p.goBack();
    await espera(300);
    const b = await estadoV(s);
    const como = { x: 'la X', fuera: 'clic fuera', esc: 'Esc', atras: 'el botón atrás' }[m];
    if (b.open) err(U, vp, tag, `no se cerró con ${como}`);
    else {
      if (b.hash || b.path !== U) err(U, vp, tag, `al cerrar con ${como} la URL queda en ${b.path}${b.hash}`);
      if (!b.tarjeta) err(U, vp, tag, `al cerrar con ${como} el foco no vuelve a la tarjeta`);
      if (b.ov) err(U, vp, tag, `al cerrar con ${como} la página sigue bloqueada`);
    }
  }
  for (const e of new Set(p.__errs)) err(U, vp, '(consola, ventana)', e.slice(0, 160));
  await p.close();
  for (const [s, nom] of tarjetas) {                   // /calculadoras#<x> abre directo; la guía navega de verdad
    const c = await ctx.newPage(); c.__errs = [];
    c.on('pageerror', e => c.__errs.push(e.message)); c.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR_/.test(m.text())) c.__errs.push(m.text()); });
    await c.addInitScript(cs => { try { localStorage.setItem('cd_consentimiento', cs); } catch {} }, CONSENT);
    await c.goto(BASE + U + '#' + s, { waitUntil: 'load' }); await espera(300);
    if (!(await c.evaluate(() => !!document.querySelector('#calc-dlg[open]')))) { err(U, vp, `${U}#${s}`, 'no abre la ventana al cargar'); await c.close(); continue; }
    const g = c.locator('#calc-dlg .tl-guia');
    const [resp] = await Promise.all([c.waitForNavigation({ timeout: 8000 }).catch(() => null), mob ? g.tap() : g.click()]);
    const fin = new URL(c.url());
    const ev = await c.evaluate(() => document.body.getAttribute('data-calc'));
    if (fin.pathname !== '/calculadoras/' + s || ev !== s) err(U, vp, `Ver la guía completa de ${nom}`, `lleva a ${fin.pathname}`);
    else if (!resp || resp.status() !== 200) err(U, vp, `Ver la guía completa de ${nom}`, `responde ${resp ? resp.status() : 'sin respuesta'}`);
    for (const e of new Set(c.__errs)) err(U, vp, `(consola, ${U}#${s})`, e.slice(0, 160));
    await c.close();
  }
  // medición: el clic en la guía manda gadget_cta_click con cta "ver_guia" y el nombre de la calculadora
  const c = await ctx.newPage(); await c.goto(BASE + U + '#roas', { waitUntil: 'load' }); await espera(300);
  const evs = await c.evaluate(() => { const g = document.querySelector('#calc-dlg .tl-guia'); g.addEventListener('click', e => e.preventDefault(), { once: true }); g.click(); return (window.dataLayer || []).filter(e => e.event === 'gadget_cta_click'); });
  if (!evs.some(e => e.cta === 'ver_guia' && e.gadget === 'calculadoras/roas')) err(U, vp, 'Ver la guía completa de ROAS', 'no mide gadget_cta_click con cta "ver_guia" y gadget "calculadoras/roas"');
  await c.close();
}

// Pruebas fijas de /calculadoras/roi (navegación real, sin cancelar clics)
async function probarRoi(ctx, ctxMovil) {
  const R = '/calculadoras/roi';
  const ir = async (vp, mob, menu, sel, esperado) => {
    const c = await (mob ? ctxMovil : ctx).newPage(); await c.goto(BASE + R, { waitUntil: 'load' }); await espera(200);
    await c.evaluate(() => document.querySelectorAll('.ck-card').forEach(e => e.remove()));
    if (menu) { await c.locator('.k-burger').tap(); await espera(300); }
    const loc = c.locator(sel).first();
    if (!(await loc.count()) || !(await loc.isVisible())) { err(R, vp, sel, 'no existe o no se ve'); await c.close(); return; }
    await Promise.all([c.waitForURL(u => u.href !== BASE + R, { timeout: 6000 }).catch(() => {}), mob ? loc.tap() : loc.click()]);
    const fin = c.url().replace(BASE, '');
    if (fin !== esperado) err(R, vp, `${sel}`, `lleva a ${fin} y no a ${esperado}`);
    await c.close();
  };
  await ir('1440', false, false, '.k-head a[href="/"]', '/');
  await ir('1440', false, false, '.k-head a[href="/servicios"]:visible', '/servicios');
  await ir('390', true, false, '.k-head a[href="/"]', '/');
  await ir('390', true, true, '#k-menu-movil a[href="/servicios"]', '/servicios');
  await ir('1440', false, false, 'a:has-text("Ver en el glosario")', '/glosario#roi');
  await ir('1440', false, false, 'button.tl-next:has-text("CPC")', '/calculadoras/cpc');
  await ir('390', true, false, 'button.tl-next:has-text("CPC")', '/calculadoras/cpc');
  const c = await ctx.newPage(); await c.goto(BASE + R, { waitUntil: 'load' }); await espera(200);
  const lee = () => c.evaluate(() => ({ out: [...document.querySelectorAll('.tl output, .tl [class*="res"], .tl .big')].map(e => e.textContent).join('|'), ev: (window.dataLayer || []).map(e => e.event).filter(Boolean) }));
  const r0 = await lee();
  const rng = c.locator('.tl input[type=range]').first();
  if (await rng.count()) { await rng.focus(); await c.keyboard.press('ArrowRight'); await espera(150); } else err(R, '1440', 'slider', 'no hay slider');
  const r1 = await lee();
  if (r1.out === r0.out) err(R, '1440', 'slider', 'mover el slider no cambia el resultado');
  const txt = c.locator('.tl input[type=text], .tl input[type=number]').first();
  if (await txt.count()) { await txt.fill('999999'); await txt.press('Enter'); await espera(150); } else err(R, '1440', 'campo', 'no hay campo');
  const r2 = await lee();
  if (r2.out === r1.out) err(R, '1440', 'campo', 'escribir un valor no cambia el resultado');
  await c.locator('.tl-reset').click(); await espera(150);
  const r3 = await lee();
  if (r3.out !== r0.out) err(R, '1440', 'Reiniciar', 'no vuelve a los valores iniciales');
  for (const ev of ['gadget_usado', 'calculadora_usada']) if (!r3.ev.includes(ev)) err(R, '1440', 'eventos', `no se envió ${ev}`);
  await c.close();
}

// ---------- principal ----------
let srv;
if (!BASE) { srv = await servidor(); BASE = `http://127.0.0.1:${srv.address().port}`; }
const urls = listaUrls();
const navegador = await chromium.launch({ executablePath: CHROME, headless: true });
const contexto = async mob => {
  const ctx = await navegador.newContext(mob ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  // solo el sitio: GTM, Insights y otros terceros se bloquean para no ensuciar la analítica
  await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(BASE) || u.startsWith('data:') || u.startsWith('blob:') ? r.continue() : r.abort(); });
  ctx.__tactil = !!mob;
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE }).catch(() => {});
  return ctx;
};
const t0 = Date.now();
console.log(`Auditando ${urls.length} páginas × 1440/390 px en ${BASE} (${HILOS} hilos)`);
const tareas = urls.flatMap(u => [[u, '1440', false], [u, '390', true]]);
let hechas = 0;
await Promise.all(Array.from({ length: HILOS }, async () => {
  const ctxs = { false: await contexto(false), true: await contexto(true) };
  while (tareas.length) {
    const [u, vp, mob] = tareas.shift(); const ctx = ctxs[mob];
    for (const f of [() => probarEnlaces(ctx, u, vp, mob), () => probarConBanner(ctx, u, vp, mob), () => probarControles(ctx, u, vp, mob)]) {
      try { await f(); } catch (e) { err(u, vp, '(auditoría)', 'falló la prueba: ' + e.message.split('\n')[0]); }
    }
    if (++hechas % 20 === 0) console.log(`  ${hechas}/${urls.length * 2}`);
  }
  await ctxs.false.close(); await ctxs.true.close();
}));
const ctx = await contexto(false);
console.log('Revisando destinos internos y anclas…');
const nDest = await probarDestinos(ctx, urls);
if (!SOLO || SOLO.split(',').includes('/calculadoras/roi')) { const cm = await contexto(true); await probarRoi(ctx, cm); await cm.close(); }
if (!SOLO || SOLO.split(',').includes('/calculadoras')) {
  console.log('Revisando la ventana de calculadoras de /calculadoras…');
  const cm = await contexto(true);
  for (const [c, vp, mob] of [[ctx, '1440', false], [cm, '390', true]]) { try { await probarVentanaCalc(c, vp, mob); } catch (e) { err('/calculadoras', vp, '(ventana)', 'falló la prueba: ' + e.message.split('\n')[0]); } }
  await cm.close();
}
await ctx.close(); await navegador.close(); if (srv) srv.close();

const esc = s => String(s).replace(/\|/g, '\\|');
const orden = (a, b) => (a.pagina + a.vp + a.enlace).localeCompare(b.pagina + b.vp + b.enlace);
let md = `# Auditoría de clics\n\n${urls.length} páginas × 1440/390 px, ${nDest} destinos internos, ${Math.round((Date.now() - t0) / 1000)} s, base ${BASE}\n\n`;
md += `## Errores: ${errores.length}\n\n` + (errores.length ? '| Página | Ancho | Enlace o control | Error |\n|---|---|---|---|\n' + errores.sort(orden).map(e => `| ${esc(e.pagina)} | ${e.vp} | ${esc(e.enlace)} | ${esc(e.tipo)} |`).join('\n') + '\n' : '');
md += `\n## Avisos (no son errores): ${avisos.length}\n\n` + (avisos.length ? '| Página | Ancho | Enlace | Aviso |\n|---|---|---|---|\n' + avisos.sort(orden).map(e => `| ${esc(e.pagina)} | ${e.vp} | ${esc(e.enlace)} | ${esc(e.tipo)} |`).join('\n') + '\n' : '');
fs.writeFileSync(path.join(DIR, 'reporte-enlaces.md'), md);
fs.writeFileSync(path.join(DIR, 'reporte-enlaces.json'), JSON.stringify({ errores, avisos }, null, 1));
console.log('\n' + (md.length > 15000 ? md.slice(0, 15000) + '\n…(recortado; ver scripts/reporte-enlaces.md)' : md));
console.log(errores.length ? `RESULTADO: ${errores.length} errores` : 'RESULTADO: 0 errores');
process.exit(errores.length ? 1 : 0);
