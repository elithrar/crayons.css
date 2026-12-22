import type { AvatarDesign } from "./design.js";

export const ink = "#191f30";
export const paper = "#fffaf0";
export const red = "#fa4360";
export const blue = "#2665e7";
export const yellow = "#ffda34";

export type Paint = { base: string; shade: string };
export const skin: Record<AvatarDesign["skinTone"], Paint> = {
  porcelain: { base: "#ffdfca", shade: "#ec9c86" },
  peach: { base: "#ffc9ab", shade: "#ed886e" },
  sand: { base: "#f4c48d", shade: "#c87755" },
  gold: { base: "#eba659", shade: "#c26335" },
  tan: { base: "#eea370", shade: "#c2593b" },
  bronze: { base: "#c68049", shade: "#954020" },
  sienna: { base: "#a85a39", shade: "#773427" },
  umber: { base: "#884d34", shade: "#5a2820" },
  brown: { base: "#68392a", shade: "#b65b35" },
  deep: { base: "#512c27", shade: "#ac5940" },
};
export function darkSkin(tone: AvatarDesign["skinTone"]) {
  return tone === "deep" || tone === "brown" || tone === "umber";
}

export const hair: Record<AvatarDesign["hairColor"], Paint> = {
  black: { base: "#242333", shade: "#576087" },
  softBlack: { base: "#241e23", shade: "#745954" },
  espresso: { base: "#4b2a2a", shade: "#a35a39" },
  chestnut: { base: "#91472c", shade: "#ea9350" },
  ginger: { base: "#ef6322", shade: "#ffb438" },
  blond: { base: "#ffcd48", shade: "#dd8521" },
  silver: { base: "#9393a7", shade: "#eae9ed" },
  white: { base: "#fffbee", shade: "#b6adc9" },
  blue: { base: "#285ae7", shade: "#60ccff" },
  purple: { base: "#8654ce", shade: "#efa9fd" },
  pink: { base: "#fb5289", shade: "#ffb4a1" },
};
export const sky: Record<AvatarDesign["background"], string> = {
  paper,
  yellow,
  orange: "#ff9851",
  red: "#ff635e",
  pink: "#ff8eb8",
  purple: "#b693f5",
  blue: "#71b4fc",
  teal: "#4bd5be",
  green: "#97de63",
  graphite: "#61617b",
};

// One grain pass across the drawing, including the outline. Low frequencies bend
// the edges, high ones break up the wax and let the sheet show through.
export const texture: string = `<defs>
  <filter id="wax" x="0" y="0" width="400" height="400" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feTurbulence baseFrequency=".052" numOctaves="2" type="fractalNoise" seed="13" result="wobble"/>
    <feDisplacementMap in="SourceGraphic" in2="wobble" scale="5" xChannelSelector="R" yChannelSelector="G" result="lines"/>
    <feTurbulence baseFrequency=".74" numOctaves="2" type="fractalNoise" seed="8" result="flecks"/>
    <feDisplacementMap in="lines" in2="flecks" scale="3" xChannelSelector="R" yChannelSelector="G" result="drawing"/>
    <feColorMatrix in="flecks" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 1.4 0 0 -.33" result="grain"/>
    <feComposite in="drawing" in2="grain" operator="in"/>
  </filter>
  <pattern id="streaks" patternUnits="userSpaceOnUse" width="54" height="43" patternTransform="rotate(-28)">
    <path stroke="#fff" stroke-opacity=".16" stroke-width="3.2" d="M-2 5L36 2M11 10L56 8M-2 8H7M22 25L39 24M5 32L56 30M-2 30H5M13 40L48 37"/>
    <path stroke="#fff" stroke-opacity=".45" stroke-width=".9" d="M6 3H24M31 6L44 5M5 16L27 15M37 15H42M17 20L50 18M4 27L17 26M44 36H56M-2 36L12 35M21 41H32"/>
    <path stroke="#321833" stroke-opacity=".07" stroke-width="2" d="M3 13L49 10M-2 22H19M37 23L56 22M10 36L29 34"/>
  </pattern>
</defs>`;

export function line(d: string, width = 5, color = ink, opacity = 1) {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;
}

export function fill(d: string, color: string, opacity = 1) {
  return `<path d="${d}" fill="${color}" opacity="${opacity}"/>`;
}

export function oval(cx: number, cy: number, rx: number, ry: number, color = ink, opacity = 1) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${opacity}"/>`;
}

export function group(transform: string, parts: string) {
  return `<g transform="${transform}">${parts}</g>`;
}

// Offset the color from its contour, as if someone went a bit wide with the crayon.
export function colorIn(d: string, color: string, width = 5.5, shift = "2 -2") {
  return (
    group(
      `translate(${shift})`,
      fill(d, color) + line(d, 8, color, 0.68) + fill(d, "url(#streaks) none", 0.8),
    ) +
    line(d, width + 3, ink, 0.2) +
    line(d, width)
  );
}

export function star(x: number, y: number, size: number, color = yellow) {
  return group(
    `translate(${x} ${y}) scale(${size})`,
    colorIn("M-4 -7L2 -22 8 -7 23 -5 11 5 13 20 0 12 -15 19 -11 4 -22 -8Z", color, 4, "-1 -1"),
  );
}
