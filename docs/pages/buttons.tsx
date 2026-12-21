import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Icon,
  IconButton,
  PlayButton,
  ToggleButton,
  ToggleGroup,
} from "crayons.css";
import "crayons.css/styles.css";

export default function Buttons() {
  const [scores, setScores] = useState([0]);
  const count = scores.at(-1) ?? 0;
  const add = (points: number) => setScores([...scores, count + points]);
  const [playing, setPlaying] = useState(false);
  const [voices, setVoices] = useState(["Piano"]);
  const [saved, setSaved] = useState(false);
  return (
    <>
      <section>
        <h2>Solid, outline &amp; ghost</h2>
        <ButtonGroup aria-label="Tally">
          <Button onClick={() => add(1)}>Add one</Button>
          <Button variant="outline" onClick={() => setScores([0])}>
            Reset
          </Button>
          <Button variant="ghost" disabled={!count} onClick={() => setScores(scores.slice(0, -1))}>
            Undo
          </Button>
        </ButtonGroup>
        <output aria-label="Score">
          {count} {count === 1 ? "point" : "points"}
        </output>
      </section>
      <section>
        <h2>Button sizes</h2>
        <ButtonGroup aria-label="Add points">
          <Button size="sm" color="pink" onClick={() => add(1)}>
            +1
          </Button>
          <Button size="md" color="green" onClick={() => add(5)}>
            +5
          </Button>
          <Button size="lg" color="blue" onClick={() => add(10)}>
            +10
          </Button>
        </ButtonGroup>
      </section>
      <section>
        <h2>Icon buttons</h2>
        <ButtonGroup className="transport-preview" aria-label="Transport preview">
          <IconButton icon="stop" aria-label="Stop" onClick={() => setPlaying(false)} />
          <PlayButton playing={playing} onClick={() => setPlaying(!playing)} />
          <IconButton
            icon="heart"
            variant="outline"
            aria-label="Favorite"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          />
        </ButtonGroup>
        <p>For a play button that actually plays music, have a look at the AudioPlayer example.</p>
      </section>
      <section>
        <h2>Independent toggle</h2>
        <ToggleButton pressed={saved} onPressedChange={setSaved}>
          <Icon name="heart" /> Favorite
        </ToggleButton>
      </section>
      <section>
        <h2>Toggle group</h2>
        <ToggleGroup multiple aria-label="Instruments" value={voices} onValueChange={setVoices}>
          {["Piano", "Bass", "Drums"].map((voice) => (
            <ToggleButton key={voice} value={voice}>
              {voice}
            </ToggleButton>
          ))}
        </ToggleGroup>
        <output>{voices.join(" + ") || "Silent"}</output>
      </section>
      <section>
        <h2>Waiting states</h2>
        <ButtonGroup aria-label="Disabled controls">
          <Button disabled>Unavailable</Button>
          <Button loading>Saving</Button>
        </ButtonGroup>
      </section>
    </>
  );
}
