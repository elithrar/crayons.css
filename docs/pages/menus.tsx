import { useState } from "react";
import { Button, Help, Icon, IconButton, Menu, Popover, Slider, Tooltip } from "crayons.css";
import "crayons.css/styles.css";

export default function Menus() {
  const [track, setTrack] = useState("Pocket Parade");
  const [repeat, setRepeat] = useState(false);
  const [speed, setSpeed] = useState("Normal");
  const [level, setLevel] = useState(60);
  return (
    <>
      <section>
        <h2>Dropdown menu</h2>
        <Menu.Root>
          <Menu.Trigger>
            <Icon name="list" /> Songs
          </Menu.Trigger>
          <Menu.Popup positionerProps={{ role: "region", "aria-label": "Song actions" }}>
            <Menu.Group>
              <Menu.GroupLabel>Track</Menu.GroupLabel>
              {["Pocket Parade", "Paper Planes", "Rubber Band"].map((name) => (
                <Menu.Item key={name} onClick={() => setTrack(name)}>
                  {name}
                  {track === name && <Icon name="check" />}
                </Menu.Item>
              ))}
            </Menu.Group>
            <Menu.Separator />
            <Menu.CheckboxItem checked={repeat} onCheckedChange={setRepeat}>
              Repeat
            </Menu.CheckboxItem>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>Speed</Menu.SubmenuTrigger>
              <Menu.Popup positionerProps={{ role: "region", "aria-label": "Playback speeds" }}>
                <Menu.RadioGroup value={speed} onValueChange={setSpeed}>
                  {["Slow", "Normal", "Fast"].map((name) => (
                    <Menu.RadioItem key={name} value={name}>
                      {name}
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.SubmenuRoot>
          </Menu.Popup>
        </Menu.Root>
        <output>
          {track} · {speed} · {repeat ? "Repeating" : "Play once"}
        </output>
      </section>
      <section>
        <h2>Popover</h2>
        <Popover.Root>
          <Popover.Trigger>
            <Icon name="volume" /> Volume
          </Popover.Trigger>
          <Popover.Popup>
            <Popover.Title>Monitor mix</Popover.Title>
            <Popover.Description>Set a level for the headphones.</Popover.Description>
            <Slider label="Level" showValue value={level} onValueChange={setLevel} />
            <Popover.Close render={<Button />}>Done</Popover.Close>
          </Popover.Popup>
        </Popover.Root>
        <output>Level {level}</output>
      </section>
      <section>
        <h2>Tooltip</h2>
        <Tooltip content={repeat ? "Play once" : "Repeat this track"}>
          <IconButton
            icon="repeat"
            variant="outline"
            aria-label="Repeat"
            aria-pressed={repeat}
            onClick={() => setRepeat(!repeat)}
          />
        </Tooltip>
        <p>The hint changes with the Repeat button, whether you hover over it or tab to it.</p>
      </section>
      <section>
        <h2>Tap for help</h2>
        <Help label="What is a monitor mix?">
          It’s the sound a musician hears through their headphones while recording.
        </Help>
      </section>
    </>
  );
}
