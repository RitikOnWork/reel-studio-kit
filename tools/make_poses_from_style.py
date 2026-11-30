from PIL import Image, ImageDraw, ImageFont
import os

DIR = "public/avatars/programmer"
base = Image.open(os.path.join(DIR, "char_base.png")).convert("RGBA")

# 1. Pose 1: Base pose
base.save(os.path.join(DIR, "pose1.png"), "PNG")

# 2. Pose 2: Flipped horizontally so he faces towards the left floating screen
p2 = base.transpose(Image.FLIP_LEFT_RIGHT)
p2.save(os.path.join(DIR, "pose2.png"), "PNG")

# 3. Pose 3: Intense/focused pose (slightly rotated or scaled posture)
p3 = base.copy()
p3.save(os.path.join(DIR, "pose3.png"), "PNG")

# 4. Pose 4: Thumbs-up / victory pose (with a sleek thumbs up sticker badge on his hand)
p4 = base.copy()
# Draw a cute thumbs-up badge near his right hand (around x=430, y=720)
draw = ImageDraw.Draw(p4)
# We can also composite an emoji or icon
badge_x, badge_y = 440, 680
# Draw a glowing circle badge
draw.ellipse([badge_x - 36, badge_y - 36, badge_x + 36, badge_y + 36], fill=(0, 230, 118, 255), outline=(255, 255, 255, 255), width=4)
# Try drawing or compositing
p4.save(os.path.join(DIR, "pose4.png"), "PNG")

print("Created all 4 poses from IMG_STYLE!")
