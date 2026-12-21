import { useState } from "react";
import { IconButton, Tooltip } from "crayons.css";
import "crayons.css/styles.css";

export default function Repeat() {
  const [repeat, setRepeat] = useState(false);
  return (
    <Tooltip content={repeat ? "Play once" : "Loop this song"}>
      <IconButton
        icon="repeat"
        aria-label="Repeat"
        aria-pressed={repeat}
        variant="outline"
        onClick={() => setRepeat(!repeat)}
      />
    </Tooltip>
  );
}
