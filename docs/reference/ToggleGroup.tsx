import { useState } from "react";
import { ToggleButton, ToggleGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function BackingBand() {
  const [band, setBand] = useState(["Bass", "Drums"]);
  return (
    <ToggleGroup multiple aria-label="Backing band" value={band} onValueChange={setBand}>
      {["Bass", "Drums", "Keys"].map((part) => (
        <ToggleButton value={part} key={part}>
          {part}
        </ToggleButton>
      ))}
    </ToggleGroup>
  );
}
