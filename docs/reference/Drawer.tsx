import { useState } from "react";
import { Drawer, Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function Mixer() {
  const [bass, setBass] = useState(70);
  return (
    <Drawer.Root side="right">
      <Drawer.Trigger>Mix the bass ({bass}%)</Drawer.Trigger>
      <Drawer.Popup>
        <Drawer.Title>Mixer</Drawer.Title>
        <Slider label="Bass" value={bass} onValueChange={setBass} showValue />
        <Drawer.Actions>
          <Drawer.Close>Done</Drawer.Close>
        </Drawer.Actions>
      </Drawer.Popup>
    </Drawer.Root>
  );
}
