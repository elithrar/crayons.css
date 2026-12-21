"""Regenerate the color-independent wax marks, doodles and wordmark.

The package ships the finished WebPs. This script is only needed when changing
the illustrations. Run it with Python 3.13 and the packages in requirements.txt.
"""

import math
from itertools import pairwise
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from wax import (
    BLUE,
    INK,
    ORANGE,
    RED,
    TEAL,
    VIOLET,
    WHITE,
    YELLOW,
    Pad,
    ellipse,
    folder,
    paper,
    points,
    rotate,
    save_art,
    star,
    write_asset,
)

ROOT = Path(__file__).resolve().parents[1]

# Each path is a pen stroke unless it closes with Z. The script draws every
# stroke across several passes and leaves gaps where the paper catches the wax.
ICONS = {
    "play": ["M23 13 Q23 9 29 13 L81 45 Q89 49 81 55 L29 88 Q23 91 23 85 Z"],
    "pause": ["M23 13 L38 13 L38 87 L23 87 Z", "M62 13 L77 13 L77 87 L62 87 Z"],
    "stop": ["M19 18 L81 18 L81 82 L19 82 Z"],
    "previous": ["M82 21 L35 51 L82 81 Z", "M28 20 L19 21 L19 80 L28 81 Z"],
    "next": ["M18 21 L65 51 L18 81 Z", "M72 20 L81 21 L81 80 L72 81 Z"],
    "repeat": [
        "M14 55 Q9 26 32 25 L79 25",
        "M68 11 L84 24 L69 39",
        "M86 48 Q91 75 66 76 L19 76",
        "M32 62 L15 76 L32 91",
    ],
    "shuffle": [
        "M12 25 C55 25 45 75 85 75",
        "M12 75 C55 75 45 25 85 25",
        "M74 13 L86 25 L74 37",
        "M74 63 L86 75 L74 87",
    ],
    "volume": [
        "M13 37 L27 37 L48 17 L48 82 L27 63 L13 63 Z",
        "M62 33 Q78 49 62 67",
        "M74 19 Q104 49 74 81",
    ],
    "mute": [
        "M13 37 L27 37 L48 17 L48 82 L27 63 L13 63 Z",
        "M64 39 L86 61",
        "M87 38 L63 62",
    ],
    "list": [
        "M12 23 L78 22",
        "M12 47 L41 46",
        "M12 71 L34 70",
        "M77 69 L77 36 L91 43",
        ellipse(66, 73, 13.5, 9.6, -22),
    ],
    "wave": [
        "M12 37 L12 63",
        "M31 22 L31 78",
        "M50 10 L50 90",
        "M69 22 L69 78",
        "M88 37 L88 63",
    ],
    "microphone": [
        "M36 44 L36 25 C36 3 64 3 64 25 L64 44 C64 63 36 63 36 44 Z",
        "M20 44 C20 85 80 85 80 44",
        "M50 77 L50 92",
    ],
    "help": [
        ellipse(50, 50, 40, 40),
        "M35 39 C33 18 72 21 63 43 Q61 49 54 51 Q48 53 49 61",
        ellipse(49, 73, 2, 2),
    ],
    "info": [
        ellipse(50, 50, 40, 40),
        ellipse(49, 29, 2, 2),
        "M42 45 L50 45 L50 71",
        "M39 71 L61 71",
    ],
    "warning": ["M10 83 L50 11 L91 83 L10 83", "M50 37 L50 55", ellipse(50, 68, 2)],
    "check": ["M15 47 L40 72 L86 22"],
    "close": ["M21 21 L79 79", "M78 20 L22 80"],
    "plus": ["M19 50 L81 50", "M50 19 L50 81"],
    "minus": ["M19 50 L81 50"],
    "chevron-down": ["M19 34 L49 65 L81 34"],
    "chevron-right": ["M34 19 L65 49 L34 81"],
    "chevron-left": ["M65 19 L34 49 L65 81"],
    "chevron-up": ["M19 65 L49 34 L81 65"],
    "arrow-right": ["M12 50 L85 50", "M55 20 L85 50 L55 80"],
    "arrow-left": ["M88 50 L15 50", "M45 20 L15 50 L45 80"],
    "external": ["M21 79 L79 21", "M24 21 L79 21 L79 75"],
    "menu": ["M12 23 L88 22", "M12 50 L88 50", "M12 77 L88 78"],
    "more": [ellipse(18, 50, 5), ellipse(50, 50, 5), ellipse(82, 50, 5)],
    "search": [ellipse(40, 40, 28), "M61 61 L87 87"],
    "copy": ["M18 60 L18 14 L65 14 L65 21", "M35 36 L84 36 L84 86 L35 86 L35 36"],
    "download": [
        "M50 10 L50 63",
        "M27 43 L50 65 L73 43",
        "M16 68 L16 86 L84 86 L84 68",
    ],
    "upload": ["M50 66 L50 11", "M27 34 L50 11 L73 34", "M16 68 L16 86 L84 86 L84 68"],
    "undo": ["M43 13 L15 44 L43 70", "M16 44 C62 35 88 44 88 85"],
    "redo": ["M57 13 L85 44 L57 70", "M84 44 C38 35 12 44 12 85"],
    "pencil": [
        "M19 62 L67 15 Q73 9 79 15 L87 23 Q91 27 85 33 L38 80 L12 88 L19 62",
        "M20 61 L39 80",
        "M59 24 L76 41",
    ],
    "trash": [
        "M12 23 L88 23",
        "M38 21 L38 11 L62 11 L62 21",
        "M23 24 L27 86 L73 86 L77 24",
        "M42 42 L42 71",
        "M58 42 L58 71",
    ],
    "heart": ["M49 84 C-32 20 34 -6 50 32 C73 -9 131 22 49 84 Z"],
    "star": [star(50, 51, 41, 9, 0.52)],
    "bolt": ["M46 10 L78 10 L54 45 L75 45 L24 90 L42 55 L20 55 Z"],
    "sparkle": ["M49 9 Q54 43 88 50 Q57 53 51 90 Q44 54 10 51 Q46 44 49 9 Z"],
    "loading": [ellipse(50, 50, 36, 36, 0, -149, 137)],
    "calendar": [
        "M15 24 L85 24 L85 86 L15 86 L15 24",
        "M33 12 L33 34",
        "M67 12 L67 34",
        "M15 42 L85 42",
        "M33 58 L43 58",
        "M59 58 L69 58",
        "M33 72 L43 72",
    ],
    "home": [
        "M9 46 L50 12 L91 46",
        "M21 37 L21 85 L40 85 L40 59 L60 59 L60 85 L79 85 L79 37",
    ],
    "user": [ellipse(50, 31, 18), "M16 85 Q18 58 50 58 Q82 58 84 85"],
    "mail": ["M12 21 L88 21 L88 78 L12 78 L12 21", "M13 23 L50 52 L87 23"],
    "lock": [
        "M21 43 L79 43 L79 86 L21 86 L21 43",
        "M31 41 L31 35 C31 0 69 0 69 35 L69 41",
        "M50 59 L50 70",
    ],
    "clock": [ellipse(50, 50, 40), "M50 24 L50 50 L67 61"],
    "settings": [
        "M14 29 L86 29",
        "M14 72 L86 72",
        ellipse(39, 29, 10),
        ellipse(62, 72, 10),
    ],
}


def draw_icon(name, paths):
    p = Pad(100, 100, 239 + sum(map(ord, name)), 3)
    for path in paths:
        solid = (
            path.endswith("Z")
            if isinstance(path, str)
            else name in ("list", "more", "star", "settings")
        )
        if solid:
            p.fill(path, INK, 1, 0.91, passes=2)
        weight = (
            4.7 if solid else 10 if name in ("check", "plus", "minus", "close") else 8
        )
        p.outline(path, INK, weight, 0.91, 0.72)
    return p.image(0.8)


def atlas(name, images, columns, tile, mask=False):
    """Keep the sprite positions and the TS union in sync with the artwork."""
    rows = math.ceil(len(images) / columns)
    sheet = Image.new("RGBA", (columns * tile, rows * tile))
    entries = []
    for i, (key, image) in enumerate(images.items()):
        x, y = i % columns, i // columns
        sheet.paste(image, (x * tile, y * tile))
        entries.append(
            f'.cr-{name}[data-{name}="{key}"] {{\n  --cr-position: {100 * x / (columns - 1):.5g}% {100 * y / (rows - 1):.5g}%;\n}}'
        )
    if mask:
        alpha = sheet.getchannel("A")
        sheet = Image.new("RGBA", sheet.size, "white")
        sheet.putalpha(alpha)
    save_art(sheet, folder / (name + "s.webp"), quality=90, method=6)
    entries.insert(
        0, f".cr-{name} {{\n  --cr-grid: {columns * 100}% {rows * 100}%;\n}}"
    )
    return "\n".join(entries)


def doodle(kind, scale=1.2):
    p = Pad(140, 140, 207 + sum(map(ord, kind)), 3)
    if kind == "note":
        p.outline("M52 104 L51 35 L115 17 L118 90", BLUE, 12, 1.04, 1.41)
        p.outline("M54 47 L112 31", BLUE, 8.51, 1.13, 1.3)
        for x, y in [(34, 107), (99, 90)]:
            p.fill(ellipse(x, y, 24, 16, -24), BLUE, 1, 0.93, passes=2)
            p.outline(ellipse(x, y, 23, 15, -23), BLUE, 4.5, 0.91, 0.97)
    if kind == "bolt":
        p.obj(
            "M67 12 L109 12 L77 61 L106 60 L38 129 L60 76 L30 76 Z",
            YELLOW,
            6.3,
            INK,
            1.1,
            -33,
        )
        p.outline("M40 70 L66 70 L51 107", ORANGE, 3.79, 1.28, 1.17, 0.86)
        p.outline("M66 23 L49 50", WHITE, 4, 1.1, 1.46, 0.84)
    if kind == "star":
        p.obj(star(71, 72, 60, 11, 0.52), YELLOW, 6.11, INK, 1.08)
        p.outline("M45 111 L69 99 L103 110", ORANGE, 4.42, 1.11, 0.98, 0.71)
    if kind == "heart":
        p.obj(
            "M66 121 C-25 36 53 2 69 49 C101 0 173 58 66 121 Z",
            "#ff2960",
            6.73,
            INK,
            1.15,
        )
        p.outline("M29 58 Q29 44 43 42", WHITE, 5.9, 1.13, 1.09)
    if kind == "sparkle":
        p.obj(
            "M67 13 C76 52 90 57 121 65 Q81 75 72 125 Q59 76 18 72 Q59 58 67 13 Z",
            "#ffc51a",
            5.3,
            INK,
            1.06,
        )
    if kind == "zigzag":
        p.outline("M16 61 L45 87 L68 42 L88 87 L123 57", TEAL, 11.78, 1.14, 1.1)
    if kind == "curl":
        p.outline(
            "M16 91 Q23 47 59 51 C110 57 84 115 57 96 C36 73 79 34 122 49",
            RED,
            9.14,
            1.23,
            1.68,
        )
    if kind == "sun":
        for i in range(8):
            z = rotate([(0, 35), (0, 56 if i % 2 == 0 else 48)], i * 45 + 13, 70, 70)
            p.outline(z, ORANGE, 9, 1.04, 1.59)
        p.obj(ellipse(70, 70, 25), YELLOW, 4, ORANGE)
    if kind == "burst":
        for d in ["M24 75 L64 108", "M64 50 L84 93", "M119 41 L110 90"]:
            p.outline(d, INK, 10, 1.1, 1.22)
    if kind == "swirl":
        p.outline(
            "M22 112 C-18 28 95 -6 113 55 C137 116 45 135 41 84 C36 44 87 44 87 71 Q89 85 72 87",
            BLUE,
            9.44,
            1.05,
            1.2,
        )
    if kind == "arrow":
        p.outline(
            "M18 26 C73 30 94 98 52 85 C17 71 83 49 123 106", INK, 5.53, 0.94, 0.97
        )
        p.outline("M99 102 L124 109 L125 82", INK, 6, 0.86, 0.93)
    if kind == "flower":
        for i in range(7):
            x, y = rotate([(0, 31)], i * 360 / 7, 70, 70)[0]
            p.obj(ellipse(x, y, 17, 25, i * 360 / 7), "#ff86ba", 4.5, INK)
        p.obj(ellipse(70, 70, 18), YELLOW, 4, INK)
    if kind == "planet":
        p.obj(ellipse(70, 70, 42), VIOLET, 5.6)
        p.outline(ellipse(70, 70, 63, 11, -22), YELLOW, 7.2, 1, 0.95)
        p.outline(ellipse(70, 70, 59, 17, -22), INK, 3, 0.9, 0.95)
        p.outline("M45 52 Q53 40 62 40", WHITE, 4.2, 1, 0.8)
    if kind == "rainbow":
        for i, color in enumerate([RED, ORANGE, YELLOW, TEAL, BLUE, VIOLET]):
            p.outline(
                ellipse(70, 97, 56 - 8 * i, 57 - 8 * i, 0, 180, 360),
                color,
                10,
                0.94,
                0.92,
            )
    if kind == "kite":
        p.outline("M69 96 C100 96 61 129 115 122", INK, 5)
        p.obj("M68 8 L114 45 L69 102 L24 43 Z", "#45b6fc", 5)
        p.fill("M68 8 L111 45 L69 45 Z", YELLOW)
        p.fill("M26 44 L69 45 L69 98 Z", RED)
        p.outline("M69 10 L69 98", INK, 4)
        p.outline("M26 44 L110 45", INK, 4)
    if kind == "cassette":
        p.obj("M16 33 L124 33 L124 109 L16 109 Z", TEAL, 5.8)
        p.obj("M27 43 L113 43 L113 88 L27 88 Z", WHITE, 3.3)
        p.outline("M32 53 L108 53", RED, 6)
        p.outline("M41 71 L99 71", INK, 14)
        for x in (42, 98):
            p.obj(ellipse(x, 71, 9), WHITE, 4.1)
        p.outline("M40 106 L45 96 L95 96 L100 106", INK, 4)
    return p.image(scale)


STICKERS = [
    "note",
    "bolt",
    "star",
    "heart",
    "sparkle",
    "zigzag",
    "curl",
    "sun",
    "burst",
    "swirl",
    "arrow",
    "flower",
    "planet",
    "rainbow",
    "kite",
    "cassette",
]


def sheets():
    icons = atlas(
        "icon",
        {key: draw_icon(key, value) for key, value in ICONS.items()},
        8,
        80,
        True,
    )
    # Keep the large sheet out of the package. Only the studio uses it for
    # the downloadable, print-size postcards.
    large = Image.new("RGBA", (4 * 420, 4 * 420))
    small = {}
    for index, name in enumerate(STICKERS):
        art = doodle(name, scale=3)
        large.paste(art, ((index % 4) * 420, (index // 4) * 420))
        small[name] = art.resize((168, 168), Image.Resampling.LANCZOS)
    save_art(large, ROOT / "docs" / "stickers-large.webp", quality=87, method=4)
    stickers = atlas("sticker", small, 4, 168)
    notice = "Generated by scripts/draw.py."
    write_asset(
        ROOT / "styles" / "atlas.css", f"/* {notice} */\n{icons}\n{stickers}\n".encode()
    )
    types = [f"// {notice}"]
    for name, keys in [("iconNames", ICONS), ("stickerNames", STICKERS)]:
        lines = [f'  "{key}",' for key in keys]
        types.append(f"export const {name} = [\n" + "\n".join(lines) + "\n] as const;")
    write_asset(ROOT / "src" / "art.ts", ("\n".join(types) + "\n").encode())


def wrap(grain, axis, overlap=24):
    """Join opposite edges without leaving a light or overly smooth seam."""
    a = np.swapaxes(grain, 0, axis)
    weight = np.linspace(0, 1, overlap, dtype=np.float32)[:, None]
    # Normalize the blend so the grain keeps the same variance at the join.
    mean = grain.mean()
    blend = weight * a[:overlap] + (1 - weight) * a[-overlap:]
    join = mean + (blend - mean) / np.hypot(weight, 1 - weight)
    return np.swapaxes(np.concatenate([join, a[overlap:-overlap]]), 0, axis)


def wax():
    # Discard the dry edges of the swatch, then crossfade both seams.
    p = Pad(202, 134, 143, 3)
    p.fill("M-10 -10 L220 -10 L220 150 L-10 150 Z", INK, 1, 1.1, -32, 0.85)
    cover = np.array(p.image(2).getchannel("A"), dtype=np.float32)[4:-4, 4:-4]
    alpha = wrap(wrap((255 - cover) * 0.88, 0), 1)
    tile = Image.new("RGBA", alpha.shape[::-1], WHITE)
    tile.putalpha(Image.fromarray(np.clip(alpha, 0, 255).astype("uint8")))
    save_art(tile, folder / "wax.webp", quality=85, method=4)


def sketch():
    """One diagonal per frame. The last frame reveals the original wax in full."""
    # Keep the turns a little uneven, just as in scrawl(). Each cell is 144 x 72.
    turns = [
        (-30, 75),
        (21, -3),
        (-7, 72),
        (41, 3),
        (10, 73),
        (59, -2),
        (33, 75),
        (83, -4),
        (53, 68),
        (105, -2),
        (71, 74),
        (124, 4),
        (94, 75),
        (146, -3),
        (114, 71),
        (168, 0),
    ]
    ink = np.zeros((72, 144), np.uint8)
    frames = []
    for start, end in pairwise(turns):
        cv2.line(ink, start, end, 255, 21, cv2.LINE_AA)
        frames.append(ink.copy())
    frames.append(np.full_like(ink, 255))
    alpha = Image.fromarray(np.hstack(frames))
    sheet = Image.new("RGBA", alpha.size)
    sheet.putalpha(alpha)
    save_art(sheet, folder / "sketch.webp", lossless=True, method=6)


def scrawl(name, width, seed):
    """Run a crayon back and forth. Uneven turns leave little wedges of paper."""
    p = Pad(width, 84, seed, 4)
    r = p.rng
    # Walk each diagonal across the rectangle, shortening the ones at the ends.
    # Alternate the direction so the wax overlaps at the turns.
    for step, weight, opacity in [(13.8, 8.4, 0.98), (18.0, 2.9, 0.72)]:
        line = []
        x = -32.0
        downward = False
        while x < width - 10:
            tilt = r.uniform(0.57, 0.85)
            top = max(10, 74 - (width - 10 - x) / tilt)
            bottom = min(74, 74 - (10 - x) / tilt)
            if bottom - top > 3:
                ys = [top, bottom] if downward else [bottom, top]
                for i, y in enumerate(ys):
                    line.append(
                        (
                            x + (74 - y) * tilt + i * step * 0.38 + r.uniform(-3, 2),
                            y + r.uniform(-5, 5) + 2.2 * math.sin(x / 42),
                        )
                    )
                downward = not downward
            x += step * r.uniform(0.78, 1.17)
        p.outline(line, INK, weight, 1.02, 0.93, opacity)
    p.save(name, 1.35, True)


def textures():
    paper()
    wax()
    # Nine-slice frames around pills and rectangular sheets keep the stroke
    # weight consistent whether they surround a short label or a whole dialog.
    p = Pad(174, 58, 42, 4)
    p.outline(
        "M29 5 Q89 3 145 5 C177 5 177 53 145 53 Q80 55 29 53 C-4 53 -3 5 29 5 Z",
        INK,
        3.7,
        0.99,
        0.69,
    )
    p.save("pill")
    p = Pad(220, 127, 88, 4)
    p.outline(
        "M17 6 Q99 4 201 6 Q215 6 214 18 Q213 57 214 108 Q215 120 202 121 Q112 123 17 121 Q5 121 6 108 Q5 55 6 17 Q5 6 17 6 Z",
        INK,
        3.2,
        1,
        0.88,
    )
    p.save("frame")
    p = Pad(76, 76, 77)
    p.outline(
        "M16 6 L61 7 Q69 6 69 18 Q70 47 68 61 Q67 70 57 69 L17 70 Q7 70 7 59 L6 15 Q7 5 16 6 Z",
        INK,
        6.6,
        0.82,
        0.92,
    )
    p.save("box", 1.5)
    p = Pad(142, 82, 113)
    p.outline(
        "M44 8 Q70 7 102 9 C145 9 144 74 102 74 Q79 75 42 73 C-2 73 0 8 44 8 Z",
        INK,
        7.6,
        0.88,
        0.81,
    )
    p.save("switch", 1.5)
    p = Pad(126, 126, 141, 3)
    p.obj(ellipse(64, 67, 51, 50, -11), INK, 6, INK, 0.82)
    p.obj(ellipse(63, 61, 51, 50, 9), None, 6.6, INK, 0.85, -25)
    p.save("disc", 1.5)
    p = Pad(126, 126, 141, 3)
    p.fill(ellipse(63, 61, 49, 48, 9), INK, 1, 0.9, -25)
    p.outline(ellipse(63, 61, 45, 44, 2, 14, 141), INK, 5, 0.9, 0.92, 0.73)
    p.save("disc-fill", 1.5, True)
    p = Pad(126, 126, 44, 3)
    p.outline(ellipse(64, 64, 42, 41, 2, 191, 229), WHITE, 5.3, 1.17, 0.94, 0.88)
    p.save("glint", 1.5, True)
    p = Pad(380, 40, 551, 3)
    p.outline("M6 20 Q108 15 170 22 Q268 24 374 19", INK, 6.55, 1.07, 0.92)
    p.outline("M12 22 Q210 15 360 20", INK, 2.2, 1.38, 1.85, 0.72)
    p.save("rail", 1.6, True)
    p = Pad(40, 255, 926, 3)
    p.outline("M19 5 Q23 72 20 118 Q17 177 21 250", INK, 6.9, 1.15, 0.92)
    p.outline("M23 16 Q17 145 19 241", INK, 2.1, 1.31, 1.45, 0.86)
    p.save("rail-vertical", 1.6, True)
    p = Pad(330, 58, 742)
    for i in range(4):
        pts = np.array(
            [
                (16 + p.rng.uniform(-6, 7), 14 + i * 9),
                (162, 12 + i * 9),
                (313 + p.rng.uniform(-7, 6), 16 + i * 9),
            ]
        )
        p.outline(pts, INK, 17.42, 1.19, 2.27, 0.68)
    p.save("mark", 1.45, True)
    scrawl("scrawl", 246, 451)
    scrawl("scrawl-square", 86, 122)
    sketch()
    # Two layers let the crayon keep its wax, wrapper and cross-hatched folds
    # even when the palette is overridden with a custom CSS color.
    path = "M7 48 L7 130 Q6 136 14 136 L50 136 Q57 136 57 129 L57 48 L50 39 L42 14 Q39 5 32 5 Q25 5 22 14 L14 39 Z"
    p = Pad(64, 143, 13, 4)
    p.base(path, WHITE)
    p.save("crayon-fill", 2, True)
    p = Pad(64, 143, 38, 4)
    p.outline(path, INK, 4.3, 0.84, 0.6)
    p.fill("M10 53 L54 53 L54 122 L10 122 Z", WHITE, 0.41, 1.2, -25)
    p.fill("M43 26 L53 51 L53 129 L44 132 Z", INK, 0.22, 1.2, -15)
    p.outline("M27 16 L20 39", WHITE, 4.8, 0.91, 0.6, 0.95)
    p.outline("M14 64 L13 109", WHITE, 4.3, 1, 0.78, 0.83)
    p.outline("M9 51 Q36 53 55 51", INK, 3.3, 0.78, 0.6)
    for y in [61, 113, 122]:
        p.outline([(9, y), (29, y + 1), (56, y)], INK, 4.8, 0.8, 0.62)
    p.outline("M19 95 L27 78 L35 96 L45 78", INK, 4.2, 0.91, 0.81)
    p.save("crayon", 2)


def wordmark():
    shapes = [
        [
            "M65 12 L53 29 C28 10 12 68 38 69 Q48 70 57 60 L70 77 C27 116 -9 75 5 32 Q20 -13 65 12 Z"
        ],
        [
            "M3 5 C66 -10 77 34 49 53 L71 86 L47 88 L29 60 L23 60 L23 87 L3 87 Z",
            "M23 21 C47 16 49 42 23 40 Z",
        ],
        [
            "M-3 86 L20 4 L46 4 L70 85 L49 88 L45 69 L22 70 L18 89 Z",
            "M26 53 L33 27 L40 53 Z",
        ],
        ["M-4 4 L18 2 L33 35 L48 2 L70 3 L44 54 L44 87 L21 87 L21 54 Z"],
        [
            "M34 2 Q65 1 64 46 Q65 89 32 90 Q1 91 1 47 Q1 4 34 2 Z",
            "M33 22 C16 20 17 72 32 71 C49 72 48 21 33 22 Z",
        ],
        ["M2 4 L20 3 L46 49 L44 3 L63 4 L62 87 L43 86 L20 44 L21 87 L2 87 Z"],
        [
            "M58 13 Q41 -3 22 4 C-7 13 -5 44 29 53 C53 62 35 80 10 58 L0 78 C36 108 79 78 61 49 C49 33 16 32 28 21 Q36 16 51 30 Z"
        ],
    ]
    p = Pad(562, 156, 131, 3)
    for i, (letter, angle, color, offset) in enumerate(
        zip(
            shapes,
            [-10, 5, -4, 4, -7, 3, 10],
            [RED, BLUE, "#ffbc02", TEAL, "#f86626", VIOLET, "#ff4695"],
            [5, 0, -3, 2, -4, -6, -11],
        )
    ):
        z, *holes = [
            rotate(points(path) - [32, 45], angle, 54 + 76 * i, 68 + offset)
            for path in letter
        ]
        mask = p.mask(z)
        for h in holes:
            mask = cv2.subtract(mask, p.mask(h))
        p.lay(
            cv2.warpAffine(mask, np.float32([[1, 0, 5], [0, 1, 11]]), (p.W, p.H)),
            INK,
            0.94,
            0.87,
        )
        p.base(z)
        p.fill(mask, color, 1, 0.89, -36 + i * 5, 0.6)
        p.fill(mask, color, 0.55, 1.09, 51, 0.84)
        for path in [z, *holes]:
            p.outline(path, INK, 3.65, 0.96, 0.7)
        for h in holes:
            p.base((h - h.mean(0)) * 0.82 + h.mean(0), "#fffaf0")
    p.outline(
        "M27 137 Q155 124 264 132 C364 138 432 116 530 122", BLUE, 7.7, 1.11, 1.66, 0.94
    )
    p.outline(
        "M105 141 Q187 133 293 137 Q381 142 487 127", BLUE, 3.35, 1.44, 1.54, 0.81
    )
    save_art(
        p.image(1.7), ROOT / "docs" / "public" / "crayons.webp", quality=91, method=6
    )
    save_art(
        doodle("star").resize((72, 72), Image.Resampling.LANCZOS),
        ROOT / "docs" / "public" / "star.png",
    )


if __name__ == "__main__":
    folder.mkdir(exist_ok=True)
    textures()
    sheets()
    wordmark()
