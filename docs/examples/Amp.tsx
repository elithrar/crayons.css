import { useState } from "react";
import { Button, Crayons, Slider } from "crayons.css";
import "crayons.css/styles.css";

export function Amp() {
  const [volume, setVolume] = useState(6);

  return (
    <Crayons color="purple">
      <Slider label="Volume" max={11} value={volume} onValueChange={setVolume} showValue />
      <Button color="yellow" onClick={() => setVolume(11)}>
        Turn it up to 11
      </Button>
    </Crayons>
  );
}
