import { AvatarPortrait } from "crayons.css";
import "crayons.css/styles.css";

export default function BassPlayer() {
  return (
    <AvatarPortrait
      alt="Kara, our bass player"
      value={{
        skinTone: "umber",
        hair: "puffs",
        hairColor: "black",
        brows: "raised",
        glasses: "round",
        mouth: "braces",
        shirt: "floral",
        background: "teal",
      }}
      size={224}
    />
  );
}
