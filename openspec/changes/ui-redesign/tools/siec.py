"""Dwie małe sieci: rysunek konturowy (informative-drawings) i powiększanie animacji (realesr-animevideov3)."""
import torch, torch.nn as nn, torch.nn.functional as F
N = nn.InstanceNorm2d
class Res(nn.Module):
    def __init__(s, c):
        super().__init__()
        s.conv_block = nn.Sequential(nn.ReflectionPad2d(1), nn.Conv2d(c, c, 3), N(c), nn.ReLU(True), nn.ReflectionPad2d(1), nn.Conv2d(c, c, 3), N(c))
    def forward(s, x): return x + s.conv_block(x)
class Kontur(nn.Module):
    def __init__(s):
        super().__init__()
        s.model0 = nn.Sequential(nn.ReflectionPad2d(3), nn.Conv2d(3, 64, 7), N(64), nn.ReLU(True))
        s.model1 = nn.Sequential(nn.Conv2d(64, 128, 3, 2, 1), N(128), nn.ReLU(True), nn.Conv2d(128, 256, 3, 2, 1), N(256), nn.ReLU(True))
        s.model2 = nn.Sequential(*[Res(256) for _ in range(3)])
        s.model3 = nn.Sequential(nn.ConvTranspose2d(256, 128, 3, 2, 1, 1), N(128), nn.ReLU(True), nn.ConvTranspose2d(128, 64, 3, 2, 1, 1), N(64), nn.ReLU(True))
        s.model4 = nn.Sequential(nn.ReflectionPad2d(3), nn.Conv2d(64, 1, 7), nn.Sigmoid())
    def forward(s, x): return s.model4(s.model3(s.model2(s.model1(s.model0(x)))))
class Ostrzej(nn.Module):
    def __init__(s, n=16, up=4):
        super().__init__()
        b = [nn.Conv2d(3, 64, 3, 1, 1), nn.PReLU(64)]
        for _ in range(n): b += [nn.Conv2d(64, 64, 3, 1, 1), nn.PReLU(64)]
        b += [nn.Conv2d(64, 3 * up * up, 3, 1, 1)]
        s.body = nn.ModuleList(b); s.up = up; s.ps = nn.PixelShuffle(up)
    def forward(s, x):
        o = x
        for l in s.body: o = l(o)
        return s.ps(o) + F.interpolate(x, scale_factor=s.up, mode='nearest')
def wczytaj(net, plik):
    d = torch.load(plik, map_location='cpu', weights_only=True); d = d.get('params', d)
    net.load_state_dict(d); return net.eval().cuda()
