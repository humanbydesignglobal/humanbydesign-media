"""Re-cut the type wax seals: replace the sliced sides and torn scraps with a smooth,
organic wax outline that sits just inside the existing wax, shade the new edge so it
reads as a rounded rim, and centre each seal on a square transparent canvas.

usage: python3 fix_seals.py IN_IMAGE OUT_IMAGE SIZE
"""
import sys
import numpy as np
import cv2
from PIL import Image

src, dst, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = np.array(Image.open(src).convert("RGBA"))
H, W = im.shape[:2]
pad = 40
im = cv2.copyMakeBorder(im, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
a = (im[:, :, 3] > 128).astype(np.uint8)

# 1. drop torn scraps: morphological opening + keep the biggest blob
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
body = cv2.morphologyEx(a, cv2.MORPH_OPEN, k)
n, lab, stats, _ = cv2.connectedComponentsWithStats(body)
body = (lab == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.uint8)

# 2. radius of the wax edge at each angle, from the seal's centre
M = cv2.moments(body)
cx, cy = M["m10"] / M["m00"], M["m01"] / M["m00"]
N = 720
th = np.linspace(0, 2 * np.pi, N, endpoint=False)
rmax = max(im.shape) // 2 + 20
rs = np.arange(0, rmax, 0.5)
r_edge = np.zeros(N)
for i, t in enumerate(th):
    xs = (cx + rs * np.cos(t)).astype(int)
    ys = (cy + rs * np.sin(t)).astype(int)
    ok = (xs >= 0) & (xs < im.shape[1]) & (ys >= 0) & (ys < im.shape[0])
    inside = np.zeros_like(rs, bool)
    inside[ok] = body[ys[ok], xs[ok]] > 0
    out = np.where(~inside)[0]
    r_edge[i] = rs[out[0]] if len(out) else rs[-1]

# 3. the sliced sides: where the edge lies on the original image border column
x_left, x_right = pad + 0, pad + W - 1
xs_edge = cx + r_edge * np.cos(th)
cut = (xs_edge <= np.percentile(xs_edge, 0.1) + 3) | (xs_edge >= np.percentile(xs_edge, 99.9) - 3)
# widen the cut zones a little so the new outline eases in
cut = np.convolve(np.r_[cut, cut, cut].astype(float), np.ones(21), "same")[N:2 * N] > 0

# 4. smooth organic outline: keep the natural wobble, pull in the cut zones
def smooth(v, w):
    v3 = np.r_[v, v, v]
    g = np.exp(-0.5 * (np.arange(-3 * w, 3 * w + 1) / w) ** 2)
    g /= g.sum()
    return np.convolve(v3, g, "same")[N:2 * N]

base = smooth(r_edge, 6)
inset = 7.0
target = np.where(cut, base - inset, base - 1.0)
# never extend past the real wax; ease every change in gently
target = np.minimum(target, r_edge - 1.0)
r_new = smooth(target, 10)
r_new = np.minimum(r_new, smooth(r_edge, 3) - 1.0)

# 5. build the new soft mask
yy, xx = np.mgrid[0:im.shape[0], 0:im.shape[1]]
ang = (np.arctan2(yy - cy, xx - cx) % (2 * np.pi)) / (2 * np.pi) * N
r_at = np.interp(ang.ravel(), np.arange(N + 1), np.r_[r_new, r_new[0]]).reshape(ang.shape)
dist = np.hypot(xx - cx, yy - cy)
d_in = r_at - dist                      # px inside the new edge
mask = np.clip(d_in + 0.5, 0, 1)        # ~1px antialiased edge

# 6. rounded-rim shading on the new edge (only where we cut, so the original rim stays)
cut_at = np.interp(ang.ravel(), np.arange(N + 1),
                   np.r_[smooth(cut.astype(float), 8), smooth(cut.astype(float), 8)[0]]).reshape(ang.shape)
fall = np.clip(1 - d_in / 12.0, 0, 1) ** 1.6  # 0 deep inside, 1 at the edge
shade = 1 - 0.42 * fall * cut_at
rgb = im[:, :, :3].astype(np.float32) * shade[..., None]
# a faint light catch just inside the new edge on the upper side (light is from top-left)
light = np.clip(-np.sin(np.arctan2(yy - cy, xx - cx)), 0, 1)
catch = np.exp(-((d_in - 7) / 2.5) ** 2) * cut_at * light * 26
rgb = np.clip(rgb + catch[..., None], 0, 255)

alpha = im[:, :, 3].astype(np.float32) / 255 * mask
alpha[body == 0] = 0
alpha = np.clip(alpha * mask, 0, 1)
out = np.dstack([rgb, alpha * 255]).astype(np.uint8)

# 7. crop to the seal, centre on a square canvas with a small margin
ys, xs = np.where(alpha > 0.02)
out = out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
h, w = out.shape[:2]
side = int(max(h, w) * 1.04)
canvas = np.zeros((side, side, 4), np.uint8)
canvas[(side - h) // 2:(side - h) // 2 + h, (side - w) // 2:(side - w) // 2 + w] = out
img = Image.fromarray(canvas, "RGBA").resize((size, size), Image.LANCZOS)
if dst.endswith(".webp"):
    img.save(dst, quality=90, method=6)
else:
    img.save(dst)
print(dst, "cut angles:", int(cut.sum()), "of", N)
