from PIL import Image, ImageFilter
import numpy as np
from collections import deque

def extract_character(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    arr = np.array(img)
    h, w = arr.shape[:2]
    
    # Check background: corners are near-white (r>240, g>240, b>240)
    # Let's do a breadth-first search flood-fill from all border pixels that are near-white
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    
    # Add border pixels that are near white
    for x in range(w):
        for y in [0, h - 1]:
            r, g, b = arr[y, x][:3]
            if r > 240 and g > 240 and b > 240:
                visited[y, x] = True
                queue.append((y, x))
                
    for y in range(h):
        for x in [0, w - 1]:
            if not visited[y, x]:
                r, g, b = arr[y, x][:3]
                if r > 240 and g > 240 and b > 240:
                    visited[y, x] = True
                    queue.append((y, x))

    # BFS
    while queue:
        cy, cx = queue.popleft()
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                r, g, b = arr[ny, nx][:3]
                # If it's near-white background
                # Notice the sticker has a subtle shadow / edge: r > 235, g > 235, b > 235
                if r > 242 and g > 242 and b > 242:
                    visited[ny, nx] = True
                    queue.append((ny, nx))
                    
    # The visited pixels are the outer background!
    # Set their alpha to 0
    alpha = np.where(visited, 0, 255).astype(np.uint8)
    arr[:, :, 3] = alpha
    
    out_img = Image.fromarray(arr, "RGBA")
    
    # Crop to content bounding box
    bbox = out_img.getbbox()
    if bbox:
        out_img = out_img.crop(bbox)
        
    out_img.save(output_path, "PNG")
    print(f"Saved {output_path}, new size: {out_img.size}")

extract_character("out/IMG_STYLE.jpg", "public/avatars/programmer/char_base.png")
