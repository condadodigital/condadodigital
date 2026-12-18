#!/usr/bin/env python3
"""Mantiene la Enciclopedia de condadodigital.cl al día. Córrelo cada vez que publiques un artículo.

Uso (desde la raíz del repositorio, solo Python 3, sin dependencias):
    python3 scripts/enciclopedia.py            # revisa, corrige lo automático y escribe los cambios
    python3 scripts/enciclopedia.py --revisar  # solo revisa: no escribe nada; sale con 1 si hay algo que hacer

Qué hace:
  1. Inventario: toma como artículo cada public/*.html cuyo <body> tiene la clase es-articulo.
     De cada uno lee su categoría (miga «Enciclopedia / <categoría>») y su datePublished.
  2. Listado de /enciclopedia (#en-grid):
     - ordena las tarjetas de la más reciente a la más antigua por datePublished (a igual fecha,
       mantiene el orden que ya tenían: una tarjeta nueva del mismo día va arriba de las de ese día
       si la pegas al inicio del listado);
     - corrige la categoría de la tarjeta (data-cat, etiqueta y reverso) si no calza con la del artículo;
     - reescribe los animation-delay para que cada tanda de 24 tarjetas entre escalonada;
     - avisa de artículos sin tarjeta, tarjetas a páginas que no existen, duplicados y portadas
       cuyos archivos no están.
  3. Contadores: número de guías en el <title>, og:title, cifra y chips de /enciclopedia; número de
     categorías; cifra de /acerca; las dos menciones de llms.txt.
  4. Regenera el JSON-LD ItemList de /enciclopedia con el mismo orden y títulos de las tarjetas.
  5. Avisa si un artículo falta (o sobra) en sitemap.xml, en la sección «## Enciclopedia» de
     llms.txt, en el índice del buscador (script.js, tipo "Enciclopedia") o en /buscar.

Lo que solo se avisa (tarjeta nueva, sitemap, llms.txt, buscador) hay que agregarlo a mano: el script
no inventa descripciones ni palabras clave. Sale con código 1 si queda algún aviso.
"""
import html
import json
import os
import re
import sys
from collections import Counter

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
BASE = "https://www.condadodigital.cl/"
TANDA = 24          # tarjetas por tanda; debe calzar con TANDA en public/enciclopedia.js y con :nth-child(n+25) en styles.css
PASO_ANIM = 0.03    # segundos entre tarjetas de una misma tanda

avisos, cambios = [], []


def leer(nombre):
    with open(os.path.join(RAIZ, nombre), encoding="utf-8") as f:
        return f.read()


def escribir(nombre, texto, original, solo_revisar):
    if texto == original:
        return
    cambios.append(nombre)
    if not solo_revisar:
        with open(os.path.join(RAIZ, nombre), "w", encoding="utf-8") as f:
            f.write(texto)


def sub1(patron, reemplazo, texto, que):
    """Reemplaza exactamente una coincidencia; si no la encuentra, avisa."""
    nuevo, n = re.subn(patron, reemplazo, texto, count=1)
    if n == 0:
        avisos.append(f"No encontré {que}: revisa el script, puede que cambió el HTML.")
    return nuevo


def inventario():
    arts = {}
    for f in sorted(os.listdir(RAIZ)):
        if not f.endswith(".html"):
            continue
        s = leer(f)
        b = re.search(r'<body class="([^"]*)"', s)
        if not b or "es-articulo" not in b.group(1).split():
            continue
        slug = f[:-5]
        cat = re.search(r'<a href="/enciclopedia">Enciclopedia</a> / ([^<]+)</nav>', s)
        fecha = re.search(r'"datePublished": "(\d{4}-\d{2}-\d{2})', s)
        if not cat:
            avisos.append(f"/{slug}: no encontré su categoría (miga «Enciclopedia / …»).")
        if not fecha:
            avisos.append(f"/{slug}: no tiene datePublished en su JSON-LD.")
        arts[slug] = {"cat": cat.group(1).strip() if cat else None, "fecha": fecha.group(1) if fecha else "0000-00-00"}
    return arts


def listado(arts, solo_revisar):
    nombre = "enciclopedia.html"
    s = original = leer(nombre)
    m = re.search(r'(<div class="ef-grid" id="en-grid">)(.*?)(</div>\n<div class="en-mas")', s, re.S)
    if not m:
        avisos.append("enciclopedia.html: no encontré el listado #en-grid.")
        return None, None
    cuerpo = m.group(2)
    tarjetas = re.findall(r'<a href="/[^"]+" class="ef[ "].*?</a>', cuerpo, re.S)
    if "".join(tarjetas) != cuerpo:
        avisos.append("enciclopedia.html: hay algo en #en-grid que no es una tarjeta .ef; no reordené.")
        return None, None

    vistos, lista = set(), []
    for t in tarjetas:
        slug = re.match(r'<a href="/([^"]+)"', t).group(1)
        if slug in vistos:
            avisos.append(f"Tarjeta duplicada: /{slug} (se deja solo la primera).")
            continue
        vistos.add(slug)
        if slug not in arts:
            avisos.append(f"Tarjeta a una página que no es un artículo o no existe: /{slug}.")
        else:
            cat = arts[slug]["cat"]
            actual = re.search(r'data-cat="([^"]+)"', t).group(1)
            if cat and actual != cat:
                t = t.replace(f'data-cat="{actual}"', f'data-cat="{cat}"', 1)
                t = t.replace(f'<span class="pg-tag">{actual}</span>', f'<span class="pg-tag">{cat}</span>')
                t = t.replace(f'<span class="ef-cat">{actual}</span>', f'<span class="ef-cat">{cat}</span>')
                print(f"  corregida la categoría de /{slug}: {actual} → {cat}")
        for src in re.findall(r'(/img/[^" ,]+)', t):
            if not os.path.exists(os.path.join(RAIZ, src.lstrip("/"))):
                avisos.append(f"/{slug}: la tarjeta usa {src}, que no existe.")
        lista.append((slug, t))
    for slug in arts:
        if slug not in vistos:
            avisos.append(f"/{slug}: el artículo no tiene tarjeta en /enciclopedia.")

    # Más reciente primero; sorted es estable, así que a igual fecha se mantiene el orden actual.
    lista.sort(key=lambda x: arts.get(x[0], {}).get("fecha", "0000-00-00"), reverse=True)

    nuevas = []
    for i, (slug, t) in enumerate(lista):
        d = f"animation-delay:{(i % TANDA) * PASO_ANIM:.2f}s"
        t, n = re.subn(r'animation-delay:[0-9.]+s', d, t, count=1)
        if n == 0:
            t = re.sub(r'(<a href="/[^"]+" class="ef[^"]*" data-cat="[^"]+")', r'\1 style="' + d + '"', t, count=1)
        nuevas.append((slug, t))
    s = s[:m.start(2)] + "".join(t for _, t in nuevas) + s[m.end(2):]

    # Contadores
    total = len(arts)
    por_cat = Counter(re.search(r'data-cat="([^"]+)"', t).group(1) for _, t in nuevas)
    s = sub1(r'(<title>Enciclopedia de marketing digital: )\d+( guías)', rf'\g<1>{total}\2', s, "el número en el <title>")
    s = sub1(r'(<meta property="og:title" content="Enciclopedia de marketing digital: )\d+( guías)', rf'\g<1>{total}\2', s, "el número en og:title")
    s = sub1(r'(<div><b>)\d+(</b><span>guías publicadas</span>)', rf'\g<1>{total}\2', s, "la cifra «guías publicadas»")
    s = sub1(r'(data-cat="todas" aria-pressed="(?:true|false)">Todas <b>)\d+(</b>)', rf'\g<1>{len(nuevas)}\2', s, "el chip «Todas»")
    chips = re.findall(r'class="pg-chip[^"]*" data-cat="([^"]+)"', s)
    categorias = [c for c in chips if c != "todas"]
    for c in categorias:
        s = sub1(r'(data-cat="' + re.escape(c) + r'" aria-pressed="(?:true|false)">' + re.escape(c) + r' <b>)\d+(</b>)',
                 rf'\g<1>{por_cat.get(c, 0)}\2', s, f"el chip «{c}»")
    for c in por_cat:
        if c not in categorias:
            avisos.append(f"Hay tarjetas con la categoría «{c}», pero no existe su botón de filtro en /enciclopedia.")
    s = sub1(r'(<div><b>)\d+(</b><span>categorías</span>)', rf'\g<1>{len(categorias)}\2', s, "la cifra «categorías»")

    # ItemList
    elementos = []
    for i, (slug, t) in enumerate(nuevas, 1):
        titulo = html.unescape(re.search(r'<b class="ef-t">(.*?)</b>', t, re.S).group(1))
        elementos.append({"@type": "ListItem", "position": i, "url": BASE + slug, "name": titulo})
    s = sub1(r'("@type": "ItemList", "itemListElement": )\[.*?\](?=\})',
             lambda _m: _m.group(1) + json.dumps(elementos, ensure_ascii=False), s, "el ItemList del JSON-LD")
    for bloque in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            json.loads(bloque)
        except ValueError as e:
            avisos.append(f"enciclopedia.html: el JSON-LD quedó inválido ({e}).")
    escribir(nombre, s, original, solo_revisar)
    return total, [slug for slug, _ in nuevas]


def contadores_externos(total, solo_revisar):
    s = o = leer("acerca.html")
    s = sub1(r'(<div><b>)\d+(</b><span>guías en la Enciclopedia</span>)', rf'\g<1>{total}\2', s, "la cifra de guías en /acerca")
    escribir("acerca.html", s, o, solo_revisar)
    s = o = leer("llms.txt")
    s = sub1(r'(publica en abierto una enciclopedia de )\d+( guías)', rf'\g<1>{total}\2', s, "«enciclopedia de N guías» en llms.txt")
    s = sub1(r'(\(https://www\.condadodigital\.cl/enciclopedia\): )\d+( guías)', rf'\g<1>{total}\2', s, "«Enciclopedia: N guías» en llms.txt")
    escribir("llms.txt", s, o, solo_revisar)


def comparar(nombre, encontrados, arts):
    c = Counter(encontrados)
    for slug in arts:
        if slug not in c:
            avisos.append(f"/{slug}: falta en {nombre}.")
    for slug, n in c.items():
        if slug not in arts:
            avisos.append(f"{nombre}: /{slug} está como artículo de la Enciclopedia, pero no lo es o no existe.")
        elif n > 1:
            avisos.append(f"{nombre}: /{slug} está {n} veces.")


def indices(arts):
    sm = leer("sitemap.xml")
    comparar("sitemap.xml", [u for u in re.findall(r"<loc>" + re.escape(BASE) + r"([^<]*)</loc>", sm) if u in arts], arts)
    ll = leer("llms.txt")
    sec = ll.split("\n## Enciclopedia\n", 1)
    if len(sec) < 2:
        avisos.append("llms.txt: no encontré la sección «## Enciclopedia».")
    else:
        comparar("llms.txt (sección Enciclopedia)", re.findall(r"\(" + re.escape(BASE) + r"([^)#]+)\)", sec[1].split("\n## ", 1)[0]), arts)
    comparar("el buscador (script.js)", re.findall(r'u: "/([^"]+)", tipo: "Enciclopedia"', leer("script.js")), arts)
    bu = leer("buscar.html")
    i = bu.find(">Enciclopedia</h2>")
    if i < 0:
        avisos.append("buscar.html: no encontré la lista «Enciclopedia».")
    else:
        enlaces = re.findall(r'href="/([^"#]+)"', bu[i:bu.find("</ul>", i)])
        comparar("/buscar", [e for e in enlaces if e != "enciclopedia"], arts)  # la primera es el índice
    # El autodiagnóstico de /enciclopedia recomienda artículos por slug.
    js = leer("enciclopedia.js")
    for slug in sorted(set(re.findall(r'\["([a-z0-9-]+)", "', js))):
        if not os.path.exists(os.path.join(RAIZ, slug + ".html")):
            avisos.append(f"enciclopedia.js: el autodiagnóstico recomienda /{slug}, que no existe.")


def main():
    solo_revisar = "--revisar" in sys.argv[1:]
    arts = inventario()
    total, orden = listado(arts, solo_revisar)
    if total is not None:
        contadores_externos(total, solo_revisar)
    indices(arts)
    cats = Counter(a["cat"] for a in arts.values())
    print(f"Artículos: {len(arts)} · " + " · ".join(f"{c}: {n}" for c, n in sorted(cats.items(), key=lambda x: -x[1])))
    if orden:
        print(f"Más reciente en el listado: /{orden[0]} ({arts[orden[0]]['fecha']})")
    if cambios:
        print(("Habría que actualizar: " if solo_revisar else "Actualizado: ") + ", ".join(cambios))
    else:
        print("Contadores, orden e ItemList ya estaban al día.")
    for a in avisos:
        print("AVISO:", a)
    print("Sin avisos." if not avisos else f"{len(avisos)} aviso(s).")
    sys.exit(1 if avisos or (solo_revisar and cambios) else 0)


if __name__ == "__main__":
    main()
