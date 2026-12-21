import { useState } from "react";
import { Badge, ColorPicker, type CrayonColor } from "crayons.css";
import "crayons.css/styles.css";

export default function ChooseInk() {
  const [color, setColor] = useState<CrayonColor>("blue");
  return (
    <div>
      <ColorPicker aria-label="Ink" value={color} onValueChange={setColor} />
      <div>
        <Badge color={color}>{color}</Badge>
      </div>
    </div>
  );
}
