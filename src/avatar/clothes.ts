import type { AvatarDesign } from "./design.js";
import { blue, colorIn, group, ink, line, oval, paper, red, star, yellow } from "./ink.js";

const shoulders = "M67 387Q86 346 163 330Q199 371 237 328Q318 343 335 385L201 389Z";
const neckband = "M139 336L165 328Q196 365 235 327L262 334Q205 412 139 336Z";

function daisy(x: number, y: number, size: number) {
  return group(
    `translate(${x} ${y}) scale(${size})`,
    colorIn(
      "M-4 -6C-8 -20 10 -20 6 -6C20 -12 22 5 8 4C18 16 1 21 0 8C-8 24 -19 10 -8 4C-24 4 -16 -13 -4 -6Z",
      paper,
      2.5,
      "1 0",
    ) + oval(1, 1, 5, 5, yellow),
  );
}

export function shirt(style: AvatarDesign["shirt"]) {
  switch (style) {
    case "linen":
    case "pinstripe": {
      const striped = style === "pinstripe";
      const cotton = striped ? "#378bd1" : "#fffdf2";
      const fold = striped ? "#18518a" : "#b99879";
      const seams =
        "M107 356L114 386M133 343L144 385M157 348L169 386M242 349L235 385M267 340L261 386M290 348L286 384M311 361L309 383";
      return (
        colorIn(shoulders, cotton) +
        (striped
          ? line(seams, 5, paper) + group("translate(7 0)", line(seams, 2, "#f5afa0"))
          : line(
              "M103 367L110 385M124 355L136 385M282 358L271 382M305 366L302 383",
              4,
              "#e2d2bc",
            )) +
        line("M201 357L203 388M213 368L214 386", 3, fold) +
        colorIn("M117 347L135 322L163 314L199 365L157 348L137 370Z", cotton, 4) +
        colorIn("M203 365L236 313L264 321L287 344L260 370L242 347Z", cotton, 4) +
        line("M130 346L141 333L155 328M245 328L261 333L273 345", 4, striped ? paper : "#eadaca") +
        oval(193, 377, 5, 5, fold) +
        oval(193, 376, 3, 3, paper)
      );
    }
    case "scoop":
      return (
        colorIn(shoulders, "#232132") +
        line("M111 350L119 385M288 349L284 384M132 355L140 385M269 356L263 384", 5, "#575372") +
        line("M143 335Q198 408 255 333", 5, "#fec358") +
        line("M164 355L177 362M220 362L233 354", 3, "#fff5b5") +
        oval(199, 374, 9, 10, "#da893b") +
        oval(199, 372, 6, 7, "#ffe890")
      );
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
    case "bowTie":
      return (
        colorIn(shoulders, "#30314f") +
        colorIn("M146 336L164 322Q201 357 237 323L255 336L221 388L174 386Z", paper, 4) +
        line(
          "M133 341L108 359L135 362L127 372L155 386M265 339L289 355L262 360L273 369L243 385",
          4,
          "#797da5",
        ) +
        colorIn(
          "M198 357Q179 338 159 342Q153 362 163 377Q182 373 201 362Q229 375 241 371Q248 350 239 338Q225 337 198 357Z",
          red,
          4,
        ) +
        line("M176 355L193 359M208 358L227 352", 3.5) +
        colorIn("M191 351L208 349L212 364L196 369L189 362Z", red, 3.5, "0 1") +
        oval(201, 379, 4, 4)
      );
    case "varsity":
      return (
        colorIn(shoulders, "#16865d") +
        colorIn("M69 386Q80 361 112 348L128 386ZM276 386L290 346Q324 358 335 385Z", yellow, 4) +
        line("M200 352L202 386", 6, paper) +
        colorIn(neckband, yellow, 4) +
        line("M154 336Q198 386 246 334", 5, "#16865d") +
        line("M264 355C235 340 222 383 260 374", 12, paper) +
        line("M264 355C235 340 222 383 260 374", 6, yellow) +
        oval(187, 379, 4, 4, paper)
      );
    case "sailor":
      return (
        colorIn(shoulders, paper) +
        colorIn("M113 337L158 321L199 358L241 321L290 339L270 365L201 378L131 366Z", blue, 4) +
        line("M124 337L152 334L199 367L247 334L277 338", 5, paper) +
        colorIn("M193 363L206 363L231 387L207 388L200 376L191 388L170 386Z", red, 4) +
        colorIn("M183 353L213 351L208 371L193 374Z", red, 4, "-1 1")
      );
    case "floral":
      return (
        colorIn(shoulders, "#ff6598") +
        daisy(113, 369, 0.94) +
        daisy(170, 376, 0.67) +
        daisy(236, 374, 0.74) +
        daisy(286, 365, 0.94) +
        colorIn(
          "M126 337L162 320L201 353L235 319L273 338L243 357L226 347L201 381L178 349L154 360Z",
          "#0caa98",
          4,
        ) +
        line("M167 337L180 347M225 346L236 334", 4)
      );
    case "biker":
      return (
        colorIn(shoulders, "#384058") +
        colorIn("M145 336L163 327Q193 361 235 326L258 333L220 388L176 388Z", "#b98cf7", 4) +
        colorIn(
          "M119 341L160 314L191 389L120 362L143 354ZM235 310L286 335L259 351L282 359L203 389Z",
          ink,
          4,
        ) +
        line("M151 321L193 386M248 319L208 386", 4, "#e3e1fb") +
        oval(138, 338, 5, 5, paper) +
        oval(261, 336, 5, 5, paper) +
        star(289, 369, 0.55)
      );
    case "puffer":
      return (
        colorIn(
          "M59 386Q65 350 125 334L164 329L202 354L234 330L275 332Q321 331 343 386L203 388Z",
          "#f78720",
        ) +
        line("M76 363Q108 352 197 370Q284 349 324 359M129 356L116 386M273 356L286 386", 4.5) +
        colorIn(
          "M107 345Q93 323 109 302L145 302L201 346L257 302L291 299Q309 315 295 343Q265 334 202 361Q144 340 107 345Z",
          "#ffae34",
          5,
        ) +
        line("M118 318L113 332M141 325L170 342M271 318L285 313M89 376L110 372", 6, yellow) +
        line("M200 357L202 387", 11) +
        line("M200 360L202 386", 4, paper) +
        colorIn("M194 354L207 352L209 368L194 369Z", blue, 3.5, "-1 0")
      );
  }
}
