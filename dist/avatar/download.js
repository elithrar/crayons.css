import { dataUrl, imageSize } from "./portrait.js";
async function png(svg) {
    const image = new Image();
    image.src = dataUrl(svg);
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = imageSize;
    const context = canvas.getContext("2d");
    if (!context)
        throw new Error("Canvas is unavailable");
    context.drawImage(image, 0, 0, imageSize, imageSize);
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob)
                resolve(blob);
            else
                reject(new Error("The browser couldn't encode a PNG"));
        }, "image/png");
    });
}
export async function download(svg, format, fileName) {
    const blob = format === "png" ? await png(svg) : new Blob([svg], { type: "image/svg+xml" });
    const link = document.createElement("a");
    link.download = `${fileName.replace(/\.(png|svg)$/i, "") || "avatar"}.${format}`;
    link.href = URL.createObjectURL(blob);
    try {
        link.click();
    }
    finally {
        // Give the browser a chance to start the download before releasing its URL.
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }
}
