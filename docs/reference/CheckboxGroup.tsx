import { useState } from "react";
import { Checkbox, CheckboxGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function SetList() {
  const [songs, setSongs] = useState(["Paper Planes"]);
  return (
    <>
      <CheckboxGroup aria-label="Songs" value={songs} onValueChange={setSongs}>
        {["Paper Planes", "Rubber Band"].map((song) => (
          <Checkbox key={song} value={song}>
            {song}
          </Checkbox>
        ))}
      </CheckboxGroup>
      <output>{songs.length} of 2 selected</output>
    </>
  );
}
