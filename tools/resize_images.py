"""Create the web versions of the artworks from assets/images/Originals.

Usage (from the project folder):  python tools/resize_images.py
Needs Pillow:                     python -m pip install pillow

For each artwork this writes
  <name>_<width>.webp  gallery previews, never larger than the original
  <name>_full.webp     popup image, longest side at most FULL pixels
and prints the values to put into _data/visualcontent.yml.
"""
import os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parent.parent / "assets" / "images"
WIDTHS = (500, 1000, 1600)
COVER_WIDTHS = (500, 1000, 1600, 2400)
FULL = 2400

ARTWORKS = {
    "beterror": "Originals/beterror.png",
    "ultrafiesta": "Originals/ultrafiesta.png",
    "birds": "Originals/Birds.png",
    "epnw": "epnw_thump.jpg",  # no larger original available
    "globale": "Originals/globale.png",
    "satellites": "Originals/Satellites.png",
}
# Cover images of the Audible section, previews only
COVERS = {
    "trio_kleist": "Originals/trio_kleist.png",
    "mjut_surroundings_2": "Originals/mjut_surroundings_2.jpg",
}
HERO = "Originals/nele.jpg"


def load(path):
    """Open an image and put any transparent pixels on white."""
    image = Image.open(IMAGES / path).convert("RGBA")
    white = Image.new("RGBA", image.size, "white")
    return Image.alpha_composite(white, image).convert("RGB")


def save(image, name, **options):
    """Swap in the finished file, so a running "jekyll serve" never copies a half-written one."""
    temporary = Path(__file__).resolve().parent / f"tmp_{name}"
    image.save(temporary, **options)
    os.replace(temporary, IMAGES / name)


def resized(image, width):
    if width >= image.width:
        return image
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.LANCZOS)


def make_previews(name, image, sizes=WIDTHS):
    widths = sorted({min(w, image.width) for w in sizes})
    for width in widths:
        save(resized(image, width), f"{name}_{width}.webp", quality=82, method=5)
    return widths


def make_cover(item):
    name, source = item
    return f"{name}: widths {make_previews(name, load(source), COVER_WIDTHS)}"


def make_artwork(item):
    name, source = item
    image = load(source)
    widths = make_previews(name, image)
    scale = min(1, FULL / max(image.size))
    full = resized(image, round(image.width * scale))
    save(full, f"{name}_full.webp", quality=88, method=5)
    return f"{name}: widths {widths}, full {full.width} x {full.height}"


def make_hero():
    image = load(HERO)
    save(image, "hero.webp", quality=60, method=5)
    save(image, "hero.jpg", quality=70, optimize=True, progressive=True)
    return f"hero: {image.width} x {image.height}"


if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=4) as pool:
        hero = pool.submit(make_hero)
        for line in pool.map(make_artwork, ARTWORKS.items()):
            print(line)
        for line in pool.map(make_cover, COVERS.items()):
            print(line)
        print(hero.result())
