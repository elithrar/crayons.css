import { useEffect, useState } from "react";
import { PlayButton } from "crayons.css";
import "crayons.css/styles.css";

export default function BeatCounter() {
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(1);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setBeat((n) => (n % 4) + 1), 500);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <PlayButton
        playing={running}
        aria-label={running ? "Pause beat counter" : "Start beat counter"}
        onClick={() => setRunning(!running)}
      />
      <span>Beat {beat} of 4</span>
    </div>
  );
}
