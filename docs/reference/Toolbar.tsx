import { useState } from "react";
import { Toolbar } from "crayons.css";
import "crayons.css/styles.css";

export default function VolumeTools() {
  const [level, setLevel] = useState(5);
  return (
    <Toolbar.Root aria-label="Volume">
      <Toolbar.Button disabled={level === 0} onClick={() => setLevel(level - 1)}>
        Softer
      </Toolbar.Button>
      <output>{level}</output>
      <Toolbar.Button disabled={level === 10} onClick={() => setLevel(level + 1)}>
        Louder
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button onClick={() => setLevel(5)}>Reset</Toolbar.Button>
    </Toolbar.Root>
  );
}
