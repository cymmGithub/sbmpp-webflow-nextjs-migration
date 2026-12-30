#!/usr/bin/env python3
"""Druga wersja makiet SBMPP: oryginalny projekt, kolory i film, a rysunek nabiera kolorów."""
import json, math, pathlib, re
OUT = pathlib.Path(__file__).resolve().parent
MAPA = json.loads((OUT / "mapa.json").read_text())

# ------------------------------------------------------------------ typografia
def nb(html):
    """Twarda spacja po jednoliterowych słowach, w numerach i jednostkach. Tylko w tekście, poza znacznikami i skryptami."""
    parts = re.split(r"(<svg.*?</svg>|<script.*?</script>|<[^>]+>)", html, flags=re.S)
    for i in range(0, len(parts), 2):
        t = parts[i]
        for _ in range(2):
            t = re.sub(r"(^|[\s(„])([wziouaWZIOUA]) (?=\S)", "\\1\\2\u00a0", t)
        t = re.sub(r"(\d) (r\.|zł|proc\.|stron|strona|strony|mieszkań|mieszkaniami|lat|metrów|czerwca|roku)", "\\1\u00a0\\2", t)
        t = re.sub(r"\b(ul\.|nr|godz\.|§|dr|inż\.|do|od|po|na|we) (?=[\d„A-ZŁŚŻ])", "\\1\u00a0", t)
        t = re.sub(r"([Ee])-mail", "\\1-\u2060mail", t)
        t = re.sub(r"(\d) (?=\d)", "\\1\u00a0", t)
        t = re.sub(r"\b(Narutowicza|Solna|Solnej|Chopina|Graniczna|Granicznej|Okopowa|Orla|Konopnicka|Środkowa|Uniwersytecka|Skłodowskiej|Godebskiego|Kalinowszczyzna) (?=\d)", "\\1\u00a0", t)
        parts[i] = t
    return "".join(parts)

# ------------------------------------------------------------------ ikony (jedna kreska, jak w oryginale)
def ik(d, vb=24): return f'<svg class="ik" viewBox="0 0 {vb} {vb}" aria-hidden="true">{d}</svg>'
TEL = ik('<path d="M7.2 3.5H4.6A1.6 1.6 0 0 0 3 5.2C3.4 13.6 10.4 20.6 18.8 21a1.6 1.6 0 0 0 1.7-1.6v-2.6a1.4 1.4 0 0 0-1.1-1.4l-3-.7a1.4 1.4 0 0 0-1.4.5l-.9 1.2a12.6 12.6 0 0 1-6.5-6.5l1.2-.9a1.4 1.4 0 0 0 .5-1.4l-.7-3a1.4 1.4 0 0 0-1.4-1.1z"/>')
KLUCZ_F = ik('<path d="M14.5 6.2a4.3 4.3 0 0 1 5.6-2.4l-2.7 2.7.5 2 2 .5 2.4-2.4a4.3 4.3 0 0 1-5.8 5.3L8.6 19.8a2 2 0 0 1-2.9 0l-1.5-1.5a2 2 0 0 1 0-2.9l8-8"/>')
PLIK = ik('<path d="M6 2.8h8.2L19 7.6v13.6H6zM14 3v5h5M9 12.5h7M9 16h7"/>')
KLUCZ = ik('<circle cx="7.6" cy="15.6" r="4.3"/><path d="M10.8 12.6 20 3.4M16.4 7l3 3M13.6 9.8l2 2"/>')
PIN = ik('<path d="M12 21.4s7-6.2 7-11.6a7 7 0 0 0-14 0c0 5.4 7 11.6 7 11.6z"/><circle cx="12" cy="9.8" r="2.5"/>')
KOPERTA = ik('<path d="M3 5.5h18v13H3zM3.4 6l8.6 7 8.6-7"/>')

# ------------------------------------------------------------------ nawigacja
NAV = [("przetargi", "Przetargi"), ("dokumenty", "Dokumenty"), ("ogloszenia", "Ogłoszenia"), ("kontakt", "Kontakt")]
ONAS = [("historia", "Historia"), ("rada-i-zarzad", "Rada i Zarząd")]

AWARIA = f'''<div class="aw"><h3>Woda, kanalizacja, prąd</h3><p class="kto" data-awaria>pn.–pt. 15:00–7:00, dni wolne całą dobę</p>
  <div class="numery" data-awaria-numery><a href="tel:+48817442345">81 744 23 45</a><a href="tel:+48600270498">600 270 498</a></div></div>
<div class="aw"><h3>Ogrzewanie i ciepła woda</h3><p class="kto">LPEC, pod numerem 993 całą dobę</p>
  <div class="numery"><a href="tel:993">993</a><a href="tel:+48327788988">327 788 988</a></div></div>'''
GODZINY = '''<table class="godziny"><caption class="vh">Godziny pracy biura</caption>
  <tr data-dni="1"><th scope="row">Poniedziałek</th><td>8:00–18:00</td></tr>
  <tr data-dni="2,3,4"><th scope="row">Wtorek – czwartek</th><td>7:00–15:00</td></tr>
  <tr data-dni="5"><th scope="row">Piątek</th><td>7:00–13:00</td></tr></table>'''
BIURO_TEL = f'<a class="btn pelny" href="tel:+48815328443">{TEL}<span>Zadzwoń 81 532 84 43</span></a>'

def page(name, title, body, cls="", active=None, extra=""):
    active = active or name
    cur = lambda k: ' aria-current="page"' if k == active else ""
    link = lambda k, l: f'<a href="{k}.html"{cur(k)}>{l}</a>'
    html = f'''<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="data:,">
<title>{title} | SBMPP (makieta 2)</title>
<link rel="preload" href="assets/fonts/playfair-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="mock.css">
<script src="mock.js"></script>
</head>
<body class="{cls}">
<a class="skip" href="#tresc">Przejdź do treści</a>
<div class="teraz-pas"><div class="w">
  <p><b>Biuro</b><span data-biuro>pn. 8:00–18:00, wt.–czw. 7:00–15:00, pt. 7:00–13:00</span><a href="tel:+48815328443">81 532 84 43</a></p>
  <p><b class="cz">Awaria wody lub prądu</b><span data-awaria="krotko">pn.–pt. 15:00–7:00, dni wolne całą dobę</span><a href="tel:+48817442345" data-awaria-tel>81 744 23 45</a></p>
  <p class="trzeci"><b class="cz">Awaria ogrzewania</b><span>LPEC, całą dobę</span><a href="tel:993">993</a></p>
</div></div>
<header class="hdr"><div class="w hdr-in">
  <a class="logo" href="home.html"><img src="assets/sbmpp-logo.svg" alt="SBMPP, strona główna" width="100" height="56"></a>
  <a class="badge" href="ogloszenia.html"><img src="assets/jubileusz.svg" alt="Jubileusz 100-lecia" width="132" height="49"></a>
  <nav class="nav" aria-label="Główna">
    <div class="onas"><button type="button" aria-expanded="false" aria-controls="onas"{' data-tu' if active in dict(ONAS) else ''}>O nas</button>
      <div class="onas-lista" id="onas" hidden>{"".join(link(k, l) for k, l in ONAS)}</div></div>
    {"".join(link(k, l) for k, l in NAV)}
    <a class="btn" href="strefa.html"{cur("strefa")}>Strefa mieszkańca</a></nav>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><i></i><span>Menu</span></button>
</div></header>
<div class="menu" id="menu" hidden><nav aria-label="Menu">{link("home", "Strona główna")}{"".join(link(k, l) for k, l in NAV + ONAS)}<a class="btn pelny" href="strefa.html">Strefa mieszkańca</a></nav></div>
<main id="tresc">
{body}
</main>
<footer class="stopka"><div class="w">
  <div><h2>Spółdzielnia Budowlano-Mieszkaniowa Pracowników Państwowych</h2><p>ul. Graniczna 23, 20-010 Lublin</p></div>
  <p class="st-tel"><a href="tel:+48815328443">81 532 84 43</a><a href="mailto:sekretariat@sbmpp.lublin.pl">sekretariat@sbmpp.lublin.pl</a><a href="mailto:zarzad@sbmpp.lublin.pl">zarzad@sbmpp.lublin.pl</a></p>
  <nav aria-label="Stopka">{"".join(link(k, l) for k, l in NAV + ONAS)}<a href="strefa.html">Strefa mieszkańca</a></nav>
  <p class="st-kon">Strona została wykonana z okazji Jubileuszu 100-lecia Spółdzielni. © SBMPP. <a href="https://www.linkedin.com/in/przemyslawswiercz/" target="_blank" rel="noopener">Autor strony</a></p>
</div></footer>
<nav class="dolny" aria-label="Na skróty">
  <button type="button" data-arkusz="a-biuro">{TEL}<span>Biuro</span></button>
  <button type="button" data-arkusz="a-awaria">{KLUCZ_F}<span>Awaria</span></button>
  <a href="dokumenty.html"{cur("dokumenty")}>{PLIK}<span>Dokumenty</span></a>
  <a href="strefa.html"{cur("strefa")}>{KLUCZ}<span>Strefa</span></a>
</nav>
<dialog class="arkusz" id="a-biuro" aria-labelledby="ab"><div class="ark-op"><h2 id="ab">Biuro</h2><button type="button" class="zamknij">Zamknij</button></div>
  <p class="stan" data-biuro></p>{BIURO_TEL}{GODZINY}<p class="ark-stopka"><a href="kontakt.html">Adres, e-mail i formularz</a></p></dialog>
<dialog class="arkusz" id="a-awaria" aria-labelledby="aa"><div class="ark-op"><h2 id="aa" class="cz">Awaria</h2><button type="button" class="zamknij">Zamknij</button></div>{AWARIA}</dialog>
{extra}
</body>
</html>
'''
    (OUT / f"{name}.html").write_text(nb(html), encoding="utf-8")

# ------------------------------------------------------------------ domy
ZR = json.loads((OUT / "domy.json").read_text())       # proporcje zdjęć
F = {"graniczna-17": "50% 12%", "graniczna-23": "50% 8%", "narutowicza-31": "50% 22%", "narutowicza-43": "50% 32%", "orla-3": "50% 62%", "sklodowskiej-38": "50% 34%",
     "solna-1": "50% 45%", "solna-4": "50% 35%", "solna-5": "50% 30%", "uniwersytecka-8": "50% 45%", "narutowicza-38-42": "42% 50%", "narutowicza-33": "62% 50%", "konopnicka-9": "50% 60%", "narutowicza-71": "46% 50%"}
DOMY = [  # id, ulica, numer, rok, zdanie na pasku stulecia
 ("narutowicza-71", "Narutowicza", "71", 1927, "Pierwszy dom Spółdzielni. W czasie wojny mieszkania strawił pożar, ale mury ocalały."),
 ("solna-5", "Solna", "5", 1930, "Budowa trwała od września 1927 do marca 1930 roku i kosztowała 429 108 zł."),
 ("chopina-8", "Chopina", "8", 1933, "Cztery piętra, 25 mieszkań i ponad rok przerwy w budowie, gdy zabrakło pieniędzy."),
 ("srodkowa-9", "Środkowa", "9", 1960, "Jeden z dwóch pierwszych domów oddanych po wojnie."),
 ("narutowicza-44", "Narutowicza", "44", 1960, "Jeden z dwóch pierwszych domów oddanych po wojnie."),
 ("solna-4", "Solna", "4", 1966, ""), ("narutowicza-43", "Narutowicza", "43", 1968, ""), ("sklodowskiej-38", "Skłodowskiej", "38", 1968, ""),
 ("narutowicza-49", "Narutowicza", "49", 1969, ""), ("uniwersytecka-8", "Uniwersytecka", "8", 1969, ""),
 ("narutowicza-38-42", "Narutowicza", "38–42", 1970, "Jeden z najbardziej charakterystycznych budynków Spółdzielni."),
 ("orla-5", "Orla", "5", 1972, ""), ("konopnicka-9", "Konopnicka", "9", 1976, ""), ("godebskiego-6", "Godebskiego", "6", 1976, ""),
 ("orla-3", "Orla", "3", 1983, ""), ("narutowicza-31", "Narutowicza", "31", 1986, ""),
 ("narutowicza-33", "Narutowicza", "33", 1987, "W 2024 roku wytypowany do montażu instalacji fotowoltaicznej."),
 ("solna-1", "Solna", "1", 1993, ""), ("kalinowszczyzna-66", "Kalinowszczyzna", "66", 1995, ""), ("graniczna-17", "Graniczna", "17", 1999, ""),
 ("graniczna-23", "Graniczna", "23", 2000, "Dom mieszkalny i siedziba Zarządu Spółdzielni."),
]
BY = {d[0]: d for d in DOMY}
nazwa = lambda k: f"{BY[k][1]} {BY[k][2]}"
def rys(k, cls="", alt=None, lazy=True, ar=None):
    """Rysunek pod spodem, zdjęcie na wierzchu. Zdjęcie odsłania mock.js."""
    st = f"--f:{F.get(k, '50% 50%')}" + (f";--ar:{ar}" if ar else "")
    w, h = ZR[k]
    return (f'<span class="rys {cls}" data-k="{k}" style="{st}"><i></i><img src="assets/domy/{k}.avif" srcset="assets/domy/{k}-m.avif 720w, assets/domy/{k}.avif {w}w" sizes="(min-width: 1000px) 640px, 240px" width="{w}" height="{h}"{" loading=lazy" if lazy else ""} decoding="async" alt="{nazwa(k) if alt is None else alt}"></span>')

# ------------------------------------------------------------------ mapa (OpenStreetMap)
UL = {"Prezydenta Gabriela Narutowicza": ("Narutowicza", [36, 77], 17), "Graniczna": ("Graniczna", [30], 14), "Solna": ("Solna", [50], 12), "Orla": ("Orla", [38], 12), "Konopnicka": ("Konopnicka", [30], 12),
      "Fryderyka Chopina": ("Chopina", [22, 70], 14), "Środkowa": ("Środkowa", [30], 12), "Lipowa": ("Lipowa", [28, 66], 16), "Okopowa": ("Okopowa", [50], 14), "Marii Skłodowskiej-Curie": ("Skłodowskiej-Curie", [62], 14),
      "Uniwersytecka": ("Uniwersytecka", [30], 12), "Krakowskie Przedmieście": ("Krakowskie Przedmieście", [56], 16), "Aleje Racławickie": ("Aleje Racławickie", [62], 16), "Idziego Radziszewskiego": ("Radziszewskiego", [55], 13),
      "Dolna Panny Marii": ("Dolna Panny Marii", [50], 13), "Aleja Józefa Piłsudskiego": ("Al. Piłsudskiego", [36], 16), "Akademicka": ("Akademicka", [50], 13), "Głęboka": ("Głęboka", [40], 15),
      "Obrońców Pokoju": ("Obrońców Pokoju", [50], 13), "Górna": ("Górna", [50], 12)}
def sub(d, kadr, m=8):
    """Tylko te kształty, które są w kadrze."""
    x0, y0, w, h = kadr; o = []
    for s in re.findall(r"M[^M]+", d):
        n = [float(v) for v in re.findall(r"-?\d+\.?\d*", s)]
        if any(x0 - m < x < x0 + w + m and y0 - m < y < y0 + h + m for x, y in zip(n[::2], n[1::2])): o.append(s)
    return "".join(o)
def mapa(id_, klasa, kadr, klik=True, opis="", etyk=""):
    x0, y0, w, h = kadr; p = t = ""
    for i, (n, (txt, gdzie, r)) in enumerate(UL.items()):
        dl, L = MAPA["nazwy"][n]
        if L[-1][0] < L[0][0]: L = L[::-1]
        suma = [0]
        for a, b in zip(L, L[1:]): suma.append(suma[-1] + math.dist(a, b))
        for g in gdzie:
            c = suma[-1] * g / 100; k = max(i for i, s in enumerate(suma) if s <= c); k = min(k, len(L) - 2)
            u = (c - suma[k]) / (suma[k + 1] - suma[k] or 1); x = L[k][0] + (L[k + 1][0] - L[k][0]) * u; y = L[k][1] + (L[k + 1][1] - L[k][1]) * u
            if not (x0 + 30 < x < x0 + w - 30 and y0 + 12 < y < y0 + h - 12): continue
            # napis na prostej stycznej do ulicy: czytelniej niż po łuku
            pol = len(txt) * r * .30; a = max(0, c - pol); b = min(suma[-1], c + pol)
            def pkt(s):
                k = min(max(i for i, v in enumerate(suma) if v <= s), len(L) - 2); u = (s - suma[k]) / (suma[k + 1] - suma[k] or 1)
                return L[k][0] + (L[k + 1][0] - L[k][0]) * u, L[k][1] + (L[k + 1][1] - L[k][1]) * u
            (ax, ay), (bx, by) = pkt(a), pkt(b); kat = math.degrees(math.atan2(by - ay, bx - ax))
            t += f'<text font-size="{r}" dy=".34em" transform="translate({(ax + bx) / 2:.1f} {(ay + by) / 2:.1f}) rotate({kat:.1f})">{txt}</text>'
    u = "".join(f'<path stroke-width="{float(k) + 1.8:.1f}" class="kr" d="{sub(d, kadr, 40)}"/>' for k, d in MAPA["ulice"].items()) + "".join(f'<path stroke-width="{k}" class="jz" d="{sub(d, kadr, 40)}"/>' for k, d in MAPA["ulice"].items())
    d = ""
    for k, *_ in DOMY:
        v = MAPA["domy"].get(k)
        if not v or not (x0 < v["c"][0] < x0 + w and y0 < v["c"][1] < y0 + h): continue
        at = f' role="button" tabindex="0" aria-label="{nazwa(k)}, {BY[k][3]}"' if klik else ""
        d += f'<g class="nd" data-id="{k}" data-rok="{BY[k][3]}" data-x="{v["c"][0]}" data-y="{v["c"][1]}"{at}><path class="wn" d="{v["d"]}"/><path class="kn" d="{v["k"]}"/></g>'
    return (f'<svg class="mapa {klasa}" id="{id_}" viewBox="{x0} {y0} {w} {h}" preserveAspectRatio="xMidYMid slice" {"" if klik else "role=img "}aria-label="{opis}">'
            f'<path class="zi" d="{sub(MAPA["ziel"], kadr, 400)}"/><g class="ul">{u}</g><path class="pb" d="{sub(MAPA["pelne"], kadr)}"/><path class="kb" d="{sub(MAPA["reszta"], kadr)}"/><g class="ds">{d}</g><g class="nz" aria-hidden="true">{t}</g>{etyk}</svg>')

# ------------------------------------------------------------------ strona główna
pos, bylo = {}, {}
for d in DOMY:
    pos[d[0]] = d[3] + .55 * bylo.get(d[3], 0); bylo[d[3]] = bylo.get(d[3], 0) + 1
klatki = '''<button type="button" class="klatka" data-poz="1925" data-nazwa="Statut z 1925 roku" data-rok="1925" data-txt="16 czerwca 1925 r. urzędnicy lubelskich urzędów powołali do życia Spółdzielcze Stowarzyszenie Budowlano-Mieszkaniowe Urzędników Państwowych w Lublinie." data-href="historia.html#r1925"><span class="statut"><img src="assets/statut-framed.avif" alt="Statut z 1925 roku w ozdobnej ramie" loading="lazy"></span></button>'''
klatki += "".join(f'<button type="button" class="klatka" data-poz="{pos[k]}" data-nazwa="{u} {n}" data-rok="{r}" data-txt="{nb(t)}" data-href="historia.html#{k}">{rys(k)}</button>' for k, u, n, r, t in DOMY)
SKALA = lambda v: f"{(v - 1925) / 76 * 100:.2f}%"
kreski = "".join(f'<i style="left:{SKALA(p)}"></i>' for p in [1925, *pos.values()])
WIADOMOSCI = '''<ul class="wiersze">
  <li><a href="ogloszenie-walne.html"><h3>Walne Zgromadzenie</h3><p>29 czerwca 2026 r., godz. 16:30, ul. Okopowa 5</p><span class="stempel">Termin minął</span></a></li>
  <li><a href="ogloszenia.html"><h3>Jubileusz 100-lecia</h3><p>100 lat tradycji, bezpieczeństwa i wspólnoty</p></a></li></ul>'''
page("home", "Strona główna", f'''<section class="film" aria-label="Rysunek Lublina, który nabiera kolorów">
  <div class="film-kadr"><video autoplay muted playsinline preload="auto" aria-hidden="true" tabindex="-1">
    <source media="(max-width: 767px)" src="assets/film-telefon.av1.mp4" type='video/mp4; codecs="av01.0.05M.10"'><source media="(max-width: 767px)" src="assets/film-telefon.mp4" type="video/mp4">
    <source src="assets/film.av1.mp4" type='video/mp4; codecs="av01.0.08M.10"'><source src="assets/film.mp4" type="video/mp4"></video></div>
  <button type="button" class="film-btn">Zatrzymaj film</button>
</section>
<section class="otwarcie w">
  <div class="ot-txt"><h1>Jesteśmy najstarszą spółdzielnią mieszkaniową w Lublinie.</h1>
    <p>16 czerwca 1925 r. urzędnicy Urzędu Wojewódzkiego, Starostwa, Izby Skarbowej, Powiatowego Urzędu Ziemskiego, Okręgowego Urzędu Miejskiego, Dyrekcji Poczty i Telegrafu oraz wielu innych urzędów z Lublina powołali do życia Spółdzielcze Stowarzyszenie Budowlano-Mieszkaniowe Urzędników Państwowych w Lublinie.</p></div>
  <div class="ramka pulpit" data-farba>
    <section><h2>Biuro</h2><p class="stan" data-biuro>pn. 8:00–18:00, wt.–czw. 7:00–15:00, pt. 7:00–13:00</p>{BIURO_TEL}<p class="ad"><a href="kontakt.html">ul. Graniczna 23, dojazd i formularz</a></p></section>
    <section><h2 class="cz">Awaria</h2>{AWARIA}</section>
  </div>
</section>
<section class="w nowe"><div class="nag"><h2>Ogłoszenia</h2><a href="ogloszenia.html">Wszystkie ogłoszenia</a></div><div class="podwojna"></div>{WIADOMOSCI}</section>
<section class="stulecie">
  <h2>Od pokoleń działamy na rzecz naszych mieszkańców, kontynuując misję założycieli (1925–2025).</h2>
  <div class="tasma" tabindex="-1">{klatki}</div>
  <div class="podpis" aria-live="polite"><h3><span data-p-nazwa>Narutowicza 71</span><b data-p-rok>1927</b></h3><p data-p-txt></p></div>
  <div class="lata"><div class="lata-tor"><i class="postep"></i>{kreski}<span class="przerwa" style="left:{SKALA(1933)};width:{27 / 76 * 100:.2f}%">27 lat przerwy</span></div>
    <input type="range" min="1925" max="2001" step="0.1" value="1927" aria-label="Rok budowy, domy Spółdzielni od 1925 do 2000 roku">
    <p class="lata-kon"><span>1925</span><span>2000</span></p></div>
  <a class="btn jasny" data-p-link href="historia.html">Dowiedz się więcej</a>
</section>''', "p-home")

# ------------------------------------------------------------------ kontakt
def pole(id_, label, typ="text", extra="", cls=""):
    return f'<div class="pole {cls}"><label for="{id_}">{label}</label><input id="{id_}" name="{id_}" type="{typ}" required aria-describedby="{id_}-blad" {extra}><p class="blad" id="{id_}-blad" aria-live="polite"></p></div>'
page("kontakt", "Kontakt", f'''<div class="w kontakt">
<div class="kol">
  <header><h1>Kontakt</h1><p class="lead">Zadzwoń, przyjdź albo napisz do nas.</p></header>
  <section class="ramka" data-farba><h2>Biuro</h2><p class="stan" data-biuro></p>{BIURO_TEL}{GODZINY}</section>
  <section class="ramka"><h2 class="cz">Telefony alarmowe</h2>{AWARIA}</section>
  <section class="ramka dzialy"><h2>Działy</h2><dl>
    <div><dt>Sekretariat</dt><dd><a href="mailto:sekretariat@sbmpp.lublin.pl">sekretariat@sbmpp.lublin.pl</a></dd></div>
    <div><dt>Administracja</dt><dd><a href="tel:+48693699889">693 699 889</a><a href="mailto:administrator@sbmpp.lublin.pl">administrator@sbmpp.lublin.pl</a></dd></div>
    <div><dt>Księgowość</dt><dd><a href="tel:+48609333515">609 333 515</a></dd></div>
    <div><dt>Faks</dt><dd><span>81 534 29 93</span></dd></div></dl></section>
</div>
<section class="kol formularz"><h2>Napisz do nas</h2>
  <form class="form">
    {pole("nazwa", "Imię i nazwisko", extra='autocomplete="name"')}{pole("email", "Adres e-mail", "email", 'autocomplete="email"')}{pole("temat", "Temat", cls="cala")}
    <div class="pole cala"><label for="wiadomosc">Wiadomość</label><textarea id="wiadomosc" name="wiadomosc" required aria-describedby="wiadomosc-blad"></textarea><p class="blad" id="wiadomosc-blad" aria-live="polite"></p></div>
    <p class="rodo cala">Miejsce na klauzulę RODO. Treść przekaże Spółdzielnia.</p>
    <button class="btn" type="submit">Wyślij wiadomość</button>
  </form>
  <div class="wyslane ramka" tabindex="-1" hidden><h3>Wiadomość wysłana</h3><p>Odpowiemy na podany adres e-mail. W pilnej sprawie zadzwoń: <a href="tel:+48815328443">81 532 84 43</a>.</p></div>
</section></div>
<section class="dojazd"><div class="w"><div class="nag"><h2>ul. Graniczna 23</h2><a href="https://www.google.com/maps/dir/?api=1&amp;destination=ul.+Graniczna+23,+20-010+Lublin" target="_blank" rel="noopener">Wyznacz trasę</a></div><div class="podwojna"></div>
  <div class="dojazd-in"><div class="plan" data-plan>{mapa("m-biuro", "tusz", (900, 415, 430, 300), False, "Mapa okolicy biura: ulice Narutowicza, Graniczna i Środkowa", etyk='<g class="etyk" transform="translate(1173.5 629)"><path d="M0 -9 L-7 -19 H-33 V-43 H33 V-19 H7 Z"/><text y="-26">Biuro</text></g>')}<p class="osm">Mapa: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p></div>
  <figure>{rys("graniczna-23", "na-bialym", ar="1.02")}<figcaption>Szukaj tego domu. Biuro Spółdzielni jest w środku.</figcaption></figure></div>
</div></section>''', "p-kontakt")

# ------------------------------------------------------------------ dokumenty
def stron(n): return f"{n} strona" if n == 1 else f"{n} strony" if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else f"{n} stron"
def doc(t, d, f, n, mini, word=None):
    p = f"assets/dok/{f}"
    akc = f'<p class="akcje"><a class="b zielony" href="{p}" target="_blank">Podgląd</a><a class="b granat" href="assets/dok/{word[1]}" download>Pobierz {word[0]}</a></p>' if word else f'<p class="meta">PDF, {stron(n)}</p>'
    return f'<li class="doc{" wzor" if word else ""}"><span class="mini"><img src="assets/dok/{mini}.webp" alt="" loading="lazy" width="420" height="594"></span><div><h3><a href="{p}" target="_blank">{t}</a></h3><p class="opis">{d}</p>{akc}</div></li>'
def docs(h, *items, cls="", extra=""): return f'<section class="docs {cls}"><h2>{h}</h2><ul>{"".join(items)}</ul>{extra}</section>'
PRZET = lambda t: doc(t, "Roboty budowlane, prace remontowe i usługi. Uchwała Rady Nadzorczej nr 56/2022", "regulamin-organizowania-przetargow-18.05.2020.pdf", 4, "regulamin-organizowania-przetargow-18.05.2020")
page("dokumenty", "Dokumenty", '''<div class="w dok"><header class="srodek"><h1>Dokumenty</h1><p class="lead">Statut, regulaminy i wzory pism. Każdy plik otworzysz w telefonie.</p>
  <div class="szukaj"><label class="vh" for="szukaj">Szukaj dokumentu</label><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="szukaj" type="search" placeholder="Szukaj, na przykład: woda" autocomplete="off"></div></header>''' +
 docs("Wzory do wypełnienia",
  doc("Deklaracja przystąpienia do Spółdzielni", "Dla właścicieli mieszkań i lokali użytkowych", "Deklaracja-przystapienia-do-Sp-ni.pdf", 1, "Deklaracja-przystapienia-do-Sp-ni-preview", ("DOC", "Deklaracja-przystapienia-do-Sp-ni.doc")),
  doc("Pełnomocnictwo na Walne Zgromadzenie", "Wzór pełnomocnictwa i oświadczenia pełnomocnika", "wzor-pelnomocnictwa-i-oswiadczenia-walne-zgromadzenie.pdf", 2, "wzor-pelnomocnictwa-i-oswiadczenia-walne-zgromadzenie", ("ODT", "wzor-pelnomocnictwa-i-oswiadczenia-walne-zgromadzenie.odt")),
  doc("Wniosek o zabezpieczenie danych z monitoringu", "Gdy trzeba zachować nagranie z kamer", "wniosek-o-zabezpieczenie-danych.pdf", 2, "wniosek-o-zabezpieczenie-danych", ("DOC", "wniosek-o-zabezpieczenie-danych.doc")), cls="wzory") +
 docs("Opłaty",
  doc("Opłaty za mieszkanie i lokal", "Regulamin rozliczania kosztów gospodarki zasobami mieszkaniowymi, 2026", "regulamin-rozliczania-kosztow-gospodarki-2026.pdf", 11, "regulamin-rozliczania-kosztow-gospodarki-2026"),
  doc("Woda i ścieki", "Regulamin rozliczania zużycia wody i odprowadzania ścieków, 2012", "REGULAMIN-ROZLICZANIA-ZUZYCIA-WODY.pdf", 5, "woda-podk-reg"),
  doc("Zmiana liczby osób w mieszkaniu", "Oświadczenie składa się do 15. dnia miesiąca przed zmianą", "Uchwala-Zarzadu-o-terminie-skladania-zmian-oswiadczen-smieciowych.pdf", 1, "Uchwala-Zarzadu-o-terminie-skladania-zmian-oswiadczen-smieciowych-preview")) +
 docs("Mieszkanie i budynek",
  doc("Naprawy w mieszkaniu", "Regulamin podziału obowiązków Spółdzielni i jej członków, 2012", "regulamin_podzialu_obowiazkow_.pdf", 6, "regulamin-obowiazkow-sbmpp"),
  doc("Wymiana okien", "Regulamin wymiany i finansowania stolarki okiennej", "regulamin-stolarki-2010.04.26.pdf", 4, "reg-stol"),
  doc("Klimatyzatory", "Regulamin montażu. Uchwała Rady Nadzorczej nr 1/2017", "regulamin-montazu-klimatyzatorow.pdf", 3, "regulamin-montazu-klimatyzatorow"),
  doc("Panele fotowoltaiczne", "Uchwała Rady Nadzorczej nr 65/2022. Tylko na potrzeby części wspólnych", "uchwala-fotowoltaika.pdf", 1, "foto-pdf"),
  doc("Monitoring", "Regulamin funkcjonowania monitoringu wizyjnego nieruchomości", "regulamin-monitoring.pdf", 5, "mon-cop")) +
 docs("Statut", doc("Statut Spółdzielni", "Tekst jednolity z 6 czerwca 2018 r.", "statut-Tekst-jednolity-2018-bez-koloru.pdf", 22, "statut-Tekst-jednolity-2018-bez-koloru-preview"),
  extra='<details class="stare"><summary>Starsze wersje statutu: 2013, 2010, 2008</summary><ul>' + doc("Statut 2013", "Tekst jednolity z 29 kwietnia 2013 r.", "Statut_ob_29.04.2013.pdf", 23, "Statut_ob_29.04.2013-preview") + doc("Statut 2010", "Tekst jednolity z 21 czerwca 2010 r.", "Statut_ob_21.06.10.pdf", 22, "Statut_ob_21.06.10-preview") + doc("Statut 2008", "Tekst jednolity z 7 lipca 2008 r.", "Statut_ob_09.07.08.pdf", 22, "Statut_ob_09.07.08-preview") + "</ul></details>") +
 docs("Praca Spółdzielni",
  doc("Fundusz remontowy", "Regulamin tworzenia i wydatkowania funduszu, 2011", "REGUL-FUND-REMONT.pdf", 3, "tworzenie-reg"),
  doc("Plan remontów", "Regulamin tworzenia planu. Uchwała Rady Nadzorczej nr 10/2016", "REGULAMIN-PLAN-REMONTOW.pdf", 2, "REGULAMIN-PLAN-REMONTOW"), PRZET("Przetargi"),
  doc("Reklama na budynkach", "Regulamin działalności reklamowej i dzierżawy powierzchni", "regulamin-reklam.pdf", 3, "reg-wod-cop"),
  doc("Praca Zarządu", "Regulamin pracy Zarządu", "Regulamin_pracy__Zarzadu_SBMPP_2010.pdf", 4, "Regulamin_pracy__Zarzadu_SBMPP_2010-preview")) +
 '<div class="brak" hidden><p>Nie ma dokumentu „<b></b>”. Wpisz krótsze słowo, na przykład „woda”, albo zadzwoń do biura: <a href="tel:+48815328443">81 532 84 43</a>.</p></div></div>', "p-dok")

# ------------------------------------------------------------------ przetargi
page("przetargi", "Przetargi", f'''<div class="w wask"><header><h1>Postępowania przetargowe</h1><p class="lead">Obecnie nie prowadzimy żadnego przetargu. Gdy ogłosimy nowy, wymagania, terminy i dokumenty będą na tej stronie.</p><div class="podwojna"></div></header>
{docs("Zasady", PRZET("Regulamin organizowania przetargów"))}</div>''', "p-przet")

# ------------------------------------------------------------------ rada i zarząd
O = lambda n, r, d="": f'<li><b>{n}</b><span>{r}</span>{f"<small>{d}</small>" if d else ""}</li>'
page("rada-i-zarzad", "Rada i Zarząd", f'''<div class="w wask"><header><h1>Rada i Zarząd</h1></header>
<div class="tablica">
  <section class="pudlo"><h2>Rada Nadzorcza SBMPP</h2><ul class="osoby">{O("Paweł Cichosz","Przewodniczący")}{O("Jan Miełgieś","Zastępca Przewodniczącego")}{O("Waldemar Szczepanik","Sekretarz")}{O("Anna Michalec","Członek")}{O("Agnieszka Hunek-Gruszka","Członek")}{O("Krzysztof Flis","Członek")}{O("Krzysztof Wójcicki","Członek")}</ul>
    <div class="komisja"><h3>Komisja Rewizyjna Rady Nadzorczej</h3><ul class="osoby">{O("Krzysztof Flis","Przewodniczący")}{O("Anna Michalec","Członek")}{O("Agnieszka Hunek-Gruszka","Członek")}</ul></div></section>
  <i class="lacznik"></i>
  <section class="pudlo"><h2>Zarząd SBMPP</h2><ul class="osoby zarzad">{O("Agnieszka Pupek","Prezes Zarządu","licencjonowany zarządca nieruchomości, nr licencji 19579")}{O("Ewa Bobrzyk","Członek Zarządu","uprawnienia budowlane 32/Lb/97")}{O("Jacek Sławiński","Członek Zarządu","licencjonowany zarządca nieruchomości, nr licencji 19611")}</ul>
    <p class="mail"><a href="mailto:zarzad@sbmpp.lublin.pl">zarzad@sbmpp.lublin.pl</a></p></section>
</div></div>''', "p-rada")

# ------------------------------------------------------------------ strefa
page("strefa", "Strefa mieszkańca", f'''<div class="strefa"><div class="str-karta"><div class="karta">
  <h1>Strefa mieszkańca</h1><p>Dla osób, które wyraziły chęć dostępu i zostały zweryfikowane. <b>Dane do logowania wysłaliśmy e-mailem.</b></p>
  <a class="btn" href="https://www.sb-mpp.lublin.pl/login.php" target="_blank" rel="noopener">Przejdź do logowania</a><p class="maly">Otworzy się strona sb-mpp.lublin.pl</p>
  <div class="podwojna"></div>
  <p>Nie masz jeszcze dostępu? Zgłoś się do biura:</p><p class="kontakty"><a href="tel:+48815328443">81 532 84 43</a><a href="mailto:sekretariat@sbmpp.lublin.pl">sekretariat@sbmpp.lublin.pl</a></p>
</div></div><div class="str-foto"><figure class="passe">{rys("solna-5", ar="1.08")}</figure></div></div>''', "p-strefa")

# ------------------------------------------------------------------ ogłoszenia
page("ogloszenia", "Ogłoszenia", '''<div class="w"><header><h1>Ogłoszenia</h1><p class="lead">Najnowsze informacje z życia Spółdzielni.</p><div class="podwojna"></div></header>
<a class="glowne" href="ogloszenie-walne.html"><div class="kartka"><b>29</b><span>czerwca 2026</span><small>poniedziałek, 16:30</small><i class="stempel">Termin minął</i></div>
  <div class="gl-txt"><h2>Walne Zgromadzenie</h2><p>Zawiadomienie o Walnym Zgromadzeniu członków Spółdzielni. Sala Konferencyjna budynku Polskich Kolei Państwowych, ul. Okopowa 5, I piętro.</p><p class="kto-pisze">Zarząd SBMPP</p></div></a>
<a class="wiersz" href="#"><div><h2>Jubileusz 100-lecia</h2><p>100 lat tradycji, bezpieczeństwa i wspólnoty</p><p class="kto-pisze">Zarząd SBMPP</p></div><img src="assets/film-telefon-koniec.jpg" width="960" height="566" alt="Rysunek Lublina w kolorach" loading="lazy"></a></div>''', "p-ogl")

page("ogloszenie-walne", "Walne Zgromadzenie", '''<article class="w art"><header class="srodek"><h1>Walne Zgromadzenie</h1><p class="lead">Zawiadomienie o Walnym Zgromadzeniu SBMPP w Lublinie dnia 29 czerwca 2026 r. o godz. 16:30</p><span class="stempel">Termin minął</span></header>
  <dl class="ramka fakty" data-farba>
    <div><dt>Kiedy</dt><dd>poniedziałek, 29 czerwca 2026 r., godz. 16:30</dd></div>
    <div><dt>Gdzie</dt><dd>ul. Okopowa 5, I piętro<small>Sala Konferencyjna budynku Polskich Kolei Państwowych</small></dd></div>
    <div><dt>Dokumenty do wglądu</dt><dd>biuro, ul. Graniczna 23<small>na 14 dni przed zgromadzeniem</small></dd></div>
    <div><dt>Pełnomocnik</dt><dd><a href="assets/dok/wzor-pelnomocnictwa-i-oswiadczenia-walne-zgromadzenie.pdf" target="_blank">wzór pełnomocnictwa i oświadczenia</a><small>PDF, 2 strony</small></dd></div>
  </dl>
  <div class="proza">
    <p>Na podstawie § 53 i § 55 ust. 1 Statutu Spółdzielni Zarząd zwołuje <b>na dzień 29 czerwca 2026 r. o godz. 16:30</b> Walne Zgromadzenie Członków Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie, które odbędzie się w Sali Konferencyjnej <b>budynku Polskich Kolei Państwowych, ul. Okopowa 5, I piętro.</b></p>
    <h2>Porządek obrad</h2>
    <ol class="porzadek">
      <li>Otwarcie zebrania i wybór Prezydium.</li>
      <li>Wybór komisji:<ol><li>mandatowo-skrutacyjnej,</li><li>uchwał i wniosków.</li></ol></li>
      <li>Sprawdzenie przez Przewodniczącego Zgromadzenia, czy Walne Zgromadzenie zostało zwołane zgodnie z przepisami Prawa spółdzielczego i Statutu.</li>
      <li>Odczytanie listy pełnomocnictw.</li><li>Przyjęcie porządku obrad.</li><li>Przyjęcie protokołu z poprzedniego Walnego Zgromadzenia.</li>
      <li>Sprawozdanie z działalności Zarządu Spółdzielni za 2025 r.</li><li>Informacja z realizacji wniosków przyjętych na poprzednim Walnym Zgromadzeniu.</li>
      <li>Sprawozdanie z wyników finansowych Spółdzielni za rok 2025.</li><li>Przedstawienie sprawozdania Rady Nadzorczej za rok 2025.</li><li>Dyskusja dotycząca pkt. 6, 7, 8, 9 i 10.</li>
      <li>Podjęcie uchwał w następujących sprawach:<ol><li>zatwierdzenia sprawozdania Zarządu Spółdzielni z działalności za 2025 r.,</li><li>zatwierdzenia sprawozdania finansowego za 2025 r.,</li><li>zatwierdzenia sprawozdania Rady Nadzorczej za 2025 r.,</li><li>podziału nadwyżki przychodu nad kosztami za 2025 r.,</li><li>udzielenia absolutorium członkom Zarządu Spółdzielni za 2025 r.,</li><li>zmian w Statucie,</li><li>zmian w Regulaminie Rady Nadzorczej Spółdzielni.</li></ol></li>
      <li>Wybór członków Rady Nadzorczej.</li><li>Przedstawienie zgłoszonych w toku zebrania wniosków.</li><li>Sprawozdanie komisji mandatowo-skrutacyjnej.</li><li>Sprawozdanie komisji uchwał i wniosków.</li><li>Zakończenie obrad.</li>
    </ol>
    <h2>Dokumenty do wglądu</h2>
    <p>Wszelkie sprawozdania i projekty uchwał, o których mowa w art. 89 ustawy Prawo spółdzielcze oraz art. 8³ ust. 6 i ust. 10 zdanie 2 ustawy o spółdzielniach mieszkaniowych, a które będą przedmiotem obrad, wykłada się w biurze Spółdzielni przy ul. Granicznej 23 w Lublinie, na 14 dni przed terminem Walnego Zgromadzenia. Każdy członek spółdzielni ma prawo zapoznać się z tymi dokumentami.</p>
    <p class="podpisano">Z wyrazami szacunku<br><i>Administracja SBMPP</i></p>
  </div></article>''', "p-art", active="ogloszenia")

# ------------------------------------------------------------------ historia
def dom(k, txt="", ar=None):
    w, h = ZR[k]
    return f'<figure class="dom" id="{k}"><h3>{nazwa(k)}</h3><button type="button" data-zoom="assets/domy/{k}.avif" data-opis="{nazwa(k)}, {BY[k][3]}" aria-label="Powiększ zdjęcie: {nazwa(k)}">{rys(k, alt="", ar=ar)}</button>{f"<p>{txt}</p>" if txt else ""}</figure>'
def rok(r, body, typ=""): return f'<article class="rok {typ} @@">{f'<h2 id="r{r}"><span>{r}</span></h2>' if r else ""}<div class="tresc">{body}</div></article>'
cyt = lambda t: f'<blockquote>{t}</blockquote>'
WPIS = [
 rok(1925, f'''<p class="tak">Tak to się zaczęło...</p><button type="button" class="rama" data-zoom="assets/statut-1925.jpg" data-opis="Statut z 1925 roku" aria-label="Powiększ skan statutu"><img src="assets/statut-framed.avif" alt="Pierwsza strona drukowanego statutu z 1925 roku w ozdobnej ramie"></button>
   <p>Skan pierwszej strony oryginalnego Statutu Spółdzielczego Stowarzyszenia Budowlano-Mieszkaniowego Urzędników Państwowych w Lublinie z 1925 r. Dokument pochodzi ze zbiorów bibliotecznych. <a href="https://polona.pl/preview/a1b52a03-14dc-4ead-980b-ff00953f30aa" target="_blank" rel="noopener">Zobacz w Polonie</a></p>''', "duzy"),
 rok("", cyt("Na czele organizacji stanęli ludzie cieszący się powszechnym szacunkiem.") + '<p>Pierwszym prezesem zarządu był inż. Adam Kaniowski, sekretarzem dr Wiktor Horodyski, skarbnikiem Lucjan Pełczyński. W skład Rady Nadzorczej Stowarzyszenia wchodzili: Stanisław Mostowski, Bronisław Szwarczyk, Roman Skalski, Stanisław Szramowicz i inni.</p>', "cytat"),
 '<p class="legenda">Przy osi stoi rok budowy. Zdjęcia pokazują domy dziś, a rysunki powstały na ich podstawie.</p>',
 rok(1927, dom("narutowicza-71", "W czasie II wojny światowej mieszkania w kamienicy zostały doszczętnie zniszczone przez pożar. Ogień nie naruszył jednak konstrukcji budynku, którego wnętrze poddano w 1950 roku generalnemu remontowi i wkrótce potem oddano do użytku."), "duzy"),
 rok(1930, dom("solna-5", "Budynek rozpoczęto we wrześniu 1927 r., a zakończono w marcu 1930 r. BGK przyznał kredyt na pokrycie 65 proc. kosztów budowy. Członkowie wpłacali wkłady w wysokości 20 proc. ceny kosztorysowej. Resztę sfinansowano z pieniędzy nabywców parcel na „Dziesiątej” pod Lublinem i w Rudzie Czechowskiej pod Puławami. Ogólny koszt budowy wyniósł 429 108 zł.", "1.35"), "duzy"),
 rok(1933, dom("chopina-8", "Budowę rozpoczęto w maju 1930 r. i do lipca 1931 r. wybudowano tylko parter z powodu braku środków finansowych. W sierpniu 1932 r. wznowiono budowę, którą zakończono w sierpniu 1933 r. Ogólny koszt wyniósł 611 600 zł, z czego 440 000 zł, czyli 72 proc., pokrył kredyt BGK. Wzniesiono czteropiętrowy budynek z 25 mieszkaniami."), "duzy"),
 '<div class="przerwana"><p>Rozwój Spółdzielni został brutalnie przerwany przez wybuch II wojny światowej, a następnie przez okres stalinowski, który nie sprzyjał niezależnym inicjatywom spółdzielczym.</p></div>',
 rok(1960, '<div class="para">' + dom("srodkowa-9", ar="1.2") + dom("narutowicza-44", ar="1.2") + '</div><p>W nowej rzeczywistości politycznej Spółdzielnia nie została znacjonalizowana ani wchłonięta przez komunalne zasoby kwaterunkowe w stopniu całkowitym, choć musiała funkcjonować w ramach gospodarki nakazowo-rozdzielczej.</p>'),
 rok(1966, dom("solna-4", ar="1.35"), "maly"),
 rok(1968, '<div class="para">' + dom("narutowicza-43", ar="1") + dom("sklodowskiej-38", ar="1") + '</div><p>Fakt, że Spółdzielnia przetrwała okres stalinowski i dotrwała jako odrębny byt prawny, stanowi o sile jej struktur organizacyjnych.</p>'),
 rok(1969, '<div class="para">' + dom("narutowicza-49", ar="1.2") + dom("uniwersytecka-8", ar="1.2") + '</div><p>Prawie wszystkie budynki Spółdzielni znajdują się w śródmieściu Lublina, co do dziś stanowi o ich unikalnej wartości.</p>'),
 rok(1970, dom("narutowicza-38-42", "Jest to jeden z najbardziej charakterystycznych budynków w zasobach Spółdzielni. Obiekt oznaczony numeracją łączoną stanowi przykład powojennej architektury uzupełniającej (plombowej).", "1.8"), "duzy"),
 rok(1972, dom("orla-5", ar="1.35"), "maly"),
 rok(1976, '<div class="para">' + dom("konopnicka-9", ar="1.1") + dom("godebskiego-6", ar="1.1") + "</div>"),
 rok(1983, dom("orla-3", ar="1.35"), "maly"), rok(1986, dom("narutowicza-31", ar="1.35"), "maly"),
 rok(1987, dom("narutowicza-33", "Budynek ten stał się w ostatnich latach wizytówką modernizacyjnych ambicji SBMPP. Położony w ścisłym centrum, podlega presji konserwatorskiej, a mimo to stał się obiektem inwestycji w odnawialne źródła energii. W 2024 roku wytypowany do montażu instalacji fotowoltaicznej."), "duzy"),
 rok(1993, dom("solna-1", ar="1.35"), "maly"), rok(1995, dom("kalinowszczyzna-66", ar="1.35"), "maly"), rok(1999, dom("graniczna-17", ar="1.35"), "maly"),
 rok(2000, dom("graniczna-23", "Budynek przy ul. Granicznej 23 pełni podwójną rolę: jest częściowo obiektem mieszkalnym, ale przede wszystkim mieści siedzibę Zarządu Spółdzielni.", "1.2"), "duzy"),
]
strona = iter("plplplplplplplplplplplplpl")
WPIS = [w.replace("@@", next(strona)) if "@@" in w else w for w in WPIS]
dalej = "".join(f'<button type="button" data-id="{k}" data-rok="{BY[k][3]}">{nazwa(k)}</button>' for k in ("uniwersytecka-8", "sklodowskiej-38", "godebskiego-6", "kalinowszczyzna-66"))
page("historia", "Historia", f'''<section class="hist-op"><div class="w"><h1>Historia</h1><p>Przesuń w dół, aby prześledzić stuletnią oś czasu naszych budynków, od historycznych kamienic po współczesne projekty.</p>
  <nav class="skok" aria-label="Lata"><a href="#r1925">1925</a><a href="#r1960">1960</a><a href="#r1983">1983</a><a href="#mapa">Mapa domów</a></nav></div><div class="ryciny" aria-hidden="true"><img src="assets/ryc-lewa.webp" alt=""><img class="kompas" src="assets/kompas.webp" alt=""><img src="assets/ryc-prawa.webp" alt=""></div></section>
<div class="os"><div class="tor" aria-hidden="true"><i></i></div>{"".join(WPIS)}</div>
<section class="zasoby" id="mapa"><div class="w zas-txt"><h2>21 domów na mapie</h2><p>Zasoby SBMPP wyraźnie koncentrują się wzdłuż ulicy Prezydenta Gabriela Narutowicza oraz przyległej ulicy Granicznej. 17 z 21 domów stoi w promieniu około pół kilometra od biura.</p></div>
  <div class="zas-in"><div class="zas-mapa">{mapa("m-domy", "zloto", (150, 90, 1330, 790), True, "Mapa domów Spółdzielni w centrum Lublina")}<p class="rok-licznik" aria-hidden="true">1925</p><button type="button" class="powtorz">Pokaż, jak rosła Spółdzielnia</button></div>
  <div class="zas-karta" aria-live="polite">{rys("narutowicza-71", ar="1.35")}<h3 data-m-nazwa>Narutowicza 71</h3><p data-m-rok>1927</p><a href="#narutowicza-71" data-m-link>Zobacz w historii</a></div></div>
  <div class="w dalej"><p>Dalej od biura:</p>{dalej}</div><p class="osm w">Mapa: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">autorzy OpenStreetMap</a></p></section>''', "p-hist",
 extra='<dialog class="podglad" aria-label="Zdjęcie"><header><b></b><button type="button">Zamknij</button></header><div class="duze"><img src="data:," alt=""></div><footer><button type="button" data-krok="-1">Poprzednie</button><span></span><button type="button" data-krok="1">Następne</button></footer></dialog>')
print("ok", *sorted(f"{p.name} {p.stat().st_size // 1024}KB" for p in OUT.glob("*.html")))
