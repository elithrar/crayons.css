import { stickerNames, type StickerName } from "crayons.css";
import paper from "crayons.css/assets/paper.webp?url";
import stickers from "../stickers-large.webp?url";
import wax from "crayons.css/assets/wax.webp?url";

async function image(url: string) {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

export async function loadArtwork() {
  const [sheet, grain, texture] = await Promise.all([
    image(stickers),
    image(paper),
    image(wax),
    document.fonts.load('700 40px "Kalam"'),
  ]);
  return { sheet, grain, texture };
}

export type Artwork = Awaited<ReturnType<typeof loadArtwork>>;

type Design = {
  sticker: StickerName;
  size: number;
  message: string;
  postmark: boolean;
};

// The preview and the exported 1200 × 800 PNG share one canvas.
export function paintPostcard(ctx: CanvasRenderingContext2D, art: Artwork, design: Design) {
  const style = getComputedStyle(ctx.canvas);
  const ink = style.getPropertyValue("--cr-ink").trim();
  const color = style.getPropertyValue("--cr-paint").trim();
  const { sheet, grain, texture } = art;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.fillStyle = ctx.createPattern(grain, "repeat") ?? "#fffaf0";
  ctx.fillRect(0, 0, 600, 400);

  // The sticker sheet is in reading order, four drawings across.
  const stamp = (name: StickerName, x: number, y: number, width: number, rotation = 0) => {
    const i = stickerNames.indexOf(name);
    const cell = sheet.naturalWidth / 4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.drawImage(
      sheet,
      (i % 4) * cell,
      Math.floor(i / 4) * cell,
      cell,
      cell,
      -width / 2,
      -width / 2,
      width,
      width,
    );
    ctx.restore();
  };

  ctx.lineCap = "round";
  // Alternating airmail stripes, just inside the cut edge.
  for (let x = 18; x < 596; x += 18) {
    ctx.strokeStyle = x % 36 ? "#eb3943" : "#1855bf";
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (const y of [8, 381]) {
      ctx.moveTo(x + Math.sin(x), y);
      ctx.lineTo(x - 7, y + 10);
    }
    ctx.stroke();
  }
  const sky = new Path2D("M21 33 Q258 29 578 32 L579 275 Q300 281 20 276Z");
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.77;
  ctx.fill(sky);
  ctx.globalAlpha = 1;
  ctx.fillStyle = ctx.createPattern(texture, "repeat") ?? "transparent";
  ctx.fill(sky);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.stroke(sky);
  stamp("sparkle", 85, 89, 55, -12);
  stamp("star", 126, 215, 73, -17);
  stamp("sparkle", 526, 226, 46, 14);
  stamp("heart", 457, 164, 59, 9);
  stamp(design.sticker, 298, 154, design.size, -6);

  if (design.postmark) {
    ctx.save();
    ctx.translate(521, 80);
    ctx.rotate(-0.16);
    ctx.globalAlpha = 0.76;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.stroke();
    for (const y of [-10, 0, 10]) {
      ctx.beginPath();
      ctx.moveTo(-124, y);
      ctx.bezierCurveTo(-86, y - 22, -69, y + 21, -28, y);
      ctx.stroke();
    }
    stamp("star", 0, 0, 45, 8);
    ctx.restore();
  }
  ctx.fillStyle = ink;
  ctx.font = 'bold 46px "Kalam", cursive';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(design.message, 300, 332, 530);
}
