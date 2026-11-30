from PIL import Image, ImageDraw
import os

DIR = "public/avatars/programmer"
base_closed = Image.open(os.path.join(DIR, "char_base.png")).convert("RGBA")
base_open = Image.open(os.path.join(DIR, "char_open.png")).convert("RGBA")

# Pose 1: base
base_closed.save(os.path.join(DIR, "pose1.png"), "PNG")
base_open.save(os.path.join(DIR, "pose1_open.png"), "PNG")

# Pose 2: flipped
p2_closed = base_closed.transpose(Image.FLIP_LEFT_RIGHT)
p2_open = base_open.transpose(Image.FLIP_LEFT_RIGHT)
p2_closed.save(os.path.join(DIR, "pose2.png"), "PNG")
p2_open.save(os.path.join(DIR, "pose2_open.png"), "PNG")

# Pose 3: same as 1
base_closed.save(os.path.join(DIR, "pose3.png"), "PNG")
base_open.save(os.path.join(DIR, "pose3_open.png"), "PNG")

# Pose 4: with thumbs up badge
def add_badge(img):
    out = img.copy()
    draw = ImageDraw.Draw(out)
    bx, by = 440, 680
    draw.ellipse([bx - 36, by - 36, bx + 36, by + 36], fill=(0, 230, 118, 255), outline=(255, 255, 255, 255), width=4)
    return out

p4_closed = add_badge(base_closed)
p4_open = add_badge(base_open)
p4_closed.save(os.path.join(DIR, "pose4.png"), "PNG")
p4_open.save(os.path.join(DIR, "pose4_open.png"), "PNG")

print("Generated all closed and open pose sprites!")
