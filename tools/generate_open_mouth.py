from PIL import Image, ImageDraw, ImageFilter
import numpy as np

# Load base image
base = Image.open("public/avatars/programmer/char_base.png").convert("RGBA")
w, h = base.size

# Exact mouth coordinates
cx = 246.5
cy = 411.0

scale = 4
sw, sh = w * scale, h * scale
scx, scy = cx * scale, cy * scale

skin = tuple(base.getpixel((int(cx), int(cy - 10)))[:3]) + (255,)
line_color = (48, 18, 14, 255)
mouth_bg = (112, 34, 44, 255)
tongue = (255, 126, 142, 255)
teeth = (255, 255, 255, 255)

hi = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
draw = ImageDraw.Draw(hi)

# 1. Cleanly paint over the original smile line with skin color
draw.ellipse([scx - 24 * scale, scy - 9 * scale, scx + 24 * scale, scy + 8 * scale], fill=skin)

# 2. Draw cute anime open mouth shape
mw = 18.0 * scale
mh = 14.5 * scale

coords = []
coords.append((scx - mw, scy - 2 * scale))
coords.append((scx + mw, scy - 2 * scale))
for a in np.linspace(0, np.pi, 25):
    coords.append((scx + mw * np.cos(a), scy - 2 * scale + mh * np.sin(a)))

# Draw mouth cavity
draw.polygon(coords, fill=mouth_bg)

# Draw tongue at bottom
tongue_coords = []
for a in np.linspace(0.12 * np.pi, 0.88 * np.pi, 20):
    px = scx + (mw * 0.75) * np.cos(a)
    py = scy - 2 * scale + mh * 0.98 - (mh * 0.5) * np.sin(a)
    tongue_coords.append((px, py))
draw.polygon(tongue_coords, fill=tongue)

# Draw top teeth bar
draw.rectangle([scx - mw * 0.65, scy - 2 * scale, scx + mw * 0.65, scy + 2.8 * scale], fill=teeth)

# Outline
lw = int(2.6 * scale)
draw.line([(scx - mw, scy - 2 * scale), (scx + mw, scy - 2 * scale)], fill=line_color, width=lw)
for i in range(len(coords) - 2):
    draw.line([coords[i + 1], coords[i + 2]], fill=line_color, width=lw)

# Resize back down with LANCZOS
mouth_layer = hi.resize((w, h), Image.Resampling.LANCZOS)

# Composite onto base
open_img = Image.alpha_composite(base, mouth_layer)
open_img.save("public/avatars/programmer/char_open.png")
print("Perfected char_open.png!")
