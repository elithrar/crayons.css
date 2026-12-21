import { CopyButton } from "crayons.css";
import "crayons.css/styles.css";

export default function CopyChords() {
  const chords = "Cmaj7 · Am7 · Dm7 · G7";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
      <span>{chords}</span>
      <CopyButton text={chords} label="Copy chords" />
    </div>
  );
}
