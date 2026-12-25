import argparse
import os
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

NAMES = [
    "carlsen",
    "kasparov",
    "fischer",
    "tal",
    "karpov",
    "capablanca",
    "alekhine",
    "anand",
    "nakamura",
    "polgar",
]

CROP_W, CROP_H = 640, 760
OUT_W, OUT_H = 600, 700
SHEET_PATH = "/home/almaz/.gemini/antigravity-cli/brain/0621c491-6612-4caa-80a1-36485a8f2534/scratch/engraved_ebony_sheet.png"

# head_box = (left, top, right, bottom) in normalized raw coordinates [0..1]
# spanning full hair + both ears + chin.
PORTRAIT_SPECS = {
    "carlsen": {
        "head_box": (0.16, 0.045, 0.89, 0.63),
        "target_head_w": 0.49,
        "target_top_y": 0.145,
        "fade_start": 0.57,
        "fade_end": 0.81,
    },
    "kasparov": {
        "head_box": (0.16, 0.03, 0.84, 0.68),
        "target_head_w": 0.45,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.84,
    },
    "fischer": {
        "head_box": (0.30, 0.095, 0.76, 0.48),
        "target_head_w": 0.45,
        "target_top_y": 0.16,
        "fade_start": 0.58,
        "fade_end": 0.86,
    },
    "tal": {
        "head_box": (0.215, 0.09, 0.785, 0.675),
        "target_head_w": 0.48,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.87,
    },
    "karpov": {
        "head_box": (0.06, 0.065, 0.87, 0.76),
        "target_head_w": 0.47,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.81,
    },
    "capablanca": {
        "head_box": (0.36, 0.10, 0.65, 0.37),
        "target_head_w": 0.42,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.87,
    },
    "alekhine": {
        "head_box": (0.33, 0.155, 0.72, 0.44),
        "target_head_w": 0.45,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.87,
    },
    "anand": {
        "head_box": (0.31, 0.095, 0.68, 0.47),
        "target_head_w": 0.44,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.86,
    },
    "nakamura": {
        "head_box": (0.17, 0.145, 0.75, 0.55),
        "target_head_w": 0.46,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.84,
    },
    "polgar": {
        "head_box": (0.25, 0.175, 0.76, 0.50),
        "target_head_w": 0.46,
        "target_top_y": 0.155,
        "fade_start": 0.58,
        "fade_end": 0.85,
    },
}

# Polygon in normalized raw coordinates of tal.jpg isolating Mikhail Tal
# cleanly from the bystander on the left (unclipped left brow/cheek/hair/chin).
TAL_KEEP_POLY_RAW = [
    (0.395, 0.06),
    (0.330, 0.095),
    (0.280, 0.155),
    (0.240, 0.215),
    (0.212, 0.265),
    (0.218, 0.310),
    (0.240, 0.355),
    (0.242, 0.415),
    (0.252, 0.485),
    (0.272, 0.560),
    (0.296, 0.640),
    (0.365, 0.695),
    (0.355, 0.770),
    (0.285, 0.895),
    (0.235, 1.000),
    (1.000, 1.000),
    (1.000, 0.000),
    (0.395, 0.000),
]


def _smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / (edge1 - edge0 + 1e-6), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def _tal_keep_mask_raw(w, h, blur_frac=0.008):
    poly_px = [(x * w, y * h) for x, y in TAL_KEEP_POLY_RAW]
    m_im = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m_im).polygon(poly_px, fill=255)
    m_im = m_im.filter(ImageFilter.GaussianBlur(radius=max(1.5, w * blur_frac)))
    return np.asarray(m_im, dtype=np.float32) / 255.0


def _compute_placement(raw_w, raw_h, spec, canvas_w=CROP_W, canvas_h=CROP_H):
    hl, ht, hr, hb = spec["head_box"]
    head_raw_w = (hr - hl) * raw_w
    scale = (spec["target_head_w"] * canvas_w) / head_raw_w
    dw = max(1, int(round(raw_w * scale)))
    dh = max(1, int(round(raw_h * scale)))
    head_cx = 0.5 * (hl + hr)
    ox = int(round(canvas_w * 0.50 - head_cx * dw))
    oy = int(round(canvas_h * spec["target_top_y"] - ht * dh))
    return ox, oy, dw, dh


def _preprocess_raw(name, im):
    arr = np.asarray(im, dtype=np.float32)
    h, w = arr.shape[:2]

    if name == "tal":
        # Replace bystander on the left with neutral wall tone sampled from Tal's right wall
        wall = arr[int(h * 0.12) : int(h * 0.40), int(w * 0.84) : int(w * 0.98)]
        wall_rgb = np.median(wall.reshape(-1, 3), axis=0)
        keep = _tal_keep_mask_raw(w, h, blur_frac=0.006)[..., None]
        arr = arr * keep + wall_rgb[None, None, :] * (1.0 - keep)

    elif name == "carlsen":
        # Softly suppress the faint white "Chess.com" / sponsor lettering on the dark t-shirt
        # so the jacket collar fades naturally into ebony without any visible text.
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        yn = yy / float(h)
        xn = xx / float(w)
        shirt_zone = (
            _smoothstep(0.755, 0.785, yn)
            * (1.0 - _smoothstep(0.97, 0.995, yn))
            * _smoothstep(0.14, 0.19, xn)
            * (1.0 - _smoothstep(0.56, 0.62, xn))
        )
        # Estimate dark charcoal t-shirt fabric color from clean band right above text
        fabric_sample = arr[int(h * 0.72) : int(h * 0.78), int(w * 0.25) : int(w * 0.50)]
        fabric_rgb = np.median(fabric_sample.reshape(-1, 3), axis=0)
        arr = arr * (1.0 - shirt_zone[..., None]) + fabric_rgb[None, None, :] * shirt_zone[..., None]

    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB")


def build_cropped_portraits():
    os.makedirs("assets/cropped", exist_ok=True)
    for name in NAMES:
        raw_path = f"assets/raw/{name}.jpg"
        im = Image.open(raw_path).convert("RGB")
        im = _preprocess_raw(name, im)
        rw, rh = im.size
        spec = PORTRAIT_SPECS[name]
        ox, oy, dw, dh = _compute_placement(rw, rh, spec, CROP_W, CROP_H)
        resized = im.resize((dw, dh), Image.LANCZOS)
        arr = np.asarray(resized, dtype=np.uint8)

        # Edge-extend seamlessly for MediaPipe SelfieSegmenter so borders never create harsh steps
        src_x = np.clip(np.arange(CROP_W) - ox, 0, dw - 1)
        src_y = np.clip(np.arange(CROP_H) - oy, 0, dh - 1)
        canvas = arr[np.ix_(src_y, src_x)]
        out_im = Image.fromarray(canvas, mode="RGB")

        # Softly blur padded outer region so edge-streaks look like natural out-of-focus background
        blurred = np.asarray(out_im.filter(ImageFilter.GaussianBlur(radius=18)), dtype=np.float32)
        inside_x = (np.arange(CROP_W) >= ox) & (np.arange(CROP_W) < ox + dw)
        inside_y = (np.arange(CROP_H) >= oy) & (np.arange(CROP_H) < oy + dh)
        inside = (inside_y[:, None] & inside_x[None, :]).astype(np.float32)
        inside_soft = np.asarray(
            Image.fromarray((inside * 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=4)),
            dtype=np.float32,
        ) / 255.0
        blended = canvas.astype(np.float32) * inside_soft[..., None] + blurred * (1.0 - inside_soft[..., None])

        out_path = f"assets/cropped/{name}.png"
        Image.fromarray(np.clip(blended, 0, 255).astype(np.uint8), mode="RGB").save(out_path)
        print(
            f"Cropped {name:10s}: raw={rw}x{rh} -> placed=({ox},{oy},{dw},{dh}) "
            f"right={ox+dw} bottom={oy+dh}"
        )


def keep_main_component(mask_float):
    """Keep only the foreground connected component containing the face center."""
    h, w = mask_float.shape
    small = mask_float[::2, ::2] > 0.35
    sh, sw = small.shape
    visited = np.zeros_like(small, dtype=bool)
    sy, sx = int(sh * 0.38), int(sw * 0.50)
    if not small[sy, sx]:
        found = False
        for dy in range(-35, 36, 2):
            for dx in range(-30, 31, 2):
                if 0 <= sy + dy < sh and 0 <= sx + dx < sw and small[sy + dy, sx + dx]:
                    sy, sx = sy + dy, sx + dx
                    found = True
                    break
            if found:
                break
    q = deque([(sy, sx)])
    visited[sy, sx] = True
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < sh and 0 <= nx < sw and small[ny, nx] and not visited[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))
    comp_im = Image.fromarray((visited * 255).astype(np.uint8), mode="L").resize((w, h), Image.BILINEAR)
    comp = np.asarray(comp_im.filter(ImageFilter.GaussianBlur(radius=2.5)), dtype=np.float32) / 255.0
    return mask_float * np.clip(comp * 1.4, 0.0, 1.0)


def _source_footprint_mask(name):
    """Build a soft mask matching the real raw-image footprint on OUT_W x OUT_H.

    Prevents any edge-extended padding from showing and feathers shoulders softly
    near raw left/right edges below the ears so jackets never terminate in hard vertical lines.
    """
    spec = PORTRAIT_SPECS[name]
    rw, rh = Image.open(f"assets/raw/{name}.jpg").size
    ox, oy, dw, dh = _compute_placement(rw, rh, spec, OUT_W, OUT_H)

    yy, xx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)
    yn = yy / float(OUT_H)

    # Distance in pixels from original raw photo rectangle edges (positive = inside)
    dl = xx - ox
    dr = (ox + dw - 1) - xx
    dt = yy - oy
    db = (oy + dh - 1) - yy

    # Keep head/ears intact; fade strongly near shoulder vertical edges
    shoulder_weight = _smoothstep(0.46, 0.62, yn)
    h_fade_px = 14.0 + 78.0 * shoulder_weight
    left_mask = _smoothstep(-2.0, h_fade_px, dl)
    right_mask = _smoothstep(-2.0, h_fade_px, dr)
    top_mask = _smoothstep(-2.0, 12.0, dt)
    bottom_mask = _smoothstep(-2.0, 46.0, db)

    fp = left_mask * right_mask * top_mask * bottom_mask

    if name == "tal":
        raw_keep = _tal_keep_mask_raw(dw, dh, blur_frac=0.006)
        keep_canvas = np.zeros((OUT_H, OUT_W), dtype=np.float32)
        sx0 = max(0, -ox)
        sy0 = max(0, -oy)
        dx0 = max(0, ox)
        dy0 = max(0, oy)
        cw = min(dw - sx0, OUT_W - dx0)
        ch = min(dh - sy0, OUT_H - dy0)
        if cw > 0 and ch > 0:
            keep_canvas[dy0 : dy0 + ch, dx0 : dx0 + cw] = raw_keep[sy0 : sy0 + ch, sx0 : sx0 + cw]
        fp = fp * keep_canvas

    return fp


def make_engraving(img_path, mask_path, out_webp, name):
    spec = PORTRAIT_SPECS[name]
    img = Image.open(img_path).convert("RGB").resize((OUT_W, OUT_H), Image.LANCZOS)
    mask_im = Image.open(mask_path).convert("L").resize((OUT_W, OUT_H), Image.LANCZOS)

    m = np.asarray(mask_im, dtype=np.float32) / 255.0
    center_val = m[OUT_H // 4 : 3 * OUT_H // 5, OUT_W // 3 : 2 * OUT_W // 3].mean()
    corner_val = 0.5 * (m[:35, :35].mean() + m[:35, -35:].mean())
    if center_val < corner_val:
        m = 1.0 - m

    # Apply real-photo footprint + soft shoulder fade + Tal bystander guard
    m = m * _source_footprint_mask(name)

    # Remove any detached background person blobs
    m = keep_main_component(m)

    # Slightly tighten & feather edge for crisp halo-free silhouette
    m = np.clip((m - 0.16) / 0.66, 0.0, 1.0)
    m_im = Image.fromarray((m * 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=1.4))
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
    lum_sharp = np.clip(lum + 0.56 * (lum - blur_small) + 0.24 * (lum - blur_med), 0.0, 1.0)

    tone = np.power(lum_sharp, 0.92)
    tone = np.clip((tone - 0.04) / 0.94, 0.0, 1.0)

    yy, xx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)

    # Fine intaglio laser-etched cross-hatch screen
    phase1 = (xx * 0.78 + yy * 0.62) * (2.0 * np.pi / 4.0) + 0.85 * np.sin(yy * 0.025 + lum * 2.4)
    phase2 = (xx * 0.78 - yy * 0.62) * (2.0 * np.pi / 4.0) + 0.55 * np.cos(xx * 0.022 + lum * 2.0)
    phase3 = yy * (2.0 * np.pi / 3.0)

    w1 = 0.5 + 0.5 * np.sin(phase1)
    w2 = 0.5 + 0.5 * np.sin(phase2)
    w3 = 0.5 + 0.5 * np.sin(phase3)

    screen1 = 0.52 * w1 + 0.36 * w2 + 0.12 * w3
    engraved = np.clip((tone - (screen1 * 0.84 + 0.06)) * 5.2 + 0.5, 0.0, 1.0)
    fine_lines = np.clip((tone - (0.65 * w1 + 0.35 * w3) * 0.80) * 4.5 + 0.48, 0.0, 1.0)

    final_l = 0.56 * engraved + 0.22 * fine_lines + 0.22 * tone
    final_l = np.clip(np.power(final_l, 0.95) * 0.96, 0.0, 1.0)

    yn = yy / float(OUT_H)
    xn = (xx - OUT_W * 0.5) / (OUT_W * 0.5)

    # Higher, smoother chest fade so portraits melt seamlessly into matte ebony cards
    fade_start = spec["fade_start"]
    fade_end = spec["fade_end"]
    bottom_fade = 1.0 - _smoothstep(fade_start, fade_end, yn)

    # Gentle horizontal shoulder vignette inside the frame so brass emblems never collide
    side_fade = 1.0 - _smoothstep(0.68, 0.96, np.abs(xn)) * _smoothstep(0.45, 0.68, yn) * 0.72
    if name == "nakamura":
        # Feather the left shirt sleeve edge below the face without touching head or hands
        left_sleeve_fade = _smoothstep(-0.73, -0.34, xn)
        side_fade = side_fade * (1.0 - (1.0 - left_sleeve_fade) * _smoothstep(0.50, 0.64, yn))

    alpha = m * bottom_fade * side_fade

    # Ebony & Brass palette: warm antique silver-ivory (240, 230, 212) -> deep warm ebony grooves (15, 12, 10)
    r_ch = np.clip(final_l * 240.0 + (1.0 - final_l) * 15.0, 0, 255)
    g_ch = np.clip(final_l * 230.0 + (1.0 - final_l) * 12.0, 0, 255)
    b_ch = np.clip(final_l * 212.0 + (1.0 - final_l) * 10.0, 0, 255)

    rgba = np.stack([r_ch, g_ch, b_ch, np.clip(alpha * 255.0, 0, 255)], axis=-1).astype(np.uint8)
    out_im = Image.fromarray(rgba, mode="RGBA")
    os.makedirs(os.path.dirname(out_webp), exist_ok=True)
    out_im.save(out_webp, format="WEBP", quality=88, method=6)
    print(f"Engraved {name:10s} -> {out_webp} ({os.path.getsize(out_webp) / 1024:.1f} KB)")


def build_contact_sheet(out_path=SHEET_PATH):
    tile_w, tile_h = 264, 326
    card_w, card_h = 248, 308
    sheet = Image.new("RGBA", (5 * tile_w, 2 * tile_h), (12, 10, 8, 255))
    draw = ImageDraw.Draw(sheet)

    for i, n in enumerate(NAMES):
        px = (i % 5) * tile_w
        py = (i // 5) * tile_h
        cy, cx = np.mgrid[0:card_h, 0:card_w].astype(np.float32)

        # Matte ebony (#100d0b = 16, 13, 11) with subtle antique brass wave glow
        glow = (
            np.exp(-((cx - 178) ** 2 + (cy - 92) ** 2) / (2 * 68**2)) * 0.44
            + np.exp(-((cx - 64) ** 2 + (cy - 130) ** 2) / (2 * 56**2)) * 0.16
        )
        wave = 0.5 + 0.5 * np.sin(cy * 0.42 + 6.0 * np.sin(cx * 0.048))
        brass = glow * (0.28 + 0.72 * wave)

        bg = np.zeros((card_h, card_w, 4), dtype=np.uint8)
        bg[..., 0] = np.clip(16 + brass * 178, 0, 255)
        bg[..., 1] = np.clip(13 + brass * 138, 0, 255)
        bg[..., 2] = np.clip(11 + brass * 72, 0, 255)
        bg[..., 3] = 255

        card = Image.fromarray(bg, mode="RGBA")
        # Draw subtle framing guide ticks at 15% and 85% width (emblem clearance check)
        p = Image.open(f"assets/portraits/{n}.webp").convert("RGBA").resize((card_w, int(round(card_w * OUT_H / OUT_W))), Image.LANCZOS)
        card.alpha_composite(p, (0, 18))
        cd = ImageDraw.Draw(card)
        cd.rectangle([0, 0, card_w - 1, card_h - 1], outline=(82, 68, 44, 140), width=1)
        cd.text((10, 8), f"{i + 1}. {n.upper()}", fill=(236, 224, 198, 255))
        sheet.paste(card, (px + 8, py + 9))

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    sheet.convert("RGB").save(out_path)
    print(f"Saved {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--crop", action="store_true", help="Rebuild assets/cropped/*.png from assets/raw/*.jpg")
    parser.add_argument("--engrave", action="store_true", help="Engrave WebPs and contact sheet")
    args = parser.parse_args()

    if args.crop:
        build_cropped_portraits()
    if args.engrave or not args.crop:
        for n in NAMES:
            make_engraving(f"assets/cropped/{n}.png", f"assets/masks/{n}.png", f"assets/portraits/{n}.webp", n)
        build_contact_sheet(SHEET_PATH)


if __name__ == "__main__":
    main()
