import sys, subprocess, time
W = '/tmp/claude-1000/s/797020997026/scratchpad/v2'
sys.path += ['/home/cymm/.local/lib/python3.14/site-packages', W + '/tools']
import torch, numpy as np, torch.nn.functional as F
from siec import *
SRC = '/home/cymm/projects/sbmpp-claude/public/videos/Homepage-hero.mp4'
w, h = 1280, 336
net = wczytaj(Ostrzej(), W + '/modele/film/realesr-animevideov3.pth').half()
r = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
o = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w*2}x{h*2}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-qp', '4', '-pix_fmt', 'yuv444p', W + '/film-2x.mkv'], stdin=subprocess.PIPE)
n = 0; t0 = time.time()
with torch.no_grad():
    while True:
        b = r.stdout.read(w * h * 3)
        if len(b) < w * h * 3: break
        x = torch.frombuffer(bytearray(b), dtype=torch.uint8).view(h, w, 3).permute(2, 0, 1)[None].cuda().half() / 255
        y = F.interpolate(net(x), scale_factor=0.5, mode='area').clamp(0, 1)
        o.stdin.write((y[0].permute(1, 2, 0) * 255).round().byte().cpu().numpy().tobytes()); n += 1
o.stdin.close(); o.wait(); print('klatek', n, 'sekund', round(time.time() - t0), 'MB', torch.cuda.max_memory_allocated() // 2**20)
