# -*- coding: utf-8 -*-
"""生成 Lanyard 3D 工牌卡片的正反面贴图（与网站浅色晨雾玫瑰风格统一）"""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1000, 1500
OUT_DIR = "C:/Users/23091/WorkBuddy/2026-08-25-15-31-45/public/images"
AVATAR = "C:/Users/23091/WorkBuddy/2026-08-25-15-31-45/public/avatar.png"

ACCENT = (192, 135, 124)   # 玫瑰陶土
CYAN = (124, 154, 144)     # 雾灰绿
PINK = (226, 186, 180)     # 柔雾粉
YELLOW = (179, 137, 74)    # 暖金沙
TEXT = (43, 38, 34)        # 暖深棕
DIM = (148, 140, 130)      # 暖中灰

def font(size, bold=False):
    path = "C:/Windows/Fonts/msyhbd.ttc" if bold else "C:/Windows/Fonts/msyh.ttc"
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype("C:/Windows/Fonts/simhei.ttf", size)

def spaced(s, n=1):
    return (" " * n).join(list(s))

def base_card():
    """背景：垂直浅色渐变 + 网格 + 角落光斑"""
    top = np.array([251, 249, 246], dtype=np.float32)
    bot = np.array([238, 232, 225], dtype=np.float32)
    t = np.linspace(0, 1, H)[:, None, None]
    grad = (top[None, None, :] * (1 - t) + bot[None, None, :] * t)
    grad = np.repeat(grad, W, axis=1)
    img = Image.fromarray(grad.astype(np.uint8), "RGB").convert("RGBA")

    # 角落光斑
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-260, -260, 300, 300], fill=ACCENT + (40,))
    gd.ellipse([W - 260, H - 300, W + 280, H + 240], fill=CYAN + (34,))
    gd.ellipse([W - 200, -180, W + 220, 240], fill=PINK + (30,))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.alpha_composite(img, glow)

    # 网格线
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdr = ImageDraw.Draw(grid)
    for x in range(0, W, 100):
        gdr.line([(x, 0), (x, H)], fill=(43, 38, 34, 10))
    for y in range(0, H, 100):
        gdr.line([(0, y), (W, y)], fill=(43, 38, 34, 10))
    img = Image.alpha_composite(img, grid)
    return img

def rounded_mask(radius=64):
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, W - 1, H - 1], radius=radius, fill=255)
    return m

def draw_barcode(d, cx, y, w=560, h=72, seed=7):
    rng = np.random.RandomState(seed)
    x = cx - w / 2
    while x < cx + w / 2:
        bw = rng.choice([4, 6, 10, 14])
        if rng.rand() > 0.35:
            d.rectangle([x, y, min(x + bw, cx + w / 2), y + h], fill=TEXT + (255,))
        x += bw + rng.choice([4, 6, 8])

def gradient_ring(draw, cx, cy, r, width=8, colors=None):
    """多彩渐变圆环：多段弧线近似"""
    if colors is None:
        colors = [ACCENT, PINK, YELLOW, CYAN, ACCENT]
    segs = len(colors)
    arc = 360 / segs
    for i, c in enumerate(colors):
        draw.arc([cx - r, cy - r, cx + r, cy + r], i * arc, (i + 1) * arc + 2, fill=c + (255,), width=width)

def center_text(d, text, y, f, fill=TEXT + (255,)):
    bb = d.textbbox((0, 0), text, font=f)
    d.text(((W - (bb[2] - bb[0])) / 2, y), text, font=f, fill=fill)

# ---------------------------------------------------------------- 正面
front = base_card()
d = ImageDraw.Draw(front)

# 顶部挂绳槽
d.rounded_rectangle([430, 58, 570, 92], radius=17, fill=(43, 38, 34, 255))
d.rounded_rectangle([430, 58, 570, 92], radius=17, outline=(255, 255, 255, 130), width=2)

# 顶部小字
center_text(d, spaced("PORTFOLIO"), 128, font(26, True), DIM + (255,))
center_text(d, spaced("2026"), 164, font(22), DIM + (255,))

# 头像 + 渐变描边环
cx, cy, r = W // 2, 520, 235
gradient_ring(d, cx, cy, r, width=7)
gradient_ring(d, cx, cy, r + 14, width=2)
try:
    av = Image.open(AVATAR).convert("RGBA")
    # 按圆 contain 缩放
    scale = min((r - 20) * 2 / av.width, (r - 20) * 2 / av.height)
    av = av.resize((int(av.width * scale), int(av.height * scale)), Image.LANCZOS)
    mask = Image.new("L", (r * 2, r * 2), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, r * 2, r * 2], fill=255)
    av_bg = Image.new("RGBA", (r * 2, r * 2), (238, 232, 225, 255))
    av_bg.paste(av, ((r * 2 - av.width) // 2, (r * 2 - av.height) // 2), av)
    front.paste(av_bg, (cx - r, cy - r), mask)
except Exception as e:
    print("avatar skip:", e)

# 姓名 + 角色
center_text(d, "YOUR NAME", 820, font(88, True), TEXT + (255,))
center_text(d, "视觉设计师 · AI 设计师", 950, font(40), DIM + (255,))
center_text(d, "品牌设计师 · 视频剪辑师", 1008, font(40), DIM + (255,))

# 分隔渐变线
line = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ld = ImageDraw.Draw(line)
for x in range(160, W - 160):
    a = int(160 * math.sin(math.pi * (x - 160) / (W - 320)))
    ld.point((x, 1105), fill=ACCENT + (a,))
front = Image.alpha_composite(front, line)
d = ImageDraw.Draw(front)

center_text(d, spaced("DESIGN × AI × MOTION", 0).replace("×", " × "), 1140, font(30, True), ACCENT + (255,))

# 条形码 + 编号
draw_barcode(d, W // 2, 1245, seed=42)
center_text(d, "NO. 2026-0825-STUDIO", 1340, font(24), DIM + (255,))
center_text(d, spaced("SHANGHAI · CHINA"), 1390, font(20), DIM + (255,))

# 圆角遮罩
mask = rounded_mask()
out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
out.paste(front, (0, 0), mask)
out.save(OUT_DIR + "/lanyard-front.png")
print("front saved")

# ---------------------------------------------------------------- 背面
back = base_card()
d = ImageDraw.Draw(back)

# 顶部槽
d.rounded_rectangle([430, 58, 570, 92], radius=17, fill=(43, 38, 34, 255))
d.rounded_rectangle([430, 58, 570, 92], radius=17, outline=(255, 255, 255, 130), width=2)

# 大标题 CONTACT 带装饰括号
center_text(d, "CONTACT", 220, font(120, True), TEXT + (255,))
center_text(d, spaced("LET'S WORK TOGETHER"), 380, font(28), ACCENT + (255,))

# 联系信息行
rows = [
    ("邮箱", "your@email.com"),
    ("电话", "+86 138-0000-0000"),
    ("位置", "中国 · 上海"),
    ("状态", "可接项目 · OPEN FOR WORK"),
]
y = 520
for label, value in rows:
    d.rounded_rectangle([150, y, 290, y + 64], radius=32, fill=(246, 240, 236, 255))
    d.rounded_rectangle([150, y, 290, y + 64], radius=32, outline=(43, 38, 34, 28), width=1)
    bb = d.textbbox((0, 0), label, font=font(30, True))
    d.text((150 + (140 - (bb[2] - bb[0])) / 2, y + 14), label, font=font(30, True), fill=ACCENT + (255,))
    d.text((330, y + 14), value, font=font(34), fill=TEXT + (255,))
    y += 110

# 中部装饰大字
center_text(d, spaced("HELLO!"), 1040, font(72, True), DIM + (255,))

# 条形码
draw_barcode(d, W // 2, 1180, seed=99)
center_text(d, "THANKS FOR WATCHING", 1285, font(26, True), TEXT + (255,))
center_text(d, spaced("DESIGN WITH PASSION"), 1340, font(20), DIM + (255,))

mask = rounded_mask()
out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
out.paste(back, (0, 0), mask)
out.save(OUT_DIR + "/lanyard-back.png")
print("back saved")
