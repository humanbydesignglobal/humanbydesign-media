"""Cut Cici's wax seals (photos on cream paper) out to transparent PNGs.

usage: python3 cut_seals.py IMAGE OUTDIR name1 [name2 ...]
Seals are named in reading order (top row left to right, then the next row).
Each seal is saved as OUTDIR/<name>.png, centred on a square canvas, full resolution.
"""
import sys, os
import numpy as np
import cv2
from PIL import Image

src, outdir, names = sys.argv[1], sys.argv[2], sys.argv[3:]
rgb = np.array(Image.open(src).convert("RGB")).astype(np.int16)
R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
red = (R - G).astype(np.float32)          # cream paper ~25-35, wax 60-150

hard = (red > 52).astype(np.uint8)
hard = cv2.morphologyEx(hard, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
n, lab, stats, cent = cv2.connectedComponentsWithStats(hard)
order = np.argsort(-stats[1:, cv2.CC_STAT_AREA])[:len(names)] + 1
# reading order: by row (rounded y), then x
rows = sorted(order, key=lambda i: (round(cent[i][1] / (rgb.shape[0] / 3)), cent[i][0]))

os.makedirs(outdir, exist_ok=True)
for name, i in zip(names, rows):
    blob = (lab == i).astype(np.uint8)
    # fill glossy highlights and the light pressed motif inside the seal
    filled = blob.copy()
    cnts, _ = cv2.findContours(blob, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cv2.drawContours(filled, cnts, -1, 1, cv2.FILLED)
    # knock off the speckle where the wax meets its cast shadow, then round the outline
    k = max(9, int(min(stats[i, 2], stats[i, 3]) * 0.03)) | 1
    filled = cv2.morphologyEx(filled, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    filled = (cv2.GaussianBlur(filled.astype(np.float32), (0, 0), k / 3) > 0.5).astype(np.uint8)
    # smooth the outline, pull it 1px inside so no paper colour shows on the edge
    soft = cv2.GaussianBlur(filled.astype(np.float32), (0, 0), 1.6)
    alpha = np.clip((soft - 0.5) * 2.2 + 0.5, 0, 1)
    alpha = cv2.erode(alpha, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    x, y, w, h = cv2.boundingRect(filled)
    m = 6
    x0, y0 = max(0, x - m), max(0, y - m)
    x1, y1 = min(rgb.shape[1], x + w + m), min(rgb.shape[0], y + h + m)
    crop = np.dstack([rgb[y0:y1, x0:x1].astype(np.uint8), (alpha[y0:y1, x0:x1] * 255).astype(np.uint8)])
    ch, cw = crop.shape[:2]
    side = int(max(ch, cw) * 1.03)
    canvas = np.zeros((side, side, 4), np.uint8)
    canvas[(side - ch) // 2:(side - ch) // 2 + ch, (side - cw) // 2:(side - cw) // 2 + cw] = crop
    Image.fromarray(canvas, "RGBA").save(os.path.join(outdir, name + ".png"))
    print(name, "size", side, "at", (x, y, w, h))
