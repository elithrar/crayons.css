import { useState } from "react";
import { Meter, Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function SoundLevel() {
  const [level, setLevel] = useState(65);
  return (
    <div style={{ width: "100%", display: "grid", gap: "0.75rem" }}>
      <Meter sketchIn label="Output" value={level} showValue />
      <Slider sketchIn label="Volume" value={level} onValueChange={setLevel} />
    </div>
  );
}
