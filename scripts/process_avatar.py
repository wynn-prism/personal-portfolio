import cv2
import numpy as np
from PIL import Image

src = r'C:\Users\23091\.workbuddy\clipboard-images\clipboard-2026-08-25T09-10-48-225Z-f8b3ec82.jpg'
dst = r'C:\Users\23091\WorkBuddy\2026-08-25-15-31-45\public\avatar.png'

# 1. Load image
img = cv2.imread(src)
if img is None:
    raise RuntimeError('Failed to load source image')
img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
h, w = img.shape[:2]

# 2. Build initial mask using LAB color space (better for blue/skin separation)
lab = cv2.cvtColor(img, cv2.COLOR_RGB2LAB)
# Blue background in LAB: low L, high B-channel (b* positive toward yellow/blue? In OpenCV LAB: L, a (green-red), b (blue-yellow))
# Background is roughly [0, 72, 120] in RGB
bg_rgb = np.array([0, 72, 120], dtype=np.uint8).reshape(1, 1, 3)
bg_lab = cv2.cvtColor(bg_rgb, cv2.COLOR_RGB2LAB)[0, 0].astype(np.float32)

lab_f = lab.astype(np.float32)
dist_lab = np.linalg.norm(lab_f - bg_lab, axis=2)

# Also use RGB distance for fine-tuning
bg_rgb_f = bg_rgb.astype(np.float32)[0, 0]
rgb_f = img.astype(np.float32)
dist_rgb = np.linalg.norm(rgb_f - bg_rgb_f, axis=2)

# Combine: pixels that are close in LAB or RGB are background
mask = np.zeros((h, w), np.uint8)
mask[dist_lab < 45] = cv2.GC_BGD          # Sure background
mask[(dist_lab >= 45) & (dist_lab < 75)] = cv2.GC_PR_BGD  # Probably background
mask[(dist_lab >= 75) & (dist_lab < 110)] = cv2.GC_PR_FGD # Probably foreground
mask[dist_lab >= 110] = cv2.GC_FGD        # Sure foreground

# Refine with RGB: very blue-ish pixels become sure/pr_background
mask[(dist_rgb < 50) & (mask == cv2.GC_PR_FGD)] = cv2.GC_PR_BGD

# 3. Run grabCut
bgdModel = np.zeros((1, 65), np.float64)
fgdModel = np.zeros((1, 65), np.float64)
cv2.grabCut(img, mask, None, bgdModel, fgdModel, 8, cv2.GC_INIT_WITH_MASK)

# 4. Extract foreground mask
mask2 = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)

# 5. Clean edges
# Remove small isolated blobs first
num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(mask2, connectivity=8)
if num_labels > 1:
    largest = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    mask2 = (labels == largest).astype(np.uint8) * 255

# Fill holes in the foreground mask (hair often has internal gaps)
# Method: invert mask, remove small background holes
inv = 255 - mask2
num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(inv, connectivity=8)
# Label 0 is the outer background; fill small components
for i in range(1, num_labels):
    if stats[i, cv2.CC_STAT_AREA] < 800:
        mask2[labels == i] = 255

# Close small gaps at boundary with small kernel
kernel = np.ones((3, 3), np.uint8)
mask2 = cv2.morphologyEx(mask2, cv2.MORPH_CLOSE, kernel, iterations=2)
# Slight dilation to preserve wispy hair edges
mask2 = cv2.dilate(mask2, kernel, iterations=1)

# 6. Feather / smooth edges with moderate blur
mask2 = cv2.GaussianBlur(mask2, (5, 5), 0)

# 7. Remove blue fringe: for pixels near the edge with alpha between 10-220, shift color away from blue
rgba = cv2.cvtColor(img, cv2.COLOR_RGB2RGBA)
rgba[:, :, 3] = mask2

# Convert to float for processing
alpha = rgba[:, :, 3].astype(np.float32) / 255.0
# Blue fringe detection: pixels that are still somewhat transparent AND bluish
blue_score = (rgba[:, :, 2].astype(np.float32) - (rgba[:, :, 0].astype(np.float32) + rgba[:, :, 1].astype(np.float32)) / 2.0)
blue_fringe = (blue_score > 15) & (alpha > 0.05) & (alpha < 0.95)

# Reduce blue channel in fringe areas
weight = np.clip((0.95 - alpha) * 1.5, 0, 1) * blue_fringe.astype(np.float32)
rgba[:, :, 2] = np.clip(rgba[:, :, 2].astype(np.float32) - weight * 40, 0, 255).astype(np.uint8)
# Slightly increase red/yellow warmth to neutralize blue
rgba[:, :, 0] = np.clip(rgba[:, :, 0].astype(np.float32) + weight * 15, 0, 255).astype(np.uint8)
rgba[:, :, 1] = np.clip(rgba[:, :, 1].astype(np.float32) + weight * 10, 0, 255).astype(np.uint8)

# 8. Final edge feather after color correction
alpha = rgba[:, :, 3].astype(np.float32)
alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
rgba[:, :, 3] = alpha.astype(np.uint8)

# 9. Crop to content with padding
ys, xs = np.where(rgba[:, :, 3] > 20)
if len(xs) > 0:
    pad = 30
    x1 = max(0, xs.min() - pad)
    x2 = min(w, xs.max() + pad)
    y1 = max(0, ys.min() - pad)
    y2 = min(h, ys.max() + pad)
    rgba = rgba[y1:y2, x1:x2]

# 10. Save
out = Image.fromarray(rgba)
out.save(dst)
print('saved', dst, 'size', out.size)
