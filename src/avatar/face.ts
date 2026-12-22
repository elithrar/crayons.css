import type { AvatarDesign } from "./design.js";
import { colorIn, fill, group, ink, line, oval, paper, red, star, type Paint } from "./ink.js";

// All silhouettes meet the ears at the same two points.
export const faces: Record<AvatarDesign["face"], string> = {
  round:
    "M94 216C81 137 127 83 201 82C279 81 316 138 306 216C306 276 258 318 199 317C140 318 91 273 94 216Z",
  oval: "M94 216C92 129 135 76 201 76C273 73 310 132 306 216C299 282 258 328 197 329C143 328 101 282 94 216Z",
  square:
    "M94 216C85 120 117 82 199 81C280 79 316 122 306 216L301 255Q298 279 278 293L254 309Q241 317 222 317L176 316Q159 316 145 307L120 291Q101 279 98 254Z",
  heart:
    "M94 216C63 121 127 58 201 97C278 54 339 134 306 216Q293 267 218 317Q199 333 177 316Q109 274 94 216Z",
  wide: "M94 216C82 131 129 96 203 95C277 92 317 142 306 216C340 287 266 306 201 307C124 310 63 281 94 216Z",
  angular:
    "M94 216L97 155Q108 78 199 80Q285 76 300 145L306 216L288 275L227 321Q217 328 181 325L112 273Z",
  chiseled:
    "M94 216C86 132 126 83 201 82C276 81 314 131 306 216Q305 230 298 243L292 265Q289 277 276 286L236 314Q225 321 212 321L188 320Q175 320 163 312L125 285Q111 276 108 261L102 242Q95 229 94 216Z",
  oblong:
    "M94 216C90 128 118 70 201 71C289 71 309 134 306 216L296 279Q282 336 227 339L169 338Q117 334 103 281Z",
  broad:
    "M94 216C89 137 133 88 198 88C273 86 312 142 306 216L309 247Q308 273 287 287Q253 314 218 315L184 315Q148 314 111 286Q90 270 91 247Z",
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

export function eyes(style: AvatarDesign["eyes"], dark: boolean) {
  const shine = oval(153, 203, 3, 3.8, paper);
  const eye = (dark ? oval(156, 208, 14, 18, paper, 0.91) : "") + oval(156, 208, 10, 14.5) + shine;
  const lashes = line("M145 206L136 198M149 199L143 188M155 196L154 187", 4);
  function lid(d: string) {
    return (dark ? line(d, 10, "#ed9f76", 0.7) : "") + line(d, 6, dark ? "#160f19" : ink);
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
  return left + group("translate(400 -2) scale(-1 1)", right);
}

const browStrokes = {
  natural: ["M137 185Q150 175 164 180M233 179Q247 170 259 180", 7.5, 3.4],
  sleepy: ["M142 185L166 191M231 189L255 183", 7.5, 3.4],
  straight: ["M132 180L173 181M227 179L268 177", 9, 5],
  angled: ["M131 177L145 171L174 183M226 182L254 169L268 174", 10, 6],
  bold: ["M132 182Q144 172 171 180M229 178Q254 170 268 179", 15, 10],
  arched: ["M133 183Q147 155 174 179M228 177Q252 154 266 181", 6.5, 3],
  raised: ["M133 176Q148 159 170 172M229 184L250 178L266 183", 8.5, 4.5],
} as const;

export function eyebrows(
  style: AvatarDesign["brows"],
  expression: AvatarDesign["eyes"],
  dark: boolean,
  hairColor: string,
) {
  const brow = style ?? "natural";
  const [path, width, pigment] =
    browStrokes[brow === "natural" && expression === "sleepy" ? "sleepy" : brow];
  return (
    (dark ? line(path, width + 2.5, "#ed9f76", 0.45) : "") +
    line(path, width, dark ? "#160f19" : ink) +
    line(path, pigment, hairColor, 0.82)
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
  function lip(d: string) {
    return (dark ? line(d, 10, "#ee9074", 0.82) : "") + line(d, 5.5, dark ? "#150e17" : ink);
  }
  switch (style) {
    case "grin": {
      const grin = "M168 260Q201 267 233 256Q228 286 201 286Q178 286 168 260Z";
      return (
        fill(grin, ink) +
        fill("M184 279Q198 269 213 280Q200 290 184 279", red) +
        fill("M169 260Q199 267 232 256L225 267Q202 276 176 269Z", paper) +
        line(grin, 4.8)
      );
    }
    case "smile":
      return lip("M171 262Q199 292 229 259M167 266L175 259");
    case "smirk":
      return lip("M181 273Q214 279 220 264L225 266");
    case "tongue":
      return (
        fill("M176 261Q200 269 224 258Q225 282 201 282Q184 281 176 261", ink) +
        colorIn("M192 274Q205 268 218 272Q218 292 204 292Q192 291 192 274Z", red, 4, "0 0") +
        line("M205 272V281", 3.5) +
        line("M174 260Q201 271 226 257", 5)
      );
    case "surprised":
      return oval(200, 272, 13, 14) + line("M194 279L202 278", 4, red);
    case "frown":
      return lip("M179 278Q201 254 224 276");
    case "gap": {
      const teeth = "M168 262Q194 269 232 260Q229 284 202 286Q175 288 168 262Z";
      return (
        fill(teeth, paper) +
        fill("M189 264L202 263L201 278L190 279Z", ink) +
        line("M180 264L182 273M217 263L215 272", 2.6) +
        line(teeth, 5)
      );
    }
    case "kiss":
      return (
        colorIn(
          "M176 270Q191 253 200 264Q211 251 226 269Q215 287 201 286Q187 286 176 270Z",
          red,
          4,
          "1 1",
        ) +
        line("M176 270L193 270Q200 277 207 270L225 269", 3.5) +
        line("M194 279L201 280", 3, paper)
      );
    case "squiggle":
      return lip("M169 272Q176 256 187 272Q195 285 204 270Q213 257 220 270Q225 279 233 268");
    case "braces": {
      const teeth = "M169 280Q160 257 181 260L221 259Q238 261 231 280Q212 286 169 280Z";
      return (
        fill(teeth, paper) +
        line("M181 261L183 281M199 262L199 281M217 260L215 282", 2.5, ink, 0.72) +
        line("M169 269Q197 274 232 268", 3.5) +
        line("M175 267V273M191 268V275M207 267V274M224 266V272", 7, "#467cf3") +
        line(teeth, 4.5)
      );
    }
    case "fangs": {
      const smile = "M167 261Q197 269 233 260Q227 288 201 288Q176 289 167 261Z";
      return (
        fill(smile, ink) +
        fill("M174 262L190 264L183 279ZM210 264L227 261L217 279Z", paper) +
        fill("M186 284Q198 271 214 284Q204 290 186 284", red) +
        line(smile, 4.8)
      );
    }
    case "cat":
      return lip("M170 264C171 282 193 285 200 266C204 283 227 282 231 263");
  }
}

export function glasses(style: AvatarDesign["glasses"]) {
  if (style === "none") return "";
  if (style === "slimShades" || style === "amber" || style === "winged") {
    const outline = {
      slimShades: "M108 193Q123 184 169 189Q193 190 191 205C189 229 115 226 111 214Z",
      amber: "M103 190C112 159 180 165 190 193C203 225 172 246 137 236Q101 231 103 190Z",
      winged: "M101 179Q147 175 192 193Q187 225 171 231L136 231Q119 227 101 179Z",
    }[style];
    const warm = style === "amber";
    const acetate = warm ? "#651c2c" : style === "winged" ? "#422231" : ink;
    const lens =
      fill(outline, warm ? "#fa8131" : "#232439", warm ? 0.69 : 1) +
      line(outline, warm ? 13 : 9) +
      line(outline, warm ? 8 : 5, acetate) +
      line(
        warm ? "M119 196Q122 184 143 183M129 204L144 192" : "M135 196L127 205M144 196L139 201",
        4,
        paper,
        0.78,
      ) +
      (style === "winged" ? line("M107 186L120 187", 5, "#ffcf64") : "");
    return (
      line("M92 192L111 196M289 193L308 189M188 201Q199 193 212 199", 10) +
      line("M188 201Q199 193 212 199", 6, acetate) +
      lens +
      group("translate(400 -2) scale(-1 1)", lens)
    );
  }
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
