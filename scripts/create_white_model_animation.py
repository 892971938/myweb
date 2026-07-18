from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps


def smoothstep(edge0: float, edge1: float, x: np.ndarray | float) -> np.ndarray | float:
    value = np.clip((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return value * value * (3.0 - 2.0 * value)


def resize_to_width(image: Image.Image, width: int) -> Image.Image:
    ratio = width / image.width
    height = int(round(image.height * ratio))
    return image.resize((width, height), Image.Resampling.LANCZOS)


def create_clay_frame(final_rgb: Image.Image) -> Image.Image:
    gray = ImageOps.grayscale(final_rgb)
    gray_np = np.asarray(gray, dtype=np.float32) / 255.0
    edge = gray.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(0.75))
    edge_np = np.asarray(edge, dtype=np.float32) / 255.0

    base = np.array([232, 229, 218], dtype=np.float32)
    shadow = np.array([160, 162, 160], dtype=np.float32)
    shade = np.clip(0.18 + gray_np * 0.92, 0, 1)[..., None]
    clay = shadow * (1.0 - shade) + base * shade

    ao = np.clip(edge_np[..., None] * 0.38, 0, 0.38)
    clay = clay * (1.0 - ao)

    # A quiet studio tint keeps the white-model pass from feeling flat.
    tint = np.array([1.02, 1.0, 0.95], dtype=np.float32)
    clay = np.clip(clay * tint, 0, 255).astype(np.uint8)
    return Image.fromarray(clay, "RGB")


def zoom_frame(image: Image.Image, zoom: float) -> Image.Image:
    if abs(zoom - 1.0) < 0.001:
        return image
    w, h = image.size
    zw, zh = int(w / zoom), int(h / zoom)
    left = (w - zw) // 2
    top = (h - zh) // 2
    cropped = image.crop((left, top, left + zw, top + zh))
    return cropped.resize((w, h), Image.Resampling.LANCZOS)


def make_frames(final_rgb: Image.Image, frame_count: int, hold_count: int) -> list[Image.Image]:
    final_np = np.asarray(final_rgb, dtype=np.float32)
    clay_np = np.asarray(create_clay_frame(final_rgb), dtype=np.float32)
    h, w = final_np.shape[:2]

    x = np.linspace(0, 1, w, dtype=np.float32)[None, :]
    y = np.linspace(0, 1, h, dtype=np.float32)[:, None]
    diagonal = x + (1.0 - y) * 0.2

    frames: list[Image.Image] = []
    for index in range(frame_count):
        t = index / max(1, frame_count - 1)
        eased = smoothstep(0.0, 1.0, t)

        threshold = -0.34 + eased * 1.56
        reveal = smoothstep(threshold, threshold + 0.24, diagonal)
        global_warmup = 0.12 * smoothstep(0.18, 0.92, eased)
        mix = np.clip(np.maximum(reveal, global_warmup), 0, 1)[..., None]

        frame = clay_np * (1.0 - mix) + final_np * mix

        stripe = np.exp(-((diagonal - threshold - 0.08) ** 2) / 0.0028)
        stripe_strength = stripe[..., None] * (1.0 - eased * 0.72) * 26.0
        frame = np.clip(frame + stripe_strength, 0, 255)

        # A tiny contrast lift lands the final pass closer to a product render.
        contrast = 1.0 + 0.06 * eased
        frame = np.clip((frame - 128.0) * contrast + 128.0, 0, 255)

        img = Image.fromarray(frame.astype(np.uint8), "RGB")
        zoom = 1.035 - 0.035 * eased
        frames.append(zoom_frame(img, zoom))

    frames.extend([final_rgb.copy() for _ in range(hold_count)])
    return frames


def save_gif(frames: list[Image.Image], path: Path, duration_ms: int) -> None:
    palette_frames = [
        frame.convert("P", palette=Image.Palette.ADAPTIVE, colors=192)
        for frame in frames
    ]
    palette_frames[0].save(
        path,
        save_all=True,
        append_images=palette_frames[1:],
        duration=duration_ms,
        loop=0,
        disposal=2,
        optimize=False,
    )


def save_apng(frames: list[Image.Image], path: Path, duration_ms: int) -> None:
    frames[0].save(
        path,
        save_all=True,
        append_images=frames[1:],
        duration=duration_ms,
        loop=0,
        optimize=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--frames", type=int, default=82)
    parser.add_argument("--hold", type=int, default=18)
    parser.add_argument("--duration", type=int, default=42)
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    source = Image.open(args.input)
    source = ImageOps.exif_transpose(source).convert("RGB")
    final = resize_to_width(source, args.width)

    frames = make_frames(final, args.frames, args.hold)
    white_model = create_clay_frame(final)

    white_model.save(out_dir / "white-model-start.png")
    final.save(out_dir / "render-final.png")
    save_apng(frames, out_dir / "white-model-to-render.apng", args.duration)
    save_gif([resize_to_width(frame, 960) for frame in frames], out_dir / "white-model-to-render-preview.gif", args.duration)

    print(out_dir / "white-model-to-render.apng")
    print(out_dir / "white-model-to-render-preview.gif")


if __name__ == "__main__":
    main()
