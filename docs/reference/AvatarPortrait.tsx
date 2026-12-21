import { AvatarPortrait } from "crayons.css";
import "crayons.css/styles.css";

export default function BassPlayer() {
  return (
    <AvatarPortrait
      alt="Kara, our bass player"
      value={{
        skinTone: "umber",
        hair: "buns",
        hairColor: "black",
        glasses: "round",
        mouth: "smile",
        shirt: "overalls",
        background: "teal",
      }}
      size={224}
    />
  );
}
