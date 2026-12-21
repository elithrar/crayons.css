import { Autocomplete, Field } from "crayons.css";
import "crayons.css/styles.css";

const genres = ["Bubblegum pop", "Chiptune", "Disco", "Electro funk", "Electro swing"];

export default function Genre() {
  return (
    <Field label="Genre" description="Pick a suggestion or make one up.">
      <Autocomplete.Root items={genres} openOnInputClick>
        <Autocomplete.Input placeholder="Try electro" />
        <Autocomplete.Popup>
          <Autocomplete.Empty>Keep it. You just invented a genre!</Autocomplete.Empty>
          <Autocomplete.List>
            {(name: string) => (
              <Autocomplete.Item key={name} value={name}>
                {name}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Root>
    </Field>
  );
}
