import { Badge, colors } from "crayons.css";
import "crayons.css/styles.css";

export default function CrayonBox() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {colors.map((color) => (
        <Badge key={color} color={color}>
          {color}
        </Badge>
      ))}
    </div>
  );
}
