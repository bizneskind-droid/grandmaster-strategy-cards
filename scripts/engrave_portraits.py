import os
from collections import deque
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

NAMES = ["carlsen","kasparov","fischer","tal","karpov","capablanca","alekhine","anand","nakamura","polgar"]
OUT_W, OUT_H = 600, 700

def keep_main_component(mask_float):
    """Keep only the foreground connected component containing the face center."""
    h, w = mask_float.shape
    # Downsample 2x for fast BFS
    small = mask_float[::2, ::2] > 0.35
    sh, sw = small.shape
    visited = np.zeros_like(small, dtype=bool)
    # Seed near center of face
    sy, sx = int(sh * 0.48), int(sw * 0.50)
    if not small[sy, sx]:
        # Search small neighborhood
        found = False
        for dy in range(-25, 26, 2):
            for dx in range(-25, 26, 2):
                if 0 <= sy+dy < sh and 0 <= sx+dx < sw and small[sy+dy, sx+dx]:
                    sy, sx = sy+dy, sx+dx
                    found = True
                    break
            if found: break
    q = deque([(sy, sx)])
    visited[sy, sx] = True
    while q:
        y, x = q.popleft()
        for ny, nx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
            if 0 <= ny < sh and 0 <= nx < sw and small[ny, nx] and not visited[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))
    comp_im = Image.fromarray((visited * 255).astype(np.uint8), mode="L").resize((w, h), Image.BILINEAR)
    comp = np.asarray(comp_im.filter(ImageFilter.GaussianBlur(radius=2.5)), dtype=np.float32) / 255.0
    return mask_float * np.clip(comp * 1.4, 0.0, 1.0)

def make_engraving(img_path, mask_path, out_webp, name):
    img = Image.open(img_path).convert("RGB").resize((OUT_W, OUT_H), Image.LANCZOS)
    mask_im = Image.open(mask_path).convert("L").resize((OUT_W, OUT_H), Image.LANCZOS)

    m = np.asarray(mask_im, dtype=np.float32) / 255.0
    center_val = m[OUT_H//3:2*OUT_H//3, OUT_W//3:2*OUT_W//3].mean()
    corner_val = 0.5 * (m[:35, :35].mean() + m[:35, -35:].mean())
    if center_val < corner_val:
        m = 1.0 - m

    # Soft horizontal vignette near outer pasted frame edges so jackets never terminate in a hard vertical line
    yy_m, xx_m = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)
    xn_m = np.abs((xx_m - OUT_W * 0.5) / (OUT_W * 0.5))
    edge_soft = 1.0 - np.clip((xn_m - 0.72) / 0.20, 0.0, 1.0)
    edge_soft = edge_soft * edge_soft * (3.0 - 2.0 * edge_soft)
    if name in ("kasparov", "karpov", "carlsen", "tal"):
        # Smooth outer vertical shoulder fade without touching faces
        yn_m = yy_m / float(OUT_H)
        shoulder_region = np.clip((yn_m - 0.35) / 0.25, 0.0, 1.0)
        m = m * (1.0 - (1.0 - edge_soft) * (0.25 + 0.75 * shoulder_region))
    if name == "tal":
        # Gently trim only the far-left strip (x < 0.14*W) if any sliver of bystander jacket remains
        left_trim = np.clip((xx_m / OUT_W - 0.12) / 0.06, 0.0, 1.0)
        m = m * left_trim

    # Remove any detached background person blobs (e.g. next to Karpov)
    m = keep_main_component(m)

    # Slightly tighten & feather edge for crisp halo-free silhouette
    m = np.clip((m - 0.16) / 0.66, 0.0, 1.0)
    m_im = Image.fromarray((m * 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=1.5))
    m = np.asarray(m_im, dtype=np.float32) / 255.0

    rgb = np.asarray(img, dtype=np.float32) / 255.0
    lum = 0.36 * rgb[..., 0] + 0.52 * rgb[..., 1] + 0.12 * rgb[..., 2]

    fg_pixels = lum[m > 0.6]
    if fg_pixels.size > 100:
        p_low = np.percentile(fg_pixels, 3)
        p_high = np.percentile(fg_pixels, 98.5)
        if p_high > p_low + 0.08:
            lum = np.clip((lum - p_low) / (p_high - p_low), 0.0, 1.0)

    lum_im = Image.fromarray((lum * 255).astype(np.uint8), mode="L")
    blur_small = np.asarray(lum_im.filter(ImageFilter.GaussianBlur(radius=1.8)), dtype=np.float32) / 255.0
    blur_med = np.asarray(lum_im.filter(ImageFilter.GaussianBlur(radius=9.0)), dtype=np.float32) / 255.0
    lum_sharp = np.clip(lum + 0.55 * (lum - blur_small) + 0.22 * (lum - blur_med), 0.0, 1.0)

    tone = np.power(lum_sharp, 0.92)
    tone = np.clip((tone - 0.04) / 0.94, 0.0, 1.0)

    yy, xx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)

    # Metallic laser-etched intaglio cross-hatch screen (matches poster.webp)
    phase1 = (xx * 0.78 + yy * 0.62) * (2.0 * np.pi / 4.1) + 0.85 * np.sin(yy * 0.025 + lum * 2.4)
    phase2 = (xx * 0.78 - yy * 0.62) * (2.0 * np.pi / 4.1) + 0.55 * np.cos(xx * 0.022 + lum * 2.0)
    phase3 = yy * (2.0 * np.pi / 3.0)

    w1 = 0.5 + 0.5 * np.sin(phase1)
    w2 = 0.5 + 0.5 * np.sin(phase2)
    w3 = 0.5 + 0.5 * np.sin(phase3)

    screen1 = 0.52 * w1 + 0.36 * w2 + 0.12 * w3
    engraved = np.clip((tone - (screen1 * 0.84 + 0.06)) * 5.2 + 0.5, 0.0, 1.0)
    fine_lines = np.clip((tone - (0.65 * w1 + 0.35 * w3) * 0.80) * 4.5 + 0.48, 0.0, 1.0)

    final_l = 0.58 * engraved + 0.22 * fine_lines + 0.20 * tone
    final_l = np.clip(np.power(final_l, 0.95) * 0.94, 0.0, 1.0)

    yn = yy / float(OUT_H)
    xn = (xx - OUT_W * 0.5) / (OUT_W * 0.5)
    bottom_fade = np.clip((0.92 - yn) / 0.30, 0.0, 1.0)
    bottom_fade = bottom_fade * bottom_fade * (3.0 - 2.0 * bottom_fade)

    side_fade = 1.0 - np.clip((np.abs(xn) - 0.72) / 0.28, 0.0, 1.0) * np.clip((yn - 0.42) / 0.35, 0.0, 1.0) * 0.68

    alpha = m * bottom_fade * side_fade

    r_ch = np.clip(final_l * 236 + 9 * (1.0 - final_l), 0, 255)
    g_ch = np.clip(final_l * 244 + 11 * (1.0 - final_l), 0, 255)
    b_ch = np.clip(final_l * 241 + 12 * (1.0 - final_l), 0, 255)

    rgba = np.stack([r_ch, g_ch, b_ch, np.clip(alpha * 255.0, 0, 255)], axis=-1).astype(np.uint8)
    out_im = Image.fromarray(rgba, mode="RGBA")
    out_im.save(out_webp, format="WEBP", quality=88, method=6)
    print(f"Engraved {name} -> {out_webp} ({os.path.getsize(out_webp)//1024} KB)")

for n in NAMES:
    make_engraving(f"assets/cropped/{n}.png", f"assets/masks/{n}.png", f"assets/portraits/{n}.webp", n)

sheet = Image.new("RGBA", (5 * 260, 2 * 320), (11, 13, 15, 255))
draw = ImageDraw.Draw(sheet)
for i, n in enumerate(NAMES):
    px = (i % 5) * 260
    py = (i // 5) * 320
    cy, cx = np.mgrid[0:304, 0:244].astype(np.float32)
    glow = np.exp(-((cx - 175)**2 + (cy - 95)**2) / (2 * 65**2)) * 0.42
    wave = 0.5 + 0.5 * np.sin((cy * 0.45 + 6 * np.sin(cx * 0.05)))
    bg = np.zeros((304, 244, 4), dtype=np.uint8)
    bg[..., 0] = np.clip(14 + glow * wave * 90, 0, 255)
    bg[..., 1] = np.clip(17 + glow * wave * 210, 0, 255)
    bg[..., 2] = np.clip(19 + glow * wave * 175, 0, 255)
    bg[..., 3] = 255
    card = Image.fromarray(bg, mode="RGBA")
    p = Image.open(f"assets/portraits/{n}.webp").convert("RGBA").resize((244, 285), Image.LANCZOS)
    card.alpha_composite(p, (0, 19))
    sheet.paste(card, (px + 8, py + 8))
    draw.text((px + 14, py + 12), f"{i+1}. {n.upper()}", fill=(200, 240, 225, 255))

sheet.convert("RGB").save("/home/almaz/.gemini/antigravity-cli/brain/0621c491-6612-4caa-80a1-36485a8f2534/scratch/engraved_sheet_v2.png")
print("Saved engraved_sheet_v2.png")
