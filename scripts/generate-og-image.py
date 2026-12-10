from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
BACKGROUND = Path(__file__).with_name("og-background.jpg")
SIZE = (1200, 630)
BRAND = "cYHBernews"


def load_font(windows_font, fallback_font, size):
    try:
        return ImageFont.truetype(windows_font, size)
    except OSError:
        return ImageFont.truetype(fallback_font, size)


def generate():
    with Image.open(BACKGROUND) as source:
        card = ImageOps.fit(source.convert("RGB"), SIZE, Image.Resampling.LANCZOS)

    draw = ImageDraw.Draw(card)
    brand_font = load_font("segoeuib.ttf", "DejaVuSans-Bold.ttf", 80)
    topic_font = load_font("seguisb.ttf", "DejaVuSans.ttf", 35)
    text_center = 550
    brand_width = brand_font.getlength(BRAND)
    if brand_width > 470:
        # Mantener el nombre dentro del recorte cuadrado de la vista previa.
        brand_font = brand_font.font_variant(size=int(brand_font.size * 470 / brand_width))

    draw.rounded_rectangle((text_center - 26, 219, text_center + 26, 223), radius=2, fill="#54E1D9")
    draw.text((text_center, 261), BRAND, font=brand_font, fill="#F6FAFF", anchor="mt")
    draw.text((text_center, 368), "Ciberseguridad e IA", font=topic_font, fill="#BED5E8", anchor="mt")

    card.save(ROOT / "og-image.jpg", quality=89, optimize=True)
    card.save(ROOT / "og-image.png", optimize=True)


if __name__ == "__main__":
    generate()
