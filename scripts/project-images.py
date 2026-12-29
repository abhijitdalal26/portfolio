"""Regenerate static responsive previews with Python 3 and Pillow after changing project media."""
from pathlib import Path
from PIL import Image, ImageOps
import hashlib
import io
import json
import re

root = Path(__file__).resolve().parents[1]
dest = root / "public" / "previews"
dest.mkdir(exist_ok=True)
manifest = {}
projects = (root / "lib/projects.ts").read_text(encoding="utf8")
for url in sorted(set(re.findall(r'"/projects/[^"]+?\.(?:jpg|jpeg|png|webp)"', projects))):
    url = url.strip('"')
    src = root / "public" / url[1:]
    if not src.exists() or "skydrift/" in url:
        continue
    image = ImageOps.exif_transpose(Image.open(src))
    variants = []
    for width in (480, 760, 1120, 1520):
        if width >= image.width or src.stat().st_size < 40000:
            continue
        scaled = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        scaled.save(buf, "WEBP", quality=90, method=5)
        data = buf.getvalue()
        if len(data) >= src.stat().st_size * .92:
            continue
        filename = hashlib.sha256(data).hexdigest()[:16] + ".webp"
        (dest / filename).write_bytes(data)
        variants.append(f"/previews/{filename} {width}w")
    manifest[url] = dict(width=image.width, height=image.height, variants=variants)
(root / "lib/project-images.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf8")
