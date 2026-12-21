import type { AvatarDesign } from "./design.js";
import { blue, colorIn, line, oval, paper, red, star, yellow } from "./ink.js";

const shoulders = "M67 387Q86 346 163 330Q199 371 237 328Q318 343 335 385L201 389Z";
const neckband = "M139 336L165 328Q196 365 235 327L262 334Q205 412 139 336Z";

export function shirt(style: AvatarDesign["shirt"]) {
  switch (style) {
    case "stripes":
      return (
        colorIn(shoulders, blue) +
        line(
          "M79 371L154 369M246 369L319 367M104 354L144 352M258 352L296 350M74 385L327 383",
          6,
          paper,
        ) +
        colorIn(neckband, red, 4, "-1 1")
      );
    case "tee":
      return colorIn(shoulders, red) + line("M147 334Q193 388 249 332", 5) + star(267, 367, 0.74);
    case "overalls":
      return (
        colorIn(shoulders, yellow) +
        line("M153 333Q203 375 246 334", 4) +
        colorIn("M118 343L147 333L161 366L238 365L254 330L282 339L271 387L128 388Z", blue, 4) +
        oval(142, 369, 6, 6, yellow) +
        oval(258, 367, 6, 6, yellow)
      );
    case "hoodie":
      return (
        colorIn(shoulders, "#2fbd96") +
        colorIn(
          "M127 347Q92 312 118 295L161 305L166 326L202 350L235 325L239 306L278 294Q307 312 265 350L203 370Z",
          "#2fbd96",
        ) +
        line("M129 317L201 350L268 315", 5) +
        line("M165 350L159 385M235 347L245 382", 6, paper)
      );
    case "collar":
      return (
        colorIn(shoulders, "#9463e5") +
        line("M198 350L201 389", 4) +
        colorIn("M136 335L162 321L198 349L153 373Z", paper, 4) +
        colorIn("M198 349L235 322L264 336L247 375Z", paper, 4) +
        oval(214, 370, 5, 5, paper)
      );
    case "scarf":
      return (
        colorIn(shoulders, "#394075") +
        colorIn(
          "M117 316Q204 350 275 311Q287 325 278 345Q201 384 116 350Q104 335 117 316Z",
          red,
          5,
        ) +
        line("M144 332L136 351M178 339L173 358M212 340L216 359M248 333L254 349", 10, yellow) +
        colorIn("M237 330L260 328L299 386L266 388Z", red, 4) +
        line("M258 353L270 346M270 375L284 369", 9, yellow)
      );
  }
}
