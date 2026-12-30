"""تلوين نهائي: وهج ناعم حوالين النور، ومنحنى سينمائي، وحفظ"""
import sys, numpy as np
from PIL import Image
def blur(a, s):
    from PIL import ImageFilter
    h, w, _ = a.shape; k = 4; sm = a[:h//k*k, :w//k*k].reshape(h//k, k, w//k, k, 3).mean((1, 3)); o = np.zeros_like(a)
    for c in range(3):
        im = Image.fromarray(sm[..., c].astype(np.float32), 'F'); r = np.asarray(im); n = max(1, int(s / k)); ker = np.exp(-.5 * (np.arange(-3*n, 3*n+1) / n) ** 2); ker /= ker.sum()
        p = np.pad(r, ((3*n, 3*n), (0, 0)), 'edge'); r = sum(ker[i] * p[i:i + r.shape[0]] for i in range(len(ker))); p = np.pad(r, ((0, 0), (3*n, 3*n)), 'edge'); r = sum(ker[i] * p[:, i:i + r.shape[1]] for i in range(len(ker)))
        o[..., c] = np.asarray(Image.fromarray(r.astype(np.float32), 'F').resize((w, h), Image.BICUBIC))
    return o
def grade(a, night):
    a = np.maximum(a, 0); lm = a.max(2, keepdims=True); hi = a * np.clip((lm - (.6 if night else 1.4)) / (lm + 1e-6), 0, 1) * np.minimum(1, 5 / (lm + 1e-6)); a = a * np.minimum(1, (3 + np.log1p(np.maximum(lm - 3, 0))) / (lm + 1e-6)); g = blur(hi, 10) * .5 + blur(hi, 34) * .35 + blur(hi, 90) * .22; a = a + g * (.55 if night else .35)
    h, w, _ = a.shape; L = a.mean(2); L = L[int(h*.1):int(h*.75)]; ex = (.135 if night else .262) / np.exp(np.log(L + 1e-3).mean()); ex = np.clip(ex, .4, 2.6 if night else 1.6); a *= ex
    a = a * np.array([1.03, 1., .96] if not night else [1.0, .99, 1.06]); x = a * .8; y = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); y = np.clip(y, 0, 1) ** (1 / 2.2)
    m = y.mean(2, keepdims=True); y = m + (y - m) * (1.2 if not night else 1.14); y = np.where(y > 0, y, 0); y = y * y * (3 - 2 * y) * .32 + y * .68; yy, xx = np.mgrid[0:h, 0:w]; v = 1 - .2 * np.clip(((xx / w - .5) ** 2 * 1.5 + (yy / h - .5) ** 2 * 1.3) * 2 - .12, 0, 1); y = y * v[..., None] + np.random.default_rng(1).normal(0, .006, (h, w, 1)); return (np.clip(y, 0, 1) * 255 + .5).astype(np.uint8)
if __name__ == '__main__':
    f, w, h, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; d = np.fromfile(f, np.float32).reshape(2, h, w, 3)
    for i, n in enumerate('dn'): Image.fromarray(grade(d[i], i)).save(f'{out}_{n}.png')
