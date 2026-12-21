import { useState } from "react";
import { Icon, ToggleButton } from "crayons.css";
import "crayons.css/styles.css";

export default function Shuffle() {
  const [shuffle, setShuffle] = useState(false);
  return (
    <ToggleButton pressed={shuffle} onPressedChange={setShuffle}>
      <Icon name="shuffle" /> Shuffle
    </ToggleButton>
  );
}
