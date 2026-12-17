"""Faithful cutout: remove only the white background that touches the image border.
No smoothing, no reshaping: every wax pixel (highlights included) is kept as it is.
Edge pixels blended with white get partial transparency and their white is un-mixed.

usage: python3 cut_white.py IMAGE OUTDIR name1 [name2 ...]   (names in reading order)
"""
import sys, os
import numpy as np
import cv2
from PIL import Image

src, outdir, names = sys.argv[1], sys.argv[2], sys.argv[3:]
rgb = np.array(Image.open(src).convert("RGB"))
f = rgb.astype(np.float32)
# how far each pixel is from white (0 = pure white)
dist = 255 - f.min(axis=2)
near_white = (dist < 18).astype(np.uint8)

# background = near-white region connected to the image border
h, w = near_white.shape
ff = near_white.copy()
mask = np.zeros((h + 2, w + 2), np.uint8)
for x, y in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
    if ff[y, x] == 1:
        cv2.floodFill(ff, mask, (x, y), 2)
bg = (ff == 2)

# alpha: 0 on background, 1 inside; edge pixels get alpha from their distance to white
alpha = np.where(bg, 0.0, 1.0).astype(np.float32)
edge = cv2.dilate(bg.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & ~bg
alpha[edge] = np.clip(dist[edge] / 60.0, 0, 1)
# un-mix white from semi-transparent edge pixels: c = a*fg + (1-a)*255
a3 = np.maximum(alpha, 1e-3)[..., None]
fg = np.clip((f - (1 - a3) * 255) / a3, 0, 255)
fg = np.where(alpha[..., None] >= 0.999, f, fg)

solid = (~bg).astype(np.uint8)
n, lab, stats, cent = cv2.connectedComponentsWithStats(solid)
order = np.argsort(-stats[1:, cv2.CC_STAT_AREA])[:len(names)] + 1
rows = sorted(order, key=lambda i: (round(cent[i][1] / (h / 3)), cent[i][0]))
os.makedirs(outdir, exist_ok=True)
for name, i in zip(names, rows):
    x, y, bw, bh = stats[i, :4]
    m = 4
    x0, y0, x1, y1 = max(0, x - m), max(0, y - m), min(w, x + bw + m), min(h, y + bh + m)
    keep = (lab[y0:y1, x0:x1] == i) | edge[y0:y1, x0:x1]
    a = alpha[y0:y1, x0:x1] * keep
    crop = np.dstack([fg[y0:y1, x0:x1], a * 255]).astype(np.uint8)
    ch, cw = crop.shape[:2]
    side = max(ch, cw)
    canvas = np.zeros((side, side, 4), np.uint8)
    canvas[(side - ch) // 2:(side - ch) // 2 + ch, (side - cw) // 2:(side - cw) // 2 + cw] = crop
    Image.fromarray(canvas, "RGBA").save(os.path.join(outdir, name + ".png"))
    print(name, side)
