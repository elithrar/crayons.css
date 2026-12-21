import { Sticker, stickerNames } from "crayons.css";
import "crayons.css/styles.css";

export default function StickerSheet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {stickerNames.map((name) => (
        <Sticker key={name} name={name} label={name} size={52} />
      ))}
    </div>
  );
}
