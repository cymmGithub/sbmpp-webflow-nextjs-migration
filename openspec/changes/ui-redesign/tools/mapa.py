"""Mapa z danych OpenStreetMap: kreska z przeciągnięciami w narożnikach, ulice z nazwami, 21 domów jako osobne kształty."""
import json, math, random, re, sys
W = '/tmp/claude-1000/s/797020997026/scratchpad/v2'
E = json.load(open(W + '/osm/centrum.json'))['elements']; R = json.load(open(W + '/osm/rel.json'))['elements']
LON0, LAT0 = 22.5425, 51.2482; KX, KY = 69690, 111250
WX, WY = 1600, 1000                                   # metry
P = lambda p: ((p['lon'] - LON0) * KX, (LAT0 - p['lat']) * KY)
random.seed(3); j = lambda s=.35: random.uniform(-s, s)
def rdp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]; L = math.hypot(x2 - x1, y2 - y1) or 1e-9
    m, k = 0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]; d = abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / L if L > 1e-6 else math.hypot(x - x1, y - y1)
        if d > m: m, k = d, i
    return rdp(pts[:k + 1], eps)[:-1] + rdp(pts[k:], eps) if m > eps else [pts[0], pts[-1]]
def pierscien(pts, eps=.7):
    if pts[0] == pts[-1]: pts = pts[:-1]
    k = max(range(len(pts)), key=lambda i: math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]))
    return rdp(pts[:k + 1], eps)[:-1] + rdp(pts[k:] + [pts[0]], eps)[:-1]
f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.').replace('-0', '0') if abs(v) < .05 else f'{v:.1f}'.rstrip('0').rstrip('.')
def wkadrze(pts, m=20): return any(-m < x < WX + m and -m < y < WY + m for x, y in pts)
def krawedzie(r, o=1.1):                               # każda ściana jako osobna kreska, lekko przeciągnięta
    s = ''
    for a, b in zip(r, r[1:] + r[:1]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        if L < .8: continue
        k = min(o, L * .18) / L; dx, dy = (b[0] - a[0]) * k, (b[1] - a[1]) * k
        s += f'M{f(a[0] - dx + j())} {f(a[1] - dy + j())}L{f(b[0] + dx + j())} {f(b[1] + dy + j())}'
    return s
def wielokat(r): return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in r) + 'Z'
DOMY = [('chopina-8','Chopina','8'),('godebskiego-6','Godebskiego','6'),('graniczna-17','Graniczna','17'),('graniczna-23','Graniczna','23'),('konopnicka-9','Konopnicka','9'),('narutowicza-31','Narutowicza','31'),('narutowicza-33','Narutowicza','33'),('narutowicza-38-42','Narutowicza','38-42'),('narutowicza-43','Narutowicza','43'),('narutowicza-44','Narutowicza','44'),('narutowicza-49','Narutowicza','49'),('narutowicza-71','Narutowicza','71'),('orla-3','Orla','3'),('orla-5','Orla','5'),('sklodowskiej-38','Skłodowskiej','38'),('solna-1','Solna','1'),('solna-4','Solna','4'),('solna-5','Solna','5'),('srodkowa-9','Środkowa','9'),('uniwersytecka-8','Uniwersytecka','8')]
nasze, reszta = {}, []
for e in E:
    t = e.get('tags', {})
    if 'building' not in t or t['building'] in ('roof', 'garage', 'garages', 'shed'): continue
    r = [P(p) for p in e['geometry']]
    if len(r) < 4: continue
    h = next((d for d in DOMY if d[1] in t.get('addr:street', '') and t.get('addr:housenumber', '').replace(' ', '') == d[2]), None)
    if h: nasze.setdefault(h[0], []).append(pierscien(r, .4)); continue
    if wkadrze(r): reszta.append(pierscien(r))
for e in R:
    for m in e.get('members', []):
        if m.get('geometry') and len(m['geometry']) > 3 and m['geometry'][0] == m['geometry'][-1]:
            r = [P(p) for p in m['geometry']]
            if wkadrze(r): reszta.append(pierscien(r))
KL = {'primary': 13, 'secondary': 12, 'tertiary': 10, 'residential': 7.5, 'unclassified': 7.5, 'living_street': 6, 'pedestrian': 7, 'service': 0, 'primary_link': 7, 'secondary_link': 7}
ulice, sciezki, nazwy, ziel, woda = {}, '', {}, '', ''
def linia(pts): return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in rdp(pts, .8))
for e in E:
    t = e.get('tags', {}); g = [P(p) for p in e['geometry']]
    if not wkadrze(g, 60): continue
    hw = t.get('highway')
    if hw in KL and KL[hw]:
        ulice.setdefault(KL[hw], []).append(linia(g))
        if t.get('name'): nazwy.setdefault(t['name'], []).append(g)
    elif t.get('leisure') in ('park', 'garden') or t.get('natural') == 'wood' or t.get('landuse') in ('forest', 'cemetery', 'recreation_ground', 'grass'):
        if len(g) > 3:
            r = pierscien(g, 1.2); a = abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(r, r[1:] + r[:1]))) / 2
            if a > 260: ziel += wielokat(r)
    elif t.get('natural') == 'water': woda += wielokat(pierscien(g, 1))
def lacz(segs):                                       # odcinki tej samej ulicy w jedną linię pod napis
    segs = [s[:] for s in segs]; zm = True
    while zm:
        zm = False
        for a in range(len(segs)):
            for b in range(len(segs)):
                if a != b and segs[a] and segs[b]:
                    A, B = segs[a], segs[b]; d = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5
                    if d(A[-1], B[0]): n = A + B[1:]
                    elif d(A[-1], B[-1]): n = A + B[::-1][1:]
                    elif d(A[0], B[-1]): n = B + A[1:]
                    elif d(A[0], B[0]): n = B[::-1] + A[1:]
                    else: continue
                    segs[a] = n; segs[b] = []; zm = True
        segs = [s for s in segs if s]
    return max(segs, key=lambda s: sum(math.dist(p, q) for p, q in zip(s, s[1:])))
print('budynki', len(reszta), 'nasze', len(nasze), sorted(set(d[0] for d in DOMY) - set(nasze)))
out = {'w': WX, 'h': WY, 'reszta': ''.join(krawedzie(r) for r in reszta), 'pelne': ''.join(wielokat(r) for r in reszta), 'ziel': ziel, 'woda': woda,
       'ulice': {str(k): ''.join(v) for k, v in ulice.items()},
       'domy': {k: {'d': ''.join(wielokat(r) for r in v), 'k': ''.join(krawedzie(r, 1.6) for r in v), 'c': [round(sum(p[0] for r in v for p in r) / sum(len(r) for r in v), 1), round(sum(p[1] for r in v for p in r) / sum(len(r) for r in v), 1)]} for k, v in nasze.items()}, 'nazwy': {}}
for n, s in nazwy.items():
    L = lacz(s); dl = sum(math.dist(p, q) for p, q in zip(L, L[1:]))
    if dl > 90: out['nazwy'][n] = [round(dl), L]
print(sorted(((v[0], k) for k, v in out['nazwy'].items()), reverse=True)[:60])
print({k: len(v) // 1024 for k, v in (('reszta', out['reszta']), ('pelne', out['pelne']), ('ziel', ziel), ('ulice', ''.join(out['ulice'].values())))}, 'KB')
json.dump(out, open(W + '/mapa.json', 'w'))
