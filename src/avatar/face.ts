import type { AvatarDesign } from "./design.js";
import { colorIn, fill, group, ink, line, oval, paper, red, star, type Paint } from "./ink.js";

// All six silhouettes meet the ears at the same two points.
export const faces: Record<AvatarDesign["face"], string> = {
  round:
    "M94 216C81 137 127 83 201 82C279 81 316 138 306 216C306 276 258 318 199 317C140 318 91 273 94 216Z",
  oval: "M94 216C92 129 135 76 201 76C273 73 310 132 306 216C299 282 258 328 197 329C143 328 101 282 94 216Z",
  square:
    "M94 216C85 105 103 85 198 84C298 80 312 112 306 216L304 270Q301 318 259 319L143 317Q98 315 96 270Z",
  heart:
    "M94 216C63 121 127 58 201 97C278 54 339 134 306 216Q293 267 218 317Q199 333 177 316Q109 274 94 216Z",
  wide: "M94 216C82 131 129 96 203 95C277 92 317 142 306 216C340 287 266 306 201 307C124 310 63 281 94 216Z",
  angular:
    "M94 216L97 155Q108 78 199 80Q285 76 300 145L306 216L288 275L227 321Q217 328 181 325L112 273Z",
};

export function head(face: AvatarDesign["face"], tone: Paint) {
  const ear =
    colorIn("M99 204C75 173 53 202 67 231Q78 253 100 240Z", tone.base, 5, "-2 1") +
    line("M75 216Q80 205 93 222L86 227", 5, tone.shade);
  return (
    ear +
    group("translate(400 -2) scale(-1 1)", ear) +
    colorIn(faces[face], tone.base, 6, "-2 2") +
    line("M105 183Q102 195 103 213M116 171L111 207", 8, tone.shade, 0.28) +
    line("M275 146Q290 161 290 186", 8, paper, 0.26) +
    line(
      "M85 196L72 209M74 203L61 219M63 229L76 217M319 190L302 205M332 198L321 206",
      4,
      tone.base,
      0.65,
    )
  );
}

export function eyes(style: AvatarDesign["eyes"], dark: boolean, hairColor = ink) {
  const brow = dark ? "#160f19" : ink;
  const shine = oval(153, 203, 3, 3.8, paper);
  const eye = (dark ? oval(156, 208, 14, 18, paper, 0.91) : "") + oval(156, 208, 10, 14.5) + shine;
  const lashes = line("M145 206L136 198M149 199L143 188M155 196L154 187", 4);
  function lid(d: string) {
    return (dark ? line(d, 10, "#ed9f76", 0.7) : "") + line(d, 6, brow);
  }
  const crescent = lid("M139 214Q153 187 171 210");
  const left = {
    bright: eye,
    dots: (dark ? oval(155, 209, 9, 10.5, paper, 0.9) : "") + oval(155, 209, 6.5, 8),
    wink: eye,
    happy: crescent,
    sleepy: lid("M139 206Q157 219 172 203M145 209L140 214"),
    lashes: eye + lashes,
  }[style];
  const right = style === "wink" ? lid("M144 202L165 208L146 216") : left;
  const brows =
    style === "sleepy"
      ? "M142 185L166 191M231 189L255 183"
      : "M137 185Q150 175 164 180M233 179Q247 170 259 180";
  return (
    (dark ? line(brows, 10, "#ed9f76", 0.45) : "") +
    line(brows, 7.5, brow) +
    line(brows, 3.4, hairColor, 0.82) +
    left +
    group("translate(400 -2) scale(-1 1)", right)
  );
}

export function cheeks(style: AvatarDesign["cheeks"], dark: boolean) {
  const blush =
    oval(136, 236, 22, 12, "#ff5b64", 0.72) +
    line("M115 235L139 226L117 242L151 232L133 246L155 238", 5, "#fc4356", 0.65);
  const spot = dark ? "#ffd1a2" : "#883932";
  const freckles =
    oval(124, 235, 2.6, 2.6, spot) +
    oval(137, 231, 2.7, 2.4, spot) +
    oval(146, 239, 2.5, 2.6, spot) +
    oval(159, 232, 2, 2.5, spot);
  const side = {
    none: "",
    blush,
    freckles,
    rosy: blush + freckles,
    stars: star(132, 237, 0.52),
    stripes: line("M121 242L129 228M134 243L143 227M147 242L156 227", 5.5, "#ff5269"),
  }[style];
  return side + group("translate(400 -2) scale(-1 1)", side);
}

export function nose(style: AvatarDesign["nose"], tone: Paint) {
  const [shadow, contour] = (
    {
      button: [
        "M191 237Q189 218 208 227L214 239L202 243Z",
        "M197 220Q214 225 209 235Q205 240 193 236",
      ],
      round: [
        "M185 230Q194 207 215 224Q223 249 193 242Z",
        "M188 225C200 209 220 222 213 234Q205 246 189 237Q182 233 188 225",
      ],
      pointy: ["M185 232L203 215L206 239Z", "M201 214L183 232L202 238"],
      wide: [
        "M179 238Q177 230 188 227Q207 217 222 235Q217 247 182 241",
        "M184 227Q170 238 189 239M195 237Q201 242 207 236M215 225Q228 236 214 238",
      ],
      tiny: ["M193 231L205 226L207 235Z", "M194 230L202 233"],
      long: ["M199 204L212 235L194 240Z", "M198 206L211 234L194 238"],
    } as const
  )[style];
  return fill(shadow, tone.shade, 0.92) + line(contour, 4.2);
}

export function mouth(style: AvatarDesign["mouth"], dark: boolean) {
  const grin = "M168 260Q201 267 233 256Q228 286 201 286Q178 286 168 260Z";
  function lip(d: string) {
    return (dark ? line(d, 10, "#ee9074", 0.82) : "") + line(d, 5.5, dark ? "#150e17" : ink);
  }
  return {
    grin:
      fill(grin, ink) +
      fill("M184 279Q198 269 213 280Q200 290 184 279", red) +
      fill("M169 260Q199 267 232 256L225 267Q202 276 176 269Z", paper) +
      line(grin, 4.8),
    smile: lip("M171 262Q199 292 229 259M167 266L175 259"),
    smirk: lip("M181 273Q214 279 220 264L225 266"),
    tongue:
      fill("M176 261Q200 269 224 258Q225 282 201 282Q184 281 176 261", ink) +
      colorIn("M192 274Q205 268 218 272Q218 292 204 292Q192 291 192 274Z", red, 4, "0 0") +
      line("M205 272V281", 3.5) +
      line("M174 260Q201 271 226 257", 5),
    surprised: oval(200, 272, 13, 14) + line("M194 279L202 278", 4, red),
    frown: lip("M179 278Q201 254 224 276"),
  }[style];
}

export function glasses(style: AvatarDesign["glasses"]) {
  if (style === "none") return "";
  const rim = {
    round: "M121 207C118 165 185 168 186 205C189 245 125 246 121 207Z",
    square: "M122 186Q154 182 186 187L183 226Q161 238 128 229Z",
    cat: "M112 182Q152 183 186 198Q187 239 145 232Q121 229 112 182Z",
    sun: "M116 189Q144 182 187 190Q187 231 159 233Q125 237 116 189Z",
    hearts: "M154 194C129 154 88 199 154 239C220 188 171 167 154 194Z",
  }[style];
  const color = style === "hearts" || style === "cat" ? "#e82053" : ink;
  const lens =
    fill(rim, style === "sun" ? ink : paper, style === "sun" ? 1 : 0.11) +
    line(rim, 6, color) +
    line("M129 204L135 196M131 210L135 205", 3, paper, 0.8);
  return (
    line("M94 194L125 202M275 202L305 192M185 204Q199 196 215 204", 6, color) +
    lens +
    group("translate(400 -2) scale(-1 1)", lens)
  );
}
