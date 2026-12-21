import { useState } from "react";
import { IconButton } from "crayons.css";
import "crayons.css/styles.css";

export default function Favorite() {
  const [saved, setSaved] = useState(false);
  return (
    <IconButton
      icon="heart"
      aria-label="Favorite"
      aria-pressed={saved}
      variant="outline"
      onClick={() => setSaved(!saved)}
    />
  );
}
