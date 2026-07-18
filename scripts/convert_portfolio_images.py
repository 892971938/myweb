from __future__ import annotations

import json
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageCms, ImageOps


SOURCE_DIR = Path(r"C:\Users\liuou\Desktop\新建文件夹")
OUTPUT_DIR = Path(__file__).resolve().parents[1] / "public" / "assets" / "portfolio-masonry"
EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}

THUMB_MAX_WIDTH = 1200
FULL_MAX_WIDTH = 3600
JPEG_QUALITY_THUMB = 92
JPEG_QUALITY_FULL = 96

Image.MAX_IMAGE_PIXELS = None


def srgb_profile_bytes() -> bytes:
    profile = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB"))
    return profile.tobytes()


SRGB_PROFILE = ImageCms.createProfile("sRGB")
SRGB_PROFILE_BYTES = srgb_profile_bytes()


def convert_to_srgb(image: Image.Image) -> Image.Image:
    image = ImageOps.exif_transpose(image)
    icc_profile = image.info.get("icc_profile")

    if icc_profile:
        try:
            source_profile = ImageCms.ImageCmsProfile(BytesIO(icc_profile))
            return ImageCms.profileToProfile(
                image,
                source_profile,
                SRGB_PROFILE,
                outputMode="RGB",
                renderingIntent=ImageCms.Intent.PERCEPTUAL,
            )
        except Exception:
            pass

    if image.mode == "CMYK":
        return image.convert("RGB")

    if image.mode in {"RGBA", "LA"}:
        background = Image.new("RGB", image.size, (5, 6, 7))
        alpha = image.getchannel("A") if image.mode == "RGBA" else image.getchannel(1)
        background.paste(image.convert("RGB"), mask=alpha)
        return background

    if image.mode != "RGB":
        return image.convert("RGB")

    return image.copy()


def resize_by_width(image: Image.Image, max_width: int) -> Image.Image:
    if image.width <= max_width:
        return image.copy()

    height = max(1, round(image.height * (max_width / image.width)))
    return image.resize((max_width, height), Image.Resampling.LANCZOS)


def save_jpeg(image: Image.Image, path: Path, quality: int) -> None:
    image.save(
        path,
        format="JPEG",
        quality=quality,
        optimize=True,
        progressive=True,
        subsampling=0,
        icc_profile=SRGB_PROFILE_BYTES,
    )


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    files = sorted(
        (path for path in SOURCE_DIR.iterdir() if path.suffix.lower() in EXTENSIONS),
        key=lambda path: path.name,
    )

    manifest = []
    for index, source in enumerate(files, start=1):
        image_id = f"{index:02d}"
        with Image.open(source) as original:
            original_mode = original.mode
            original_icc = bool(original.info.get("icc_profile"))
            srgb_image = convert_to_srgb(original)

        thumb = resize_by_width(srgb_image, THUMB_MAX_WIDTH)
        full = resize_by_width(srgb_image, FULL_MAX_WIDTH)

        thumb_name = f"thumb-{image_id}.jpg"
        full_name = f"full-{image_id}.jpg"
        save_jpeg(thumb, OUTPUT_DIR / thumb_name, JPEG_QUALITY_THUMB)
        save_jpeg(full, OUTPUT_DIR / full_name, JPEG_QUALITY_FULL)

        manifest.append(
            {
                "title": f"作品 {image_id}",
                "thumb": f"/assets/portfolio-masonry/{thumb_name}",
                "full": f"/assets/portfolio-masonry/{full_name}",
                "source": source.name,
                "sourceMode": original_mode,
                "sourceHasIccProfile": original_icc,
                "thumbWidth": thumb.width,
                "thumbHeight": thumb.height,
                "fullWidth": full.width,
                "fullHeight": full.height,
            }
        )

        srgb_image.close()
        thumb.close()
        full.close()

    (OUTPUT_DIR / "manifest-hires.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(f"converted {len(manifest)} images")
    for item in manifest:
        if item["sourceMode"] == "CMYK" or item["sourceHasIccProfile"]:
            print(
                f"{item['title']} | {item['sourceMode']} | ICC={item['sourceHasIccProfile']} | "
                f"{item['fullWidth']}x{item['fullHeight']}"
            )


if __name__ == "__main__":
    main()
