import cv2
import numpy as np
from PIL import Image

src = r'C:\Users\23091\.workbuddy\clipboard-images\clipboard-2026-08-25T09-10-48-225Z-f8b3ec82.jpg'
dst = r'C:\Users\23091\WorkBuddy\2026-08-25-15-31-45\public\avatar.png'

img = cv2.imread(src)
img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

# Create initial mask based on blue background distance
bg = np.array([0, 72, 120], dtype=np.float32)
dist = np.linalg.norm(img.astype(np.float32) - bg, axis=2)

mask = np.zeros(img.shape[:2], np.uint8)
mask[dist < 35] = cv2.GC_BGD
mask[dist > 70] = cv2.GC_FGD
mask[(dist >= 35) & (dist <= 70)] = cv2.GC_PR_FGD

bgdModel = np.zeros((1, 65), np.float64)
fgdModel = np.zeros((1, 65), np.float64)

cv2.grabCut(img, mask, None, bgdModel, fgdModel, 5, cv2.GC_INIT_WITH_MASK)

mask2 = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype('uint8')

# Light cleanup
kernel = np.ones((3, 3), np.uint8)
mask2 = cv2.morphologyEx(mask2, cv2.MORPH_CLOSE, kernel, iterations=1)
mask2 = cv2.morphologyEx(mask2, cv2.MORPH_OPEN, kernel, iterations=1)

# Keep largest component
num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(mask2, connectivity=8)
if num_labels > 1:
    largest = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    mask2 = (labels == largest).astype(np.uint8) * 255

# Soft feather
mask2 = cv2.GaussianBlur(mask2, (5, 5), 0)

rgba = cv2.cvtColor(img, cv2.COLOR_RGB2RGBA)
rgba[:, :, 3] = mask2

# Crop to content
ys, xs = np.where(mask2 > 10)
if len(xs) > 0:
    x1 = max(0, xs.min() - 10)
    x2 = min(img.shape[1], xs.max() + 10)
    y1 = max(0, ys.min() - 10)
    y2 = min(img.shape[0], ys.max() + 10)
    rgba = rgba[y1:y2, x1:x2]

out = Image.fromarray(rgba)
out.save(dst)
print('saved', dst, 'size', out.size)
