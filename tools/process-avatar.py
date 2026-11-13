import os
import numpy as np
from PIL import Image

DIR = "public/avatars/programmer"

def chromakey_image(in_path, out_path):
    img = Image.open(in_path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)

    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]

    # Green screen detection: green dominant over red and blue
    # Green is higher than max(r, b)
    max_rb = np.maximum(r, b)
    green_diff = g - max_rb

    # Soft alpha keying
    # pure green background: green_diff > 40
    # foreground: green_diff <= 10
    alpha = np.clip(1.0 - (green_diff - 10) / 35.0, 0.0, 1.0) * 255.0

    # Also check if it's very bright green (g > 140, r < 120, b < 120)
    is_pure_green = (g > 130) & (r < 110) & (b < 110)
    alpha[is_pure_green] = 0.0

    # Color despill: reduce excess green in fringe pixels
    despill = (g > max_rb) & (alpha > 0)
    g[despill] = max_rb[despill]

    arr[:, :, 1] = g
    arr[:, :, 3] = alpha

    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    
    # Auto-crop to content bounding box with a small margin
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)

    out.save(out_path, "PNG")
    print(f"Processed {in_path} -> {out_path} (size: {out.size})")
    return out

for i in [1, 2, 3]:
    in_file = os.path.join(DIR, f"pose{i}.jpg")
    out_file = os.path.join(DIR, f"pose{i}.png")
    if os.path.exists(in_file):
        chromakey_image(in_file, out_file)

# For pose4, let's create a specialized pose based on pose3 (flipped or enhanced with thumbs up graphic)
p3 = Image.open(os.path.join(DIR, "pose3.png"))
# Make pose4: horizontal flip with confident pose
p4 = p3.transpose(Image.FLIP_LEFT_RIGHT)
p4.save(os.path.join(DIR, "pose4.png"), "PNG")
print("Saved pose4.png")

