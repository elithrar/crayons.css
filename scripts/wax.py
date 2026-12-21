"""Draw the interface from a small vocabulary of irregular wax strokes and paper masks."""

import math
import re
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory

import cv2
import numpy as np
from PIL import Image

cv2.setNumThreads(4)
folder = Path(__file__).resolve().parents[1] / "assets"

rng = np.random.default_rng(47)
INK = "#161d2a"
WHITE = "#fffef5"
RED = "#fa3941"
YELLOW = "#ffdb26"
ORANGE = "#ff781c"
BLUE = "#1263e5"
TEAL = "#00ba95"
VIOLET = "#8755dc"


def write_asset(path, data):
    """Keep the last complete artwork available to a running gallery."""
    if path.exists() and path.read_bytes() == data:
        return
    with TemporaryDirectory(dir=path.parent) as directory:
        draft = Path(directory) / path.name
        draft.write_bytes(data)
        draft.replace(path)


def save_art(image, path, **options):
    buffer = BytesIO()
    image.save(buffer, format=path.suffix[1:].upper(), **options)
    write_asset(path, buffer.getvalue())


def rgb(c):
    if isinstance(c, str):
        return np.array([int(c[i : i + 2], 16) for i in [1, 3, 5]], np.float32)
    return np.asarray(c, np.float32)


def noise(h, w, sy=1, sx=None, sd=1, R=rng):
    if sx is None:
        sx = sy
    return (
        cv2.resize(
            R.standard_normal(
                (max(1, math.ceil(h / sy)), max(1, math.ceil(w / sx))), dtype=np.float32
            ),
            (w, h),
            interpolation=cv2.INTER_CUBIC,
        )
        * sd
    )


def wave(n, e, r):
    # 1-D noise, roughness across a brush trajectory
    return cv2.resize(
        r.standard_normal((1, max(2, math.ceil(n / e))), dtype=np.float32),
        (n, 1),
        interpolation=cv2.INTER_CUBIC,
    )[0]


def points(d):
    if not isinstance(d, str):
        return np.array(d, np.float32)
    tokens = re.findall(r"[MLQCTZ]|-?\d+(?:\.\d+)?", d)
    curve = []
    it = iter(tokens)

    def pt():
        return np.array([float(next(it)), float(next(it))])

    for code in it:
        if code in ("M", "L"):
            curve.append(pt())
        elif code == "Q":
            a, b, c = curve[-1], pt(), pt()
            t = np.linspace(0, 1, 26)[1:, None]
            curve.extend(a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t**2)
        elif code == "C":
            a, b, c, d = curve[-1], pt(), pt(), pt()
            t = np.linspace(0, 1, 51)[1:, None]
            curve.extend(
                a * (1 - t) ** 3
                + 3 * b * t * (1 - t) ** 2
                + 3 * c * t * t * (1 - t)
                + d * t**3
            )
        elif code == "Z":
            curve.append(curve[0])
        else:
            raise ValueError(code)
    return np.array(curve, np.float32)


def ellipse(x, y, rx, ry=None, angle=0, a=0, b=360):
    if ry is None:
        ry = rx
    t = np.linspace(a, b, int(max(rx, ry) * 2 + 24)) * np.pi / 180
    w = angle * np.pi / 180
    return np.stack(
        [
            x + rx * np.cos(t) * np.cos(w) - ry * np.sin(t) * np.sin(w),
            y + rx * np.cos(t) * np.sin(w) + ry * np.sin(t) * np.cos(w),
        ],
        1,
    )


def star(x, y, r, angle=-13, inner=0.48, n=5):
    a = (np.arange(n * 2 + 1) * 180 / n - 90 + angle) * np.pi / 180
    radii = r * np.where(np.arange(n * 2 + 1) % 2 == 0, 1, inner)
    return np.stack([x + radii * np.cos(a), y + radii * np.sin(a)], 1)


def rotate(p, angle, x=0, y=0):
    a = angle * np.pi / 180
    return np.array(p) @ np.array([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]]) + [
        x,
        y,
    ]


def paper(w=380, h=380):
    r = np.random.default_rng(21)

    def tile(scale):
        a = r.standard_normal(
            (math.ceil(h / scale), math.ceil(w / scale)), dtype=np.float32
        )
        return cv2.resize(
            np.pad(a, 3, mode="wrap"),
            (w + 6 * scale, h + 6 * scale),
            interpolation=cv2.INTER_CUBIC,
        )[3 * scale : 3 * scale + h, 3 * scale : 3 * scale + w]

    grain = (
        tile(1) * 3.55
        + tile(2) * 2
        + tile(4) * 1.52
        + tile(8) * 0.83
        + tile(40) * 0.96
        + tile(95) * 0.62
    )
    for _ in range(1025):
        x, y = r.uniform(0, w), r.uniform(0, h)
        length = r.exponential(2.22)
        a = r.normal(0.34, 1.3)
        cv2.line(
            grain,
            (int(x), int(y)),
            (round(x + length * np.cos(a)), round(y + length * np.sin(a))),
            float(r.uniform(-16, 5)),
            1,
        )
    a = rgb("#fffaf0") + grain[:, :, None]
    save_art(
        Image.fromarray(a.clip(0, 255).astype("uint8")),
        folder / "paper.webp",
        quality=92,
        method=5,
    )


class Pad:
    def __init__(self, w, h, seed=72, scale=3):
        self.w = w
        self.h = h
        self.scale = scale
        self.W = W = round(w * scale)
        self.H = H = round(h * scale)
        self.img = np.zeros((H, W, 4), np.float32)
        r = self.rng = np.random.default_rng(seed)
        self.grain = (
            noise(H, W, R=r) * 0.78
            + noise(H, W, 2, 2, R=r) * 0.78
            + noise(H, W, 3, 4, R=r) * 0.55
            + noise(H, W, 7, 9, R=r) * 0.37
        )
        self.grain = np.maximum(-2.4, np.minimum(2.4, self.grain))
        self.xmap = (
            np.arange(W, dtype=np.float32)[None, :]
            + noise(H, W, 1, R=r) * 0.56
            + noise(H, W, 4, R=r) * 0.69
            + noise(H, W, 14, R=r) * 0.88
        )
        self.ymap = (
            np.arange(H, dtype=np.float32)[:, None]
            + noise(H, W, 1, R=r) * 0.54
            + noise(H, W, 4, R=r) * 0.72
            + noise(H, W, 14, R=r) * 0.87
        )

    def mask(self, d, sw=0, shake=0):
        p = points(d)
        if shake:
            p = self.wiggle(p, shake)
        q = np.round(p * self.scale).astype(np.int32)
        a = np.zeros((self.H, self.W), np.uint8)
        if sw:
            cv2.polylines(
                a, [q], False, 255, max(1, round(sw * self.scale)), cv2.LINE_AA
            )
        else:
            cv2.fillPoly(a, [q], 255, cv2.LINE_AA)
        return a

    def wiggle(self, path, amt):
        p = points(path)
        cum = np.r_[0, np.cumsum(np.hypot(*(np.diff(p, axis=0).T)))]
        n = round(cum[-1] * 1.4) + 2
        t = np.linspace(0, cum[-1], n)
        res = []
        for j in range(2):
            off = (
                wave(n, 31, self.rng) * 0.94
                + wave(n, 8, self.rng) * 0.26
                + wave(n, 2, self.rng) * 0.135
            )
            res.append(np.interp(t, cum, p[:, j]) + amt * off)
        return np.stack(res, axis=1)

    def lay(
        self, mask, color, alpha=1, grain=0.6, shake=True, wash=0, angle=-18, clip=None
    ):
        # Brush on paper: consistent pits in the tooth and fresh pigment on each pass.
        a = mask
        if clip is not None:
            a = cv2.multiply(mask, clip, scale=1 / 255)
        x, y, w, h = cv2.boundingRect(a)
        if not w or not h:
            return
        x0 = max(0, x - 7)
        y0 = max(0, y - 7)
        ww = min(w + 14, self.W - x0)
        hh = min(h + 14, self.H - y0)
        b = np.s_[y0 : y0 + hh, x0 : x0 + ww]
        if shake:
            coverage = (
                cv2.remap(
                    a[b], self.xmap[b] - x0, self.ymap[b] - y0, cv2.INTER_LINEAR
                ).astype("float32")
                / 255
            )
        else:
            coverage = a[b].astype("float32") / 255
        v = self.img[b]
        r = self.rng
        if grain:
            gr = (
                self.grain[b] * 0.86
                + r.standard_normal((hh, ww), dtype=np.float32) * 0.48
            )
            ink = 1 - np.minimum(1, np.maximum(0, gr - 0.31) * 0.61 * grain)
            gd = gr[:, :, None] * grain * 5
            if wash:
                # Interrupted, differently pressured broad diagonal scribbles with drag streaks.
                rad = np.deg2rad(angle)
                u = (
                    np.arange(hh, dtype=np.float32)[:, None] * np.cos(rad)
                    - np.arange(ww, dtype=np.float32)[None, :] * np.sin(rad)
                ) / self.scale
                u += noise(hh, ww, 85, 90, sd=0.88, R=r) + noise(
                    hh, ww, 8, 12, sd=0.12, R=r
                )
                wv = (
                    np.sin(u * 1.26) ** 6 * 0.21
                    + np.sin(u * 3.81) ** 8 * 0.082
                    + np.sin(u * 0.71) ** 4 * 0.068
                )
                ink *= np.clip(
                    1 - wash * (wv + noise(hh, ww, 21, 24, sd=0.071, R=r)), 0, 1
                )
                gd = gd + np.clip(wv[:, :, None] * wash * 24, 0, 20)
            coverage *= ink
        else:
            gd = 0
        opacity = (coverage * alpha).clip(0, 1)[:, :, None]
        src = np.clip(rgb(color) + gd, 0, 255)
        v[:, :, :3] = v[:, :, :3] * (1 - opacity) + src * opacity
        v[:, :, 3:] = v[:, :, 3:] * (1 - opacity) + opacity

    def outline(self, d, col=INK, w=7, texture=0.73, j=0.68, a=1, rough=1, clip=None):
        z = self.wiggle(d, j)
        m = self.mask(z, w)
        if rough:
            ext = np.zeros_like(m)
            for i in range(4):
                off = self.rng.normal(0, w * 0.17, 2)
                q = self.wiggle(z, j * 1.25) + off
                r = np.round(q * self.scale).astype("int32")
                cv2.polylines(
                    ext,
                    [r],
                    False,
                    int(self.rng.uniform(98, 213)),
                    max(1, round(w * self.scale * self.rng.uniform(0.52, 1.01))),
                    cv2.LINE_AA,
                )
            self.lay(ext, col, a * 0.76 * rough, texture * 1.12, clip=clip)
        self.lay(m, col, a, texture, clip=clip)

    def base(self, d, color=WHITE, opacity=1):
        self.lay(self.mask(d), color, opacity, 0, False)

    def fill(self, d, color, a=1, gr=1.14, angle=-24, wash=0.7, clip=None, passes=1):
        for i in range(passes):
            mask = (
                d
                if isinstance(d, np.ndarray) and d.shape[1] == self.W
                else self.mask(d)
            )
            self.lay(mask, color, a, gr, True, wash, angle + i * 26, clip)

    def obj(self, d, fill=None, w=6, col=INK, gr=1, angle=-25, base=WHITE):
        if base:
            self.base(d, base)
        if fill:
            self.fill(d, fill, gr=gr, angle=angle)
        if w:
            self.outline(d, col, w)

    def image(self, scale=1):
        im = self.img.copy()
        im[:, :, :3] /= im[:, :, 3:].clip(0.00001, 1)
        im[:, :, 3] *= 255
        image = Image.fromarray(im.clip(0, 255).astype("uint8"))
        return image.resize(
            (round(self.w * scale), round(self.h * scale)), Image.Resampling.LANCZOS
        )

    def save(self, name, scale=2, mask=False):
        sprite = self.image(scale)
        if mask:
            alpha = sprite.getchannel("A")
            sprite = Image.new("RGBA", sprite.size, "white")
            sprite.putalpha(alpha)
        save_art(sprite, folder / (name + ".webp"), quality=90, method=6)
