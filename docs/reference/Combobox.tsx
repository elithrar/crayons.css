import { Combobox, Field } from "crayons.css";
import "crayons.css/styles.css";

const parts = ["Banjo", "Bass", "Drums", "Flute", "Triangle"];

export default function PickPart() {
  return (
    <Field label="Instrument">
      <Combobox.Root items={parts}>
        <Combobox.Input placeholder="Try typing b" />
        <Combobox.Popup positionerProps={{ role: "region", "aria-label": "Instruments" }}>
          <Combobox.Empty>No matching parts.</Combobox.Empty>
          <Combobox.List>
            {(name: string) => (
              <Combobox.Item key={name} value={name}>
                {name}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
    </Field>
  );
}
