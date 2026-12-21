import { useState } from "react";
import { Menu } from "crayons.css";
import "crayons.css/styles.css";

export default function SongMenu() {
  const [song, setSong] = useState("Paper Planes");
  return (
    <Menu.Root>
      <Menu.Trigger>{song}</Menu.Trigger>
      <Menu.Popup positionerProps={{ role: "region", "aria-label": "Songs" }}>
        <Menu.RadioGroup value={song} onValueChange={setSong}>
          {["Paper Planes", "Pocket Parade", "Rubber Band"].map((title) => (
            <Menu.RadioItem key={title} value={title} closeOnClick>
              {title}
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      </Menu.Popup>
    </Menu.Root>
  );
}
