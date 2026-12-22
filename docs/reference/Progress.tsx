import { useState } from "react";
import { Button, Progress } from "crayons.css";
import "crayons.css/styles.css";

export default function Rehearsal() {
  const [songs, setSongs] = useState(2);
  return (
    <>
      <Progress
        sketchIn
        label="Rehearsal"
        value={songs}
        max={5}
        showValue
        style={{ width: "100%" }}
      />
      <Button onClick={() => setSongs(songs === 5 ? 0 : songs + 1)}>
        {songs === 5 ? "Start over" : "Finish a song"}
      </Button>
    </>
  );
}
