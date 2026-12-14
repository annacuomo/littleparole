#!/usr/bin/env python3
"""
crop_thumbnails.py - turn Etsy thumbnails (poster on the left, text panel on the right)
into clean 4:5 poster-only images for the website. Crop + resize only: colours are untouched.

Usage:
  python3 crop_thumbnails.py path/to/thumbnail.jpg images/days.jpg
  python3 crop_thumbnails.py path/to/thumbnail.jpg images/days.jpg --box 0.007 0.031 0.569 0.968

--box is left top right bottom as fractions of the image width/height.
The default fits the single-poster thumbnail template (e.g. the picture alphabet).
Bundle thumbnails with fanned-out posters may need a different box: try, look, adjust.
"""
import argparse
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("dst")
ap.add_argument("--box", nargs=4, type=float, default=[0.007, 0.031, 0.569, 0.968])
ap.add_argument("--width", type=int, default=960)
a = ap.parse_args()

im = Image.open(a.src).convert("RGB")
W, H = im.size
l, t, r, b = a.box
crop = im.crop((round(l * W), round(t * H), round(r * W), round(b * H)))
crop = crop.resize((a.width, round(a.width * crop.height / crop.width)), Image.LANCZOS)
crop.save(a.dst, quality=85)
print(f"saved {a.dst} ({crop.width}x{crop.height}, ratio {crop.width / crop.height:.2f}; 0.80 = 4:5)")
