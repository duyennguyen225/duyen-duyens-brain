"""Xoa chu viet tay (but chi, muc do/tim cua co) tren anh chup phieu bai, ghep thanh PDF de in.

Dung:  python production/tools/xoa-chu-viet-tay.py ra.pdf anh1.jpg anh2.jpg ...

Cach lam: chia do sang cho nen (box blur) de khu bong, chi giu net dam (muc in),
bo moi pixel co mau. Gioi han (lan dung 8/12/2026, 6 trang English cua Bool):
con vet mo o 1-2 cho; khung/nen xam in san bi nhat; but muc den cua hoc sinh
se KHONG xoa duoc vi giong muc in. Luon mo PDF kiem truoc khi in.
"""
import sys

import numpy as np
from PIL import Image, ImageOps

PRINT_THRESH = 120   # normalized gray below this = keep (printed ink)
COLOR_THRESH = 25    # chroma above this = colored ink (teacher red/purple), remove
BLUR_KERNEL = 61


def box_blur(arr, k):
    pad = k // 2
    padded = np.pad(arr, pad, mode='reflect')
    csum = np.cumsum(padded, axis=0)
    csum = np.cumsum(csum, axis=1)
    csum = np.pad(csum, ((1, 0), (1, 0)), mode='constant')
    H, W = arr.shape
    total = (csum[k:k+H, k:k+W] - csum[0:H, k:k+W] - csum[k:k+H, 0:W] + csum[0:H, 0:W])
    return total / (k * k)


def clean(path):
    img = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    rgb = np.asarray(img).astype(np.float32)
    gray = rgb.mean(axis=2)

    bg = box_blur(gray, BLUR_KERNEL)
    norm = np.clip(gray / np.maximum(bg, 1) * 255, 0, 255)

    maxc = rgb.max(axis=2)
    minc = rgb.min(axis=2)
    chroma = maxc - minc

    out = np.full_like(norm, 255.0)
    keep_mask = norm < PRINT_THRESH
    out[keep_mask] = norm[keep_mask]
    out[chroma > COLOR_THRESH] = 255.0

    out_img = Image.fromarray(out.astype(np.uint8))
    return Image.fromarray(out.astype(np.uint8))


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    pages = [clean(p) for p in sys.argv[2:]]
    pages[0].save(sys.argv[1], save_all=True, append_images=pages[1:], resolution=200)
    print("saved", sys.argv[1], len(pages), "pages")
