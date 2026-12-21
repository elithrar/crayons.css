import { Field, Select } from "crayons.css";
import "crayons.css/styles.css";

const speeds = ["Slow", "Normal", "Fast"];

export default function Speed() {
  return (
    <Field label="Playback speed">
      <Select.Root defaultValue="Normal">
        <Select.Trigger />
        <Select.Popup positionerProps={{ role: "region", "aria-label": "Speeds" }}>
          {speeds.map((speed) => (
            <Select.Item key={speed} value={speed}>
              {speed}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field>
  );
}
