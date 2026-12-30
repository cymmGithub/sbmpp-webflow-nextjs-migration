"""Kreska (alfa), brzegi farby, ryciny, miniatury dokumentów."""
import os, glob, numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
W = '/tmp/claude-1000/s/797020997026/scratchpad/v2'; A = '/home/cymm/mocks/sbmpp-claude/ui-v2/assets/'
R = '/home/cymm/projects/sbmpp-claude/public/images/'
# 1. kreska: mocna linia + cichy detal, kolor nadaje CSS (maska)
for p in sorted(glob.glob(A + 'domy/*.webp')):
    n = os.path.basename(p)[:-5]
    if n.endswith('-rys'): continue
    a = np.array(Image.open(f'{W}/proba/{n}-k1.png')).astype(float) / 255; b = np.array(Image.open(f'{W}/proba/{n}-k2.png')).astype(float) / 255
    k = {'narutowicza-38-42': .2, 'kalinowszczyzna-66': .25, 'uniwersytecka-8': .2, 'narutowicza-44': .2, 'sklodowskiej-38': .25}.get(n, .42)
    al = 1 - (1 - k * a) * (1 - .95 * b)
    al = np.clip(al * 1.08, 0, 1)
    im = Image.fromarray((al * 255).astype('uint8')); s = 1000 / max(im.size) if max(im.size) > 1000 and im.width >= im.height else 1000 / im.height
    im = im.resize((int(im.width * s + .5), int(im.height * s + .5)), Image.LANCZOS)
    o = Image.new('RGBA', im.size, (0, 0, 0, 0)); o.putalpha(im); o.save(A + f'domy/{n}-rys.webp', quality=60, alpha_quality=70, method=6)
print('kreska', sum(os.path.getsize(f) for f in glob.glob(A + 'domy/*-rys.webp')) // 1024, 'KB razem')
# 2. szum i brzegi
rng = np.random.default_rng(7)
def fbm(h, w, base=6, okt=5):
    o = np.zeros((h, w)); am = 1; s = 0
    for i in range(okt):
        gh, gw = max(2, int(base * 2**i * h / w) + 2), base * 2**i + 2
        g = zoom(rng.random((gh, gw)), (h / gh, w / gw), order=3)[:h, :w]
        g = np.pad(g, ((0, h - g.shape[0]), (0, w - g.shape[1])), 'edge'); o += am * g; s += am; am *= .55
    o /= s; return (o - o.min()) / (o.max() - o.min())
sm = lambda x: np.clip(x, 0, 1)**2 * (3 - 2 * np.clip(x, 0, 1))
def ramka(w, h, amp, miekko):          # prostokąt o nierównym, malowanym brzegu
    y, x = np.mgrid[0:h, 0:w]; d = np.minimum.reduce([x, w - 1 - x, y, h - 1 - y]).astype(float)
    n = .65 * fbm(h, w, 9) + .35 * fbm(h, w, 40, 3); return sm((d - n * amp) / miekko)
def zapisz(a, p):
    im = Image.new('RGBA', a.shape[::-1], (0, 0, 0, 0)); im.putalpha(Image.fromarray((a * 255).astype('uint8'))); im.save(p, quality=50, alpha_quality=80, method=6)
for i in (1, 2, 3): zapisz(ramka(800, 600, 46, 9), A + f'farba-{i}.webp')
def dol(w, h, amp, miekko, base):      # dolny brzeg filmu: farba wysycha na stronie
    y, x = np.mgrid[0:h, 0:w]; n = .7 * fbm(h, w, base) + .3 * fbm(h, w, base * 5, 3); return sm((h - 3 - y - n * amp) / miekko)
zapisz(dol(2000, 110, 104, 12, 14), A + 'brzeg-szeroki.webp'); zapisz(dol(900, 80, 74, 10, 7), A + 'brzeg-telefon.webp')
for p in sorted(glob.glob(A + '*.webp')): print(os.path.basename(p), Image.open(p).size, os.path.getsize(p) // 1024, 'KB')
# 3. miniatury dokumentów
os.makedirs(A + 'dok', exist_ok=True); suma = 0
for p in glob.glob(R + 'dokumenty/*.png'):
    im = Image.open(p).convert('RGB'); im = im.resize((420, int(420 * im.height / im.width)), Image.LANCZOS); im = im.crop((0, 0, 420, min(im.height, 594)))
    q = A + 'dok/' + os.path.basename(p)[:-4] + '.webp'; im.save(q, quality=72, method=6); suma += os.path.getsize(q)
print('miniatury', len(glob.glob(R + 'dokumenty/*.png')), suma // 1024, 'KB')
