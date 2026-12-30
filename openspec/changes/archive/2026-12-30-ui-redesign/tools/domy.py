"""Każdy dom w dwóch warstwach o tym samym kadrze: zdjęcie i rysunek (kreska w kanale alfa)."""
import sys, os
W = '/tmp/claude-1000/s/797020997026/scratchpad/v2'
sys.path += ['/home/cymm/.local/lib/python3.14/site-packages', W + '/tools']
import torch, numpy as np, torch.nn.functional as F
from PIL import Image, ImageFilter
from siec import *
SRC = '/home/cymm/projects/sbmpp-claude/public/images/historia/'
OUT = '/home/cymm/mocks/sbmpp-claude/ui-v2/assets/domy/'
k1 = wczytaj(Kontur(), W + '/modele/lineart/sk_model.pth'); k2 = wczytaj(Kontur(), W + '/modele/lineart/sk_model2.pth')
sr = wczytaj(Ostrzej(32), W + '/modele/foto/realesr-general-x4v3.pth').half()
T = lambda im: torch.from_numpy(np.array(im)).permute(2, 0, 1)[None].float().cuda() / 255
raz = 0
for f in sorted(os.listdir(SRC)):
    if not f.endswith('__2025.jpg'): continue
    n = f[:-len('__2025.jpg')]; im = Image.open(SRC + f).convert('RGB'); w0 = im.width
    im = im.crop((4, 4, im.width - 4, im.height - 4))
    if im.width < 960:
        with torch.no_grad(): y = F.interpolate(sr(T(im).half()).float(), scale_factor=0.5, mode='area').clamp(0, 1)
        im2 = Image.fromarray((y[0].permute(1, 2, 0) * 255).round().byte().cpu().numpy())
        im = Image.blend(im.resize(im2.size, Image.LANCZOS), im2, .8)
    s = min(1200 / im.width, 1300 / im.height, 1); s = max(s, 1100 / im.width) if im.height * 1100 / im.width < 1300 else s
    im = im.resize((int(im.width * s) // 4 * 4, int(im.height * s) // 4 * 4), Image.LANCZOS)
    im.save(OUT + n + '.webp', quality=80, method=6)
    t = T(im)
    with torch.no_grad(), torch.autocast('cuda'): a = k1(t)[0, 0].float(); b = k2(t)[0, 0].float()
    for net, tag in ((a, 'k1'), (b, 'k2')):
        al = (1 - net.clamp(0, 1)).cpu().numpy(); al = np.clip((al - .06) / .80, 0, 1) ** .9
        al[:3] = 0; al[-3:] = 0; al[:, :3] = 0; al[:, -3:] = 0
        L = Image.fromarray((al * 255).astype('uint8')); L.save(f'{W}/proba/{n}-{tag}.png')
    raz += 1; print(n, w0, '->', im.size, os.path.getsize(OUT + n + '.webp') // 1024, 'KB')
print(raz)
