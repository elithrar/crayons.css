import type { AvatarDesign } from "./design.js";
import { cheeks, eyebrows, eyes, glasses, head, mouth, nose } from "./face.js";
import { shirt } from "./clothes.js";
import { facialHair, styleHair } from "./hair.js";
import {
  blue,
  colorIn,
  darkSkin,
  fill,
  group,
  hair,
  line,
  paper,
  red,
  skin,
  sky,
  star,
  texture,
} from "./ink.js";

export const imageSize = 1024;

export function dataUrl(svg: string) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Fit the margin doodles around the silhouette. Flared tips need the bottom corners.
function doodles(cut: AvatarDesign["hair"]) {
  const bob = ["curlyBob", "sweptCurls", "flippedBob"].includes(cut);
  const close = bob || ["cornrows", "sideBraid", "long"].includes(cut);
  const long = close || ["waves", "locs", "braids", "bob"].includes(cut);
  const full = ["afro", "buns", "puffs", "ponytail", "flatTop"].includes(cut);
  let left;
  if (cut === "mullet" || cut === "pigtails" || bob) left = star(48, 59, 0.84, paper);
  else if (close) left = star(41, 179, 0.68, paper);
  else if (long) left = star(47, 190, 0.72, paper);
  else left = group("rotate(-9 53 267)", star(53, 267, 0.96, paper));
  let right;
  if (cut === "puffs") right = star(354, 174, 0.68, red);
  else if (full || bob) right = star(350, 44, 0.68, red);
  else right = group("rotate(12 350 81)", star(350, 81, 0.78, red));
  let rays;
  if (cut === "sweptCurls") {
    rays = line("M336 333L346 321M347 343L369 339M346 356L360 363", 5, blue);
  } else if (cut === "ponytail" || cut === "pigtails") {
    rays = line("M324 313L339 295M336 326L366 314M339 341L360 346", 5, blue);
  } else if (long || cut === "mullet") {
    rays = line("M341 171L357 162M342 187L368 186M346 202L362 209", 5, blue);
  } else {
    rays = line("M333 256L349 241M341 272L365 267M340 288L356 296", 6, blue);
  }
  const ticks = full
    ? line("M39 191L28 179M39 205L25 206", 5)
    : line("M42 125L30 115M41 141L27 143", 5);
  return left + right + rays + ticks;
}

function backdrop({ background, hair: cut }: AvatarDesign) {
  const d =
    "M25 32L49 23L129 20L135 26L258 16L242 25L368 19L374 36L371 69L380 54L374 154L384 141L376 201L382 190L378 280L371 302L380 325L375 370L352 364L343 377L38 379L44 372L20 374L27 280L19 286L22 222L17 233L26 134L18 145L22 104L16 117L26 60L20 64Z";
  const color = sky[background];
  return (
    fill(d, color) +
    fill(d, "url(#streaks)") +
    line(
      "M38 18L11 39L67 16L21 48L95 21M286 26L343 15L316 33L381 17L353 49L381 28L366 55M378 110L389 99L367 171L392 144L375 192M26 217L13 239L34 232L7 263L48 230M24 328L15 364L50 338L14 383L63 359L28 386L82 360M306 385L354 358L332 382L389 350L355 384L383 364L377 382",
      7,
      color,
      0.78,
    ) +
    line(
      "M17 72L80 22M46 41L106 16M6 87L91 15M14 92L58 61M325 44L384 9M370 79L395 48M374 299L387 240M378 329L393 272M26 324L60 299M5 335L53 300M39 379L82 346M334 383L395 335",
      2.8,
      color,
      0.8,
    ) +
    doodles(cut)
  );
}

// Only the drawing routines below emit SVG. Values from callers select fixed paths
// and pigments, never arbitrary strings in the downloaded document.
export function portrait(design: AvatarDesign) {
  const tone = skin[design.skinTone];
  const dark = darkSkin(design.skinTone);
  const color = hair[design.hairColor];
  const locks = styleHair(design.hair, color);
  const flush = cheeks(design.cheeks, dark);
  const frame =
    "M29 11Q103 9 204 11L367 10Q389 10 389 30L388 181L390 366Q391 389 371 389L198 388L31 390Q11 390 11 370L10 193L11 31Q11 11 29 11Z";
  // Keep the features in named groups so the SVG is easy to edit outside Crayons.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${imageSize}" height="${imageSize}" viewBox="0 0 400 400" stroke-linecap="round" stroke-linejoin="round">
    <title>Crayons avatar</title>${texture}
    <rect width="400" height="400" fill="${paper}"/>
    <g filter="url(#wax)">
      <g id="background">${backdrop(design)}</g>
      <g id="back-hair" transform="rotate(-4 200 215)">${locks.back}</g>
      <g id="neck">
        ${colorIn("M168 294L169 342Q199 379 235 340L230 295Z", tone.base)}
        ${fill("M166 296L234 300L233 319Q206 339 167 324Z", tone.shade)}
      </g>
      <g id="shirt">${shirt(design.shirt)}</g>
      <g id="head" transform="rotate(-4 200 215)">
        <g id="face">${head(design.face, tone)}</g>
        <g id="hair">${locks.front}</g>
        <g id="cheeks">${design.glasses === "none" ? flush : group("translate(0 8)", flush)}</g>
        <g id="eyes">${eyebrows(design.brows, design.eyes, dark, color.base)}${eyes(design.eyes, dark)}</g>
        <g id="beard">${facialHair(design.beard, design.face, color)}</g>
        <g id="nose">${nose(design.nose, tone)}</g>
        <g id="mouth">${mouth(design.mouth, dark)}</g>
        <g id="glasses">${glasses(design.glasses)}</g>
      </g>
      <g id="frame">${line(frame, 6)}${line("M13 119L15 46Q10 8 42 14L181 9M390 260L386 362Q383 391 368 385L296 386", 2.5)}</g>
    </g>
  </svg>`;
}
