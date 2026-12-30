import json, math
W = '/tmp/claude-1000/s/797020997026/scratchpad/v2'
M = json.load(open(W + '/mapa.json'))
NAZWY = {'Prezydenta Gabriela Narutowicza': ('Narutowicza', [34, 74], 15), 'Graniczna': ('Graniczna', [52], 12), 'Solna': ('Solna', [50], 11), 'Orla': ('Orla', [46], 11), 'Konopnicka': ('Konopnicka', [42], 11), 'Fryderyka Chopina': ('Chopina', [30, 72], 13), 'Środkowa': ('Środkowa', [66], 10.5), 'Lipowa': ('Lipowa', [30, 70], 14), 'Okopowa': ('Okopowa', [50], 12), 'Marii Skłodowskiej-Curie': ('Skłodowskiej-Curie', [40], 13), 'Uniwersytecka': ('Uniwersytecka', [50], 12), 'Krakowskie Przedmieście': ('Krakowskie Przedmieście', [45], 15), 'Aleje Racławickie': ('Aleje Racławickie', [55], 15), 'Idziego Radziszewskiego': ('Radziszewskiego', [55], 12), 'Dolna Panny Marii': ('Dolna Panny Marii', [55], 12), 'Aleja Józefa Piłsudskiego': ('Al. Piłsudskiego', [45], 14), 'Akademicka': ('Akademicka', [50], 12), 'Muzyczna': ('Muzyczna', [50], 12), 'Józefa Sowińskiego': ('Sowińskiego', [50], 12), 'Głęboka': ('Głęboka', [50], 13), 'Henryka Raabego': ('Raabego', [50], 12), 'Peowiaków': ('Peowiaków', [50], 11), 'Kapucyńska': ('Kapucyńska', [50], 11), 'Obrońców Pokoju': ('Obrońców Pokoju', [50], 12), 'Gliniana': ('Gliniana', [30], 12), 'Rusałka': ('Rusałka', [50], 12), 'Hipoteczna': ('Hipoteczna', [50], 11), 'Górna': ('Górna', [50], 11), 'Strażacka': ('Strażacka', [50], 10)}
def svg(id_, klasa='', nasze='a', vb=None, tytul=''):
    p = t = ''
    for i, (n, (txt, gdzie, r)) in enumerate(NAZWY.items()):
        if n not in M['nazwy']: continue
        dl, L = M['nazwy'][n]
        if L[-1][0] < L[0][0]: L = L[::-1]
        p += f'<path id="{id_}-u{i}" d="M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in L) + '"/>'
        for g in gdzie: t += f'<text font-size="{r}" dy=".34em"><textPath href="#{id_}-u{i}" startOffset="{g}%">{txt}</textPath></text>'
    u = ''.join(f'<path stroke-width="{float(k) + 1.6}" class="kr" d="{d}"/>' for k, d in M['ulice'].items()) + ''.join(f'<path stroke-width="{k}" class="jz" d="{d}"/>' for k, d in M['ulice'].items())
    d = ''.join(f'<{nasze} class="nd" data-id="{k}"' + (f' href="#{k}" aria-label="{{{k}}}"' if nasze == 'a' else '') + f'><path class="wn" d="{v["d"]}"/><path class="kn" d="{v["k"]}"/></{nasze}>' for k, v in M['domy'].items())
    return (f'<svg class="mapa {klasa}" id="{id_}" viewBox="{vb or "0 0 1600 1000"}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="{tytul}"><defs>{p}</defs>'
            f'<path class="zi" d="{M["ziel"]}"/><path class="wo" d="{M["woda"]}"/><g class="ul">{u}</g><path class="pb" d="{M["pelne"]}"/><path class="kb" d="{M["reszta"]}"/><g class="nz">{t}</g><g class="ds">{d}</g></svg>')
if __name__ == '__main__':
    css = '''body{margin:0}.p{width:1600px;height:1000px;overflow:hidden}svg{display:block;width:100%;height:100%}path{fill:none;stroke-linecap:round;stroke-linejoin:round}
    .a{background:#fff}.a .zi{fill:#a9c47f;opacity:.55}.a .kr{stroke:#302f2d;opacity:.5}.a .jz{stroke:#fff}.a .pb{fill:#f3efe2}.a .kb{stroke:#302f2d;stroke-width:.8;opacity:.75}.a .wn{fill:#c9552f}.a .kn{stroke:#302f2d;stroke-width:1.4}.a text{fill:#302f2d;font-family:"Playfair Display";font-weight:600;font-style:italic;paint-order:stroke;stroke:#fff;stroke-width:4;stroke-linejoin:round;text-anchor:middle}
    .b{background:#161616}.b .zi{fill:#2a2a1f}.b .kr{stroke:#62543c;opacity:.7}.b .jz{stroke:#161616}.b .pb{fill:#1c1a17}.b .kb{stroke:#7b6e4c;stroke-width:.8;opacity:.9}.b .wn{fill:#dcc7a0}.b .kn{stroke:#fff;stroke-width:1}.b text{fill:#dcc7a0;font-family:"Playfair Display";font-weight:500;font-style:italic;paint-order:stroke;stroke:#161616;stroke-width:4;text-anchor:middle}'''
    h = f'<!doctype html><meta charset=utf-8><link rel=stylesheet href="/home/cymm/mocks/sbmpp-claude/ui-audit/assets/fonts.css"><style>{css}</style><div class="p a">{svg("a")}</div><div class="p b">{svg("b")}</div>'
    open(W + '/mapa.html', 'w').write(h.replace('/home/cymm/mocks/sbmpp-claude/ui-audit/assets/fonts.css', 'file:///home/cymm/mocks/sbmpp-claude/ui-audit/assets/fonts.css')); print(len(h) // 1024, 'KB')
