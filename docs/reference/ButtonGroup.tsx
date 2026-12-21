import { useState } from "react";
import { Button, ButtonGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function Scoreboard() {
  const [score, setScore] = useState(0);
  return (
    <ButtonGroup aria-label="Scoreboard">
      <Button onClick={() => setScore(score + 1)}>+1</Button>
      <Button onClick={() => setScore(score + 5)}>+5</Button>
      <Button variant="outline" disabled={!score} onClick={() => setScore(0)}>
        Reset
      </Button>
      <output>{score} points</output>
    </ButtonGroup>
  );
}
