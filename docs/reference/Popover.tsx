import { useState } from "react";
import { Popover, Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function Echo() {
  const [delay, setDelay] = useState(35);
  return (
    <Popover.Root>
      <Popover.Trigger>Echo {delay}%</Popover.Trigger>
      <Popover.Popup>
        <Popover.Title>Echo</Popover.Title>
        <Slider label="Amount" value={delay} onValueChange={setDelay} showValue />
        <Popover.Close>Done</Popover.Close>
      </Popover.Popup>
    </Popover.Root>
  );
}
