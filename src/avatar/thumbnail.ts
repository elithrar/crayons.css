import { shirt } from "./clothes.js";
import type { AvatarDesign, Trait } from "./design.js";
import { cheeks, eyebrows, eyes, faces, glasses, mouth, nose } from "./face.js";
import { facialHair, styleHair } from "./hair.js";
import { colorIn, darkSkin, group, hair, ink, line, oval, paper, skin, sky } from "./ink.js";
import { dataUrl } from "./portrait.js";

// Crop the actual pieces to show just the part being changed. No filters,
// full portraits or external images need to load for the little buttons.
function crop(viewBox: string, artwork: string) {
  return dataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" stroke-linejoin="round" stroke-linecap="round">${artwork}</svg>`,
  );
}

export function swatch(key: Trait, design: AvatarDesign) {
  switch (key) {
    case "skinTone":
      return skin[design.skinTone].base;
    case "hairColor":
      return hair[design.hairColor].base;
    case "background":
      return sky[design.background];
  }
}

// Give short moustaches and chin tufts as much room as a full beard.
const beardCrops: Record<AvatarDesign["beard"], string> = {
  none: "0 0 46 46",
  stubble: "96 225 208 108",
  moustache: "132 211 136 80",
  goatee: "128 227 144 120",
  full: "69 200 262 146",
  handlebar: "108 210 184 106",
  chops: "65 172 270 156",
  walrus: "124 221 152 90",
  soulPatch: "161 270 78 70",
  pointed: "68 195 264 178",
};

function smile(dark: boolean) {
  return (
    (dark ? oval(157, 207, 20, 24, paper) + oval(242, 204, 20, 24, paper) : "") +
    oval(157, 207, 13, 17) +
    oval(242, 204, 13, 17) +
    line("M174 253Q200 276 224 251", 13, dark ? paper : ink)
  );
}

export function thumbnail(key: Trait, design: AvatarDesign) {
  if (design[key] === "none") {
    return crop("0 0 46 46", line("M23 9C4 8 5 38 22 37C40 39 43 9 23 9ZM13 33L33 13", 3.4));
  }
  const tone = skin[design.skinTone];
  const color = hair[design.hairColor];
  const dark = darkSkin(design.skinTone);
  switch (key) {
    case "face":
      return crop("43 45 314 314", colorIn(faces[design.face], tone.base, 15) + smile(dark));
    case "hair": {
      const locks = styleHair(design.hair, color, dark);
      return crop(
        "16 3 368 368",
        locks.back + colorIn(faces.round, tone.base, 12) + locks.front + smile(dark),
      );
    }
    case "beard":
      return crop(beardCrops[design.beard], facialHair(design.beard, "round", color));
    case "eyes":
      return crop("103 153 194 104", eyes(design.eyes, false));
    case "brows":
      return crop(
        "114 130 172 94",
        group(
          "translate(0 -106) scale(1 1.6)",
          eyebrows(design.brows, design.eyes, false, color.base),
        ),
      );
    case "cheeks":
      return crop("104 204 68 64", cheeks(design.cheeks, false));
    case "nose":
      return crop("168 192 64 64", nose(design.nose, tone));
    case "mouth":
      return crop("151 228 98 86", mouth(design.mouth, false));
    case "glasses":
      return crop("73 132 254 148", glasses(design.glasses));
    case "shirt":
      return crop("42 260 316 205", group("translate(0 -185) scale(1 1.5)", shirt(design.shirt)));
  }
}
